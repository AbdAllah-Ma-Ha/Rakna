import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import Button from '../../components/Button'
import { useLang } from '../../context/LanguageContext'

function pad(n) { return String(n).padStart(2,'0') }
function getNow() {
  const d=new Date()
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}
function addHours(str,h) {
  const d=new Date(str); d.setHours(d.getHours()+h)
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}
function diffHours(a,b) { return Math.max(0,(new Date(b)-new Date(a))/3600000) }
function fmtTime(s) { if(!s)return''; const d=new Date(s); return `${pad(d.getHours())}:${pad(d.getMinutes())}` }
function fmtDate(s) {
  if(!s) return ''
  const d=new Date(s)
  const days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']
  const daysEn=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  return `${days[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`
}

const MOCK_SPACES = {
  1:{ id:1, spaceNumber:'A1', status:'available', pricePerHour:2.5, parkingName:'موقف بورقيبة', vehicleType:'car' },
  2:{ id:2, spaceNumber:'A2', status:'available', pricePerHour:2.5, parkingName:'موقف بورقيبة', vehicleType:'car' },
  3:{ id:3, spaceNumber:'A3', status:'available', pricePerHour:2.5, parkingName:'موقف بورقيبة', vehicleType:'car' },
}
const MOCK_WALLET = { balance:50.00 }

export default function BookingPage() {
  const { spaceId } = useParams()
  const navigate    = useNavigate()
  const { state }   = useLocation()
  const { t, lang, isRTL } = useLang()

  const dir = isRTL ? 'rtl' : 'ltr'

  const PAYMENT_METHODS = [
    { id:'wallet', icon:'wallet',          label:t('book_wallet'), desc:t('book_wallet_desc') },
    { id:'cash',   icon:'money-bill-wave', label:t('book_cash'),   desc:t('book_cash_desc')   },
    { id:'card',   icon:'credit-card',     label:t('book_card'),   desc:t('book_card_desc')   },
  ]

  const [space,      setSpace]      = useState(null)
  const [startTime,  setStartTime]  = useState(getNow())
  const [endTime,    setEndTime]    = useState(addHours(getNow(),2))
  const [loading,    setLoading]    = useState(false)
  const [error,      setError]      = useState('')
  const [step,       setStep]       = useState(1)
  const [payMethod,  setPayMethod]  = useState('wallet')
  const [showCVV,    setShowCVV]    = useState(false)
  const [cardForm,   setCardForm]   = useState({ number:'', name:'', expiry:'', cvv:'' })
  const [cardErrors, setCardErrors] = useState({})

  useEffect(() => {
    const fromState = state?.space
    setSpace(fromState || MOCK_SPACES[spaceId] || MOCK_SPACES[1])
  }, [spaceId, state])

  const hours    = diffHours(startTime, endTime)
  const total    = parseFloat((hours*(space?.pricePerHour||0)).toFixed(2))
  const isValid  = hours >= 0.5 && hours <= 24
  const walletOk = MOCK_WALLET.balance >= total

  const handleNext = () => {
    setError('')
    if (!isValid)                        { setError(lang==='ar'?'مدة الحجز بين 30 دقيقة و24 ساعة':'Duration must be between 30 min and 24 hours'); return }
    if (payMethod==='wallet'&&!walletOk) { setError(lang==='ar'?'رصيد المحفظة غير كافٍ':'Insufficient wallet balance'); return }
    setStep(2)
  }

  const validateCard = () => {
    const e={}
    if (!cardForm.number.replace(/\s/g,'').match(/^\d{16}$/)) e.number = lang==='ar'?'رقم البطاقة 16 رقم':'Card number must be 16 digits'
    if (!cardForm.name.trim())                                e.name   = lang==='ar'?'اسم حامل البطاقة مطلوب':'Cardholder name required'
    if (!cardForm.expiry.match(/^\d{2}\/\d{2}$/))            e.expiry = lang==='ar'?'صيغة غير صحيحة — مثال: 08/27':'Invalid format — e.g. 08/27'
    if (!cardForm.cvv.match(/^\d{3,4}$/))                    e.cvv    = lang==='ar'?'CVV غير صحيح':'Invalid CVV'
    setCardErrors(e)
    return Object.keys(e).length===0
  }

  const updateCard = (field,value) => {
    let v=value
    if (field==='number') v=value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
    if (field==='expiry') { v=value.replace(/\D/g,'').slice(0,4); if(v.length>=3) v=v.slice(0,2)+'/'+v.slice(2) }
    if (field==='cvv')    v=value.replace(/\D/g,'').slice(0,4)
    setCardForm(p=>({...p,[field]:v}))
    if (cardErrors[field]) setCardErrors(p=>({...p,[field]:''}))
  }

  const handleConfirm = async () => {
    if (payMethod==='card'&&!validateCard()) return
    setLoading(true); setError('')
    try {
      await new Promise(r=>setTimeout(r,1200))
      navigate(`/ticket/mock-${Date.now()}`, {
        state:{ spaceNumber:space.spaceNumber, parkingName:space.parkingName, startTime, endTime, total, payMethod }
      })
    } catch { setError(t('error_generic')) }
    finally  { setLoading(false) }
  }

  if (!space) return (
    <div className="h-screen flex items-center justify-center" style={{ background:'var(--bg)' }}>
      <i className="fa-solid fa-spinner fa-spin text-2xl" style={{ color:'var(--primary)' }} />
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="flex-1 pb-24 md:pb-10">

        {/* هيدر موبايل */}
        <div className="md:hidden border-b px-5 py-4 flex items-center gap-3"
          style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
          <button onClick={() => step===2 ? setStep(1) : navigate('/map')}
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background:'var(--surface-2)' }}>
            <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`}
              style={{ color:'var(--text-2)' }} />
          </button>
          <h1 className="text-base font-bold flex-1" style={{ color:'var(--text)' }}>
            {step===1 ? t('book_title_1') : t('book_title_2')}
          </h1>
          <div className="flex items-center gap-1.5">
            {[1,2].map(s => (
              <div key={s} className="h-1.5 rounded-full transition-all"
                style={{ width:s===step?20:6, background:s<=step?'var(--primary)':'var(--border)' }} />
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-8">
          <div className="flex flex-col md:flex-row gap-5">

            {/* Sidebar */}
            <div className="md:w-72 flex flex-col gap-3">

              {/* معلومات المربع */}
              <div className="rounded-2xl border p-5"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background:'var(--primary-l)' }}>
                    <i className="fa-solid fa-square-parking text-xl" style={{ color:'var(--primary)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color:'var(--text)' }}>{space.parkingName}</p>
                    <p className="text-xs mt-0.5" style={{ color:'var(--text-3)' }}>
                      {lang==='ar'?'مربع رقم':'Space'} {space.spaceNumber}
                    </p>
                  </div>
                </div>
                <div className="rounded-xl px-4 py-3 flex justify-between items-center"
                  style={{ background:'var(--surface-2)' }}>
                  <span className="text-sm" style={{ color:'var(--text-2)' }}>{t('book_price_hour')}</span>
                  <span className="text-lg font-bold" style={{ color:'var(--primary)' }}>
                    {space.pricePerHour} {lang==='ar'?'د.ل':'LYD'}
                  </span>
                </div>
              </div>

              {/* ملخص التكلفة */}
              <div className="rounded-2xl border overflow-hidden"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                <div className="px-5 py-3 border-b"
                  style={{ background:'var(--surface-2)', borderColor:'var(--border-2)' }}>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                    {t('book_cost')}
                  </p>
                </div>
                {[
                  [t('book_duration'),  hours>0?`${hours.toFixed(1)} ${lang==='ar'?'ساعة':'hrs'}`:'—'],
                  [t('book_per_hour'),  `${space.pricePerHour} ${lang==='ar'?'د.ل':'LYD'}`],
                ].map(([label,value]) => (
                  <div key={label} className="flex justify-between items-center px-5 py-3 border-b"
                    style={{ borderColor:'var(--border-2)' }}>
                    <span className="text-sm" style={{ color:'var(--text-3)' }}>{label}</span>
                    <span className="text-sm" style={{ color:'var(--text)' }}>{value}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center px-5 py-4">
                  <span className="text-base font-bold" style={{ color:'var(--text)' }}>{t('book_total')}</span>
                  <span className="text-xl font-bold" style={{ color:'var(--primary)' }}>
                    {total.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                  </span>
                </div>
              </div>

              {/* مؤشر الخطوات */}
              <div className="hidden md:flex flex-col gap-2" dir={dir}>
                {[
                  { num:1, label:t('book_title_1') },
                  { num:2, label:t('book_title_2') },
                ].map(s => (
                  <div key={s.num} className="flex items-center gap-3 p-3 rounded-xl border transition-all"
                    style={{
                      borderColor: step===s.num?'var(--primary)':step>s.num?'rgba(34,197,94,0.3)':'var(--border)',
                      background:  step===s.num?'var(--primary-l)':step>s.num?'rgba(34,197,94,0.08)':'var(--surface)',
                    }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: step===s.num?'var(--primary)':step>s.num?'#22c55e':'var(--surface-2)',
                        color:      step===s.num?'#ffffff':step>s.num?'#ffffff':'var(--text-3)',
                      }}>
                      {step>s.num?<i className="fa-solid fa-check text-[10px]"/>:s.num}
                    </div>
                    <span className="text-xs font-medium"
                      style={{ color:step===s.num?'var(--primary)':step>s.num?'#16a34a':'var(--text-3)' }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* المحتوى الرئيسي */}
            <div className="flex-1 flex flex-col gap-4">

              {/* ديسكتوب هيدر */}
              <div className="hidden md:flex items-center justify-between" dir={dir}>
                <div className="flex items-center gap-3">
                  <button onClick={() => step===2?setStep(1):navigate('/map')}
                    className="w-9 h-9 rounded-xl border flex items-center justify-center transition-colors"
                    style={{ background:'var(--surface)', borderColor:'var(--border)', color:'var(--text-2)' }}>
                    <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`} />
                  </button>
                  <h1 className="text-lg font-bold" style={{ color:'var(--text)' }}>
                    {step===1?t('book_title_1'):t('book_title_2')}
                  </h1>
                </div>
                <div className="flex items-center gap-1.5">
                  {[1,2].map(s => (
                    <div key={s} className="h-1.5 rounded-full transition-all"
                      style={{ width:s===step?32:8, background:s<=step?'var(--primary)':'var(--border)' }} />
                  ))}
                </div>
              </div>

              {error && (
                <div className="rounded-xl px-4 py-3 flex items-center gap-2 text-sm border"
                  style={{ background:'rgba(239,68,68,0.1)', borderColor:'rgba(239,68,68,0.3)', color:'var(--error)' }}
                  dir={dir}>
                  <i className="fa-solid fa-circle-exclamation flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* الخطوة 1 */}
              {step===1 && (
                <>
                  <div className="rounded-2xl border p-5"
                    style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                    <p className="text-sm font-bold mb-4" style={{ color:'var(--text)' }}>{t('book_time')}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {[
                        { label:t('book_entry'), val:startTime, min:getNow(),
                          onChange:(v)=>{ setStartTime(v); setEndTime(addHours(v,hours||2)); setError('') } },
                        { label:t('book_exit'),  val:endTime,   min:startTime,
                          onChange:(v)=>{ setEndTime(v); setError('') } },
                      ].map(({ label, val, min, onChange }) => (
                        <div key={label}>
                          <label className="block text-xs font-medium mb-1.5"
                            style={{ color:'var(--text-3)' }}>{label}</label>
                          <input type="datetime-local" value={val} min={min}
                            onChange={e=>onChange(e.target.value)}
                            className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors"
                            style={{ background:'var(--input-bg)', color:'var(--text)', borderColor:'var(--border)', colorScheme:'auto' }}
                            onFocus={e=>e.target.style.borderColor='var(--primary)'}
                            onBlur={e=>e.target.style.borderColor='var(--border)'}
                          />
                        </div>
                      ))}
                    </div>

                    <p className="text-xs mb-2" style={{ color:'var(--text-3)' }}>{t('book_quick')}</p>
                    <div className="grid grid-cols-4 gap-2">
                      {[1,2,3,4].map(h => (
                        <button key={h}
                          onClick={()=>{ setEndTime(addHours(startTime,h)); setError('') }}
                          className="py-2.5 rounded-xl text-sm font-medium border transition-all"
                          style={{
                            background:  Math.round(hours)===h?'var(--primary)':'var(--surface-2)',
                            color:       Math.round(hours)===h?'#ffffff':'var(--text-2)',
                            borderColor: Math.round(hours)===h?'var(--primary)':'var(--border)',
                          }}>
                          {h} {lang==='ar'?'ساعة':'hr'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border p-5"
                    style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                    <p className="text-sm font-bold mb-3" style={{ color:'var(--text)' }}>{t('book_payment')}</p>
                    <div className="flex flex-col gap-2">
                      {PAYMENT_METHODS.map(m => (
                        <button key={m.id}
                          onClick={()=>{ setPayMethod(m.id); setError('') }}
                          className="flex items-center gap-3 p-4 rounded-xl border transition-all"
                          style={{
                            textAlign:   isRTL?'right':'left',
                            borderColor: payMethod===m.id?'var(--primary)':'var(--border)',
                            background:  payMethod===m.id?'var(--primary-l)':'var(--surface-2)',
                          }}>
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ background:payMethod===m.id?'var(--primary-l)':'var(--surface)' }}>
                            <i className={`fa-solid fa-${m.icon} text-sm`}
                              style={{ color:payMethod===m.id?'var(--primary)':'var(--text-3)' }} />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium"
                              style={{ color:payMethod===m.id?'var(--text)':'var(--text-2)' }}>
                              {m.label}
                            </p>
                            <p className="text-xs" style={{ color:'var(--text-3)' }}>{m.desc}</p>
                          </div>
                          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                            style={{ borderColor:payMethod===m.id?'var(--primary)':'var(--border)' }}>
                            {payMethod===m.id && (
                              <div className="w-2.5 h-2.5 rounded-full" style={{ background:'var(--primary)' }} />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>

                    {payMethod==='wallet'&&!walletOk&&hours>0 && (
                      <div className="mt-3 rounded-xl px-4 py-3 flex items-center justify-between border"
                        style={{ background:'rgba(239,68,68,0.08)', borderColor:'rgba(239,68,68,0.2)' }} dir={dir}>
                        <p className="text-xs" style={{ color:'var(--error)' }}>
                          {t('book_low_balance')} — {MOCK_WALLET.balance.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                        </p>
                        <button onClick={()=>navigate('/wallet')}
                          className="text-xs font-medium" style={{ color:'var(--primary)' }}>
                          {t('book_recharge')} ←
                        </button>
                      </div>
                    )}
                  </div>

                  <Button onClick={handleNext} disabled={!isValid} icon="arrow-left">
                    {t('book_next')}
                  </Button>
                </>
              )}

              {/* الخطوة 2 */}
              {step===2 && (
                <>
                  <div className="rounded-2xl border overflow-hidden"
                    style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                    <div className="px-5 py-3 border-b"
                      style={{ background:'var(--surface-2)', borderColor:'var(--border-2)' }}>
                      <p className="text-xs font-bold uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                        {t('book_summary')}
                      </p>
                    </div>
                    {[
                      [t('book_parking'),  space.parkingName],
                      [t('book_space'),    `${lang==='ar'?'رقم':'No.'} ${space.spaceNumber}`],
                      [t('book_date'),     fmtDate(startTime)],
                      [t('book_entry'),    fmtTime(startTime)],
                      [t('book_exit'),     fmtTime(endTime)],
                      [t('book_duration'), `${hours.toFixed(1)} ${lang==='ar'?'ساعة':'hrs'}`],
                    ].map(([label,value],i,arr) => (
                      <div key={label} className="flex justify-between items-center px-5 py-3.5"
                        style={{ borderBottom:i<arr.length-1?'1px solid var(--border-2)':'none' }}>
                        <span className="text-sm" style={{ color:'var(--text-3)' }}>{label}</span>
                        <span className="text-sm font-medium" style={{ color:'var(--text)' }}>{value}</span>
                      </div>
                    ))}
                  </div>

                  {payMethod==='card' && (
                    <div className="rounded-2xl border p-5"
                      style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                      <p className="text-sm font-bold mb-4" style={{ color:'var(--text)' }}>
                        {lang==='ar'?'بيانات البطاقة':'Card Details'}
                      </p>

                      <div className="mb-3">
                        <label className="block text-xs mb-1.5" style={{ color:'var(--text-3)' }}>
                          {lang==='ar'?'رقم البطاقة':'Card Number'}
                        </label>
                        <input placeholder="0000 0000 0000 0000" value={cardForm.number}
                          onChange={e=>updateCard('number',e.target.value)}
                          className="w-full rounded-xl px-4 py-3 text-sm outline-none border"
                          style={{ background:'var(--input-bg)', color:'var(--text)', borderColor:cardErrors.number?'var(--error)':'var(--border)' }}
                          onFocus={e=>{ if(!cardErrors.number) e.target.style.borderColor='var(--primary)' }}
                          onBlur={e=>{ if(!cardErrors.number) e.target.style.borderColor='var(--border)' }}
                        />
                        {cardErrors.number && <p className="text-xs mt-1" style={{ color:'var(--error)' }}>{cardErrors.number}</p>}
                      </div>

                      <div className="mb-3">
                        <label className="block text-xs mb-1.5" style={{ color:'var(--text-3)' }}>
                          {lang==='ar'?'اسم حامل البطاقة':'Cardholder Name'}
                        </label>
                        <input placeholder="Mohammed Al-Arabi" value={cardForm.name}
                          onChange={e=>updateCard('name',e.target.value)}
                          className="w-full rounded-xl px-4 py-3 text-sm outline-none border"
                          style={{ background:'var(--input-bg)', color:'var(--text)', borderColor:cardErrors.name?'var(--error)':'var(--border)' }}
                          onFocus={e=>{ if(!cardErrors.name) e.target.style.borderColor='var(--primary)' }}
                          onBlur={e=>{ if(!cardErrors.name) e.target.style.borderColor='var(--border)' }}
                        />
                        {cardErrors.name && <p className="text-xs mt-1" style={{ color:'var(--error)' }}>{cardErrors.name}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs mb-1.5" style={{ color:'var(--text-3)' }}>
                            {lang==='ar'?'تاريخ الانتهاء':'Expiry Date'}
                          </label>
                          <input placeholder="08/27" value={cardForm.expiry}
                            onChange={e=>updateCard('expiry',e.target.value)}
                            className="w-full rounded-xl px-4 py-3 text-sm outline-none border"
                            style={{ background:'var(--input-bg)', color:'var(--text)', borderColor:cardErrors.expiry?'var(--error)':'var(--border)' }}
                            onFocus={e=>{ if(!cardErrors.expiry) e.target.style.borderColor='var(--primary)' }}
                            onBlur={e=>{ if(!cardErrors.expiry) e.target.style.borderColor='var(--border)' }}
                          />
                          {cardErrors.expiry && <p className="text-xs mt-1" style={{ color:'var(--error)' }}>{cardErrors.expiry}</p>}
                        </div>
                        <div>
                          <label className="block text-xs mb-1.5" style={{ color:'var(--text-3)' }}>CVV</label>
                          <div className="relative">
                            <input placeholder="123" type={showCVV?'text':'password'} value={cardForm.cvv}
                              onChange={e=>updateCard('cvv',e.target.value)}
                              className="w-full rounded-xl px-4 py-3 text-sm outline-none border"
                              style={{ background:'var(--input-bg)', color:'var(--text)', borderColor:cardErrors.cvv?'var(--error)':'var(--border)' }}
                              onFocus={e=>{ if(!cardErrors.cvv) e.target.style.borderColor='var(--primary)' }}
                              onBlur={e=>{ if(!cardErrors.cvv) e.target.style.borderColor='var(--border)' }}
                            />
                            <button onClick={()=>setShowCVV(p=>!p)}
                              className="absolute left-3 top-1/2 -translate-y-1/2"
                              style={{ color:'var(--text-3)' }}>
                              <i className={`fa-solid fa-${showCVV?'eye-slash':'eye'} text-xs`} />
                            </button>
                          </div>
                          {cardErrors.cvv && <p className="text-xs mt-1" style={{ color:'var(--error)' }}>{cardErrors.cvv}</p>}
                        </div>
                      </div>
                    </div>
                  )}

                  {payMethod!=='card' && (
                    <div className="rounded-2xl border p-4"
                      style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                      <p className="text-xs mb-3" style={{ color:'var(--text-3)' }}>{t('book_payment')}</p>
                      <div className="flex items-center gap-3 rounded-xl px-4 py-3 border"
                        style={{ background:'var(--primary-l)', borderColor:'var(--primary-b)' }}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ background:'var(--primary-l)' }}>
                          <i className={`fa-solid fa-${PAYMENT_METHODS.find(m=>m.id===payMethod)?.icon} text-sm`}
                            style={{ color:'var(--primary)' }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
                            {PAYMENT_METHODS.find(m=>m.id===payMethod)?.label}
                          </p>
                          {payMethod==='wallet' && (
                            <p className="text-xs" style={{ color:'var(--text-3)' }}>
                              {lang==='ar'?'الرصيد':'Balance'}: {MOCK_WALLET.balance.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                            </p>
                          )}
                        </div>
                        <i className="fa-solid fa-circle-check" style={{ color:'var(--primary)' }} />
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl px-5 py-4 flex justify-between items-center border"
                    style={{ background:'var(--primary-l)', borderColor:'var(--primary-b)' }} dir={dir}>
                    <span className="text-base font-bold" style={{ color:'var(--text)' }}>{t('book_total')}</span>
                    <span className="text-2xl font-bold" style={{ color:'var(--primary)' }}>
                      {total.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button loading={loading} onClick={handleConfirm} icon="check">
                      {t('book_confirm')}
                    </Button>
                    <button onClick={()=>setStep(1)}
                      className="w-full rounded-2xl py-3.5 text-sm font-bold border transition-colors flex items-center justify-center gap-2"
                      style={{ background:'var(--surface)', borderColor:'var(--border)', color:'var(--text-2)' }}
                      dir={dir}>
                      <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`} />
                      {t('book_prev')}
                    </button>
                  </div>

                  <p className="text-center text-xs" style={{ color:'var(--text-3)' }}>
                    {t('book_terms')}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}