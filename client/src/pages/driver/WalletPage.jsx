import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import { useLang } from '../../context/LanguageContext'

const INIT_BALANCE = 50.00
const INIT_TX = [
  { id:1, type:'deposit', amount:50.00, desc:'شحن رصيد',         date:new Date(Date.now()-86400000).toISOString() },
  { id:2, type:'payment', amount:-5.00, desc:'حجز مربع A1',      date:new Date(Date.now()-43200000).toISOString() },
  { id:3, type:'payment', amount:-2.50, desc:'حجز مربع B3',      date:new Date(Date.now()-3600000).toISOString()  },
  { id:4, type:'refund',  amount:2.50,  desc:'استرجاع حجز ملغي', date:new Date(Date.now()-1800000).toISOString()  },
]

const QUICK = [10, 20, 50, 100]
const DEMO_PIN = '1234'

function pad(n) { return String(n).padStart(2,'0') }
function fmtDate(s) {
  const d=new Date(s)
  return `${d.getDate()}/${d.getMonth()+1} — ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function WalletPage() {
  const navigate = useNavigate()
  const { t, lang, isRTL } = useLang()

  const dir = isRTL ? 'rtl' : 'ltr'

  const TX_STYLES = {
    deposit: { icon:'plus',        bg:'rgba(34,197,94,0.12)',  text:'#16A34A', label:t('wallet_deposit') },
    payment: { icon:'minus',       bg:'rgba(239,68,68,0.12)',  text:'#DC2626', label:t('wallet_payment') },
    refund:  { icon:'rotate-left', bg:'rgba(234,179,8,0.12)',  text:'#B45309', label:t('wallet_refund')  },
  }

  const [balance,  setBalance]  = useState(INIT_BALANCE)
  const [txs,      setTxs]      = useState(INIT_TX)
  const [amount,   setAmount]   = useState('')
  const [pin,      setPin]      = useState('')
  const [showPIN,  setShowPIN]  = useState(false)
  const [pinError, setPinError] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState('')
  const [showForm, setShowForm] = useState(false)

  const totalSpent   = txs.filter(t=>t.type==='payment').reduce((s,t)=>s+Math.abs(t.amount),0)
  const totalDeposit = txs.filter(t=>t.type==='deposit').reduce((s,t)=>s+t.amount,0)
  const totalRefund  = txs.filter(t=>t.type==='refund').reduce((s,t)=>s+t.amount,0)

  const handleCharge = async () => {
    const val = parseFloat(amount)
    if (!val || val < 1) return
    if (pin !== DEMO_PIN) {
      setPinError(lang==='ar'?'الرقم السري غير صحيح':'Incorrect PIN')
      return
    }
    setPinError('')
    setLoading(true)
    await new Promise(r=>setTimeout(r,1000))
    setBalance(p=>p+val)
    setTxs(p=>[{
      id:Date.now(), type:'deposit', amount:val,
      desc: lang==='ar'?'شحن رصيد':'Top Up',
      date:new Date().toISOString()
    },...p])
    setSuccess(lang==='ar'
      ? `تم إضافة ${val.toFixed(2)} د.ل للمحفظة`
      : `${val.toFixed(2)} LYD added to wallet`)
    setAmount(''); setPin(''); setShowForm(false); setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="flex-1 pb-20 md:pb-0">

        {/* موبايل هيدر */}
        <div className="md:hidden border-b px-5 py-4"
          style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
          <h1 className="text-base font-bold" style={{ color:'var(--text)' }}>{t('wallet_title')}</h1>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-8">
          <div className="flex flex-col md:flex-row gap-5">

            {/* Sidebar */}
            <div className="md:w-72 flex flex-col gap-3">

              {/* كارد الرصيد */}
              <div className="rounded-2xl p-6" style={{ background:'var(--primary)' }} dir={dir}>
                <p className="text-sm mb-1" style={{ color:'rgba(255,255,255,0.7)' }}>{t('wallet_balance')}</p>
                <p className="text-4xl font-bold text-white mb-1">
                  {balance.toFixed(2)}
                  <span className="text-lg font-medium mr-2">{lang==='ar'?'د.ل':'LYD'}</span>
                </p>
                <p className="text-xs mb-5" style={{ color:'rgba(255,255,255,0.5)' }}>{t('wallet_sub')}</p>
                <button
                  onClick={()=>{ setShowForm(p=>!p); setSuccess(''); setPinError('') }}
                  className="rounded-xl py-2.5 text-sm font-bold flex items-center justify-center gap-2 transition-colors w-full"
                  style={{ background:'rgba(255,255,255,0.15)', color:'white', border:'1px solid rgba(255,255,255,0.2)' }}>
                  <i className="fa-solid fa-plus text-xs" />
                  {t('wallet_charge')}
                </button>
              </div>

              {/* ملخص المحفظة */}
              <div className="rounded-2xl border p-5"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                <p className="text-xs font-medium mb-3" style={{ color:'var(--text-3)' }}>
                  {t('wallet_summary')}
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { label:t('wallet_total_in'), val:totalDeposit, color:'#16A34A', icon:'plus'        },
                    { label:t('wallet_total_out'),val:totalSpent,   color:'#DC2626', icon:'minus'       },
                    { label:t('wallet_refunds'),  val:totalRefund,  color:'#B45309', icon:'rotate-left' },
                  ].map(({ label, val, color, icon }) => (
                    <div key={label} className="flex items-center justify-between rounded-xl px-4 py-3"
                      style={{ background:'var(--surface-2)' }}>
                      <div className="flex items-center gap-2">
                        <i className={`fa-solid fa-${icon} text-xs`} style={{ color }} />
                        <span className="text-xs" style={{ color:'var(--text-2)' }}>{label}</span>
                      </div>
                      <span className="text-sm font-bold" style={{ color }}>
                        {val.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* المحتوى الرئيسي */}
            <div className="flex-1 flex flex-col gap-4">

              {/* نموذج الشحن */}
              {showForm && (
                <div className="rounded-2xl border p-5"
                  style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold" style={{ color:'var(--text)' }}>
                      {t('wallet_charge')}
                    </p>
                    <button onClick={()=>{ setShowForm(false); setPinError('') }}>
                      <i className="fa-solid fa-xmark text-sm" style={{ color:'var(--text-3)' }} />
                    </button>
                  </div>

                  {/* مبالغ سريعة */}
                  <p className="text-xs mb-2" style={{ color:'var(--text-3)' }}>{t('wallet_quick')}</p>
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {QUICK.map(a => (
                      <button key={a} onClick={()=>setAmount(String(a))}
                        className="py-3 rounded-xl text-sm font-medium border transition-all"
                        style={{
                          background:  amount===String(a)?'var(--primary)':'var(--surface-2)',
                          color:       amount===String(a)?'#ffffff':'var(--text-2)',
                          borderColor: amount===String(a)?'var(--primary)':'var(--border)',
                        }}>
                        {a}
                      </button>
                    ))}
                  </div>

                  {/* مبلغ آخر */}
                  <div className="mb-4">
                    <label className="block text-xs mb-1.5" style={{ color:'var(--text-3)' }}>
                      {t('wallet_other')}
                    </label>
                    <div className="relative">
                      <input type="number" placeholder="0.00" value={amount} min="1"
                        onChange={e=>setAmount(e.target.value)}
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors"
                        style={{ background:'var(--input-bg)', color:'var(--text)', borderColor:'var(--border)' }}
                        onFocus={e=>e.target.style.borderColor='var(--primary)'}
                        onBlur={e=>e.target.style.borderColor='var(--border)'}
                      />
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm"
                        style={{ color:'var(--text-3)' }}>
                        {lang==='ar'?'د.ل':'LYD'}
                      </span>
                    </div>
                  </div>

                  {/* رقم سري */}
                  <div className="mb-4">
                    <label className="block text-xs mb-1.5" style={{ color:'var(--text-3)' }}>
                      {lang==='ar'?'الرقم السري للشحن':'Recharge PIN'}
                    </label>
                    <div className="relative">
                      <input
                        type={showPIN?'text':'password'}
                        placeholder="••••"
                        value={pin}
                        maxLength={4}
                        onChange={e=>{ setPin(e.target.value.replace(/\D/g,'').slice(0,4)); setPinError('') }}
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors"
                        style={{
                          background:'var(--input-bg)', color:'var(--text)',
                          borderColor: pinError?'var(--error)':'var(--border)',
                        }}
                        onFocus={e=>{ if(!pinError) e.target.style.borderColor='var(--primary)' }}
                        onBlur={e=>{ if(!pinError) e.target.style.borderColor='var(--border)' }}
                      />
                      <button onClick={()=>setShowPIN(p=>!p)}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{ color:'var(--text-3)' }}>
                        <i className={`fa-solid fa-${showPIN?'eye-slash':'eye'} text-xs`} />
                      </button>
                    </div>
                    {pinError && (
                      <p className="text-xs mt-1" style={{ color:'var(--error)' }}>{pinError}</p>
                    )}
                    <p className="text-xs mt-1" style={{ color:'var(--text-3)' }}>
                      {lang==='ar'?'الرقم السري التجريبي: 1234':'Demo PIN: 1234'}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={()=>{ setShowForm(false); setPinError('') }}
                      className="flex-1 py-3 rounded-xl border text-sm font-medium transition-colors"
                      style={{ background:'var(--surface-2)', borderColor:'var(--border)', color:'var(--text-2)' }}>
                      {t('cancel')}
                    </button>
                    <button onClick={handleCharge}
                      disabled={!amount||parseFloat(amount)<1||!pin||loading}
                      className="flex-1 py-3 rounded-xl text-white text-sm font-bold transition-colors flex items-center justify-center gap-2"
                      style={{
                        background: !amount||parseFloat(amount)<1||!pin||loading
                          ? 'var(--border)' : 'var(--primary)',
                        color: !amount||parseFloat(amount)<1||!pin||loading
                          ? 'var(--text-3)' : 'white',
                      }}>
                      {loading
                        ? <i className="fa-solid fa-spinner fa-spin"/>
                        : <i className="fa-solid fa-check"/>
                      }
                      {t('wallet_confirm')}
                    </button>
                  </div>
                </div>
              )}

              {/* رسالة النجاح */}
              {success && (
                <div className="rounded-2xl px-5 py-3.5 flex items-center gap-2 text-sm border"
                  style={{ background:'rgba(34,197,94,0.1)', borderColor:'rgba(34,197,94,0.3)', color:'var(--success)' }}
                  dir={dir}>
                  <i className="fa-solid fa-circle-check flex-shrink-0"/>
                  {success}
                </div>
              )}

              {/* سجل العمليات */}
              <div className="rounded-2xl border overflow-hidden"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
                <div className="flex items-center justify-between px-5 py-4 border-b"
                  style={{ borderColor:'var(--border-2)' }} dir={dir}>
                  <p className="text-sm font-bold" style={{ color:'var(--text)' }}>{t('wallet_log')}</p>
                  <span className="text-xs px-2.5 py-1 rounded-lg"
                    style={{ background:'var(--surface-2)', color:'var(--text-3)' }}>
                    {txs.length} {t('wallet_ops')}
                  </span>
                </div>

                {txs.map((tx, i) => {
                  const style = TX_STYLES[tx.type]
                  return (
                    <div key={tx.id}
                      className="flex items-center gap-4 px-5 py-4"
                      style={{ borderBottom:i<txs.length-1?'1px solid var(--border-2)':'none' }}
                      dir={dir}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background:style.bg }}>
                        <i className={`fa-solid fa-${style.icon} text-sm`} style={{ color:style.text }}/>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color:'var(--text)' }}>
                          {tx.desc}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                            style={{ background:style.bg, color:style.text }}>
                            {style.label}
                          </span>
                          <span className="text-xs" style={{ color:'var(--text-3)' }}>
                            {fmtDate(tx.date)}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm font-bold flex-shrink-0"
                        style={{ color:tx.amount>0?'var(--success)':'var(--error)' }}>
                        {tx.amount>0?'+':''}{tx.amount.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}