import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import { useLang } from '../../context/LanguageContext'

const MOCK = [
  { id:1, ticketNumber:'TKT-001', spaceNumber:'A1', parkingName:'موقف بورقيبة', vehicleType:'car',
    startTime:new Date(Date.now()+3600000).toISOString(), endTime:new Date(Date.now()+7200000).toISOString(),
    total:5.00, payMethod:'wallet', status:'confirmed' },
  { id:2, ticketNumber:'TKT-002', spaceNumber:'B3', parkingName:'موقف بورقيبة', vehicleType:'car',
    startTime:new Date(Date.now()-86400000).toISOString(), endTime:new Date(Date.now()-82800000).toISOString(),
    total:2.50, payMethod:'cash', status:'completed' },
  { id:3, ticketNumber:'TKT-003', spaceNumber:'M5', parkingName:'موقف بورقيبة', vehicleType:'motorcycle',
    startTime:new Date(Date.now()-172800000).toISOString(), endTime:new Date(Date.now()-169200000).toISOString(),
    total:3.00, payMethod:'card', status:'cancelled' },
  { id:4, ticketNumber:'TKT-004', spaceNumber:'A4', parkingName:'موقف بورقيبة', vehicleType:'car',
    startTime:new Date(Date.now()-259200000).toISOString(), endTime:new Date(Date.now()-255600000).toISOString(),
    total:5.00, payMethod:'wallet', status:'completed' },
]

const VH_ICONS = { car:'car', motorcycle:'motorcycle', van:'van-shuttle', accessible:'wheelchair' }

function pad(n) { return String(n).padStart(2,'0') }
function fmtDT(s) {
  if(!s) return ''
  const d = new Date(s)
  return `${d.getDate()}/${d.getMonth()+1} — ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
function fmtDate(s) {
  if(!s) return ''
  const d = new Date(s)
  const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']
  return `${days[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`
}

export default function MyBookingsPage() {
  const navigate = useNavigate()
  const { t, lang, isRTL } = useLang()
  const dir = isRTL ? 'rtl' : 'ltr'

  const STATUS_STYLES = {
    confirmed: { label:t('bookings_confirmed'),        bg:'rgba(59,130,246,0.1)', text:'#2563EB', dot:'#3B82F6' },
    active:    { label:t('bookings_active'),           bg:'rgba(34,197,94,0.1)',  text:'#16A34A', dot:'#22C55E' },
    completed: { label:t('bookings_completed'),        bg:'var(--surface-2)',     text:'var(--text-3)', dot:'var(--text-3)' },
    cancelled: { label:t('bookings_status_cancelled'), bg:'rgba(239,68,68,0.1)', text:'#DC2626', dot:'#EF4444' },
  }

  const PAY_ICONS  = { wallet:'wallet', cash:'money-bill-wave', card:'credit-card' }
  const PAY_LABELS = {
    wallet: lang==='ar' ? 'محفظة' : 'Wallet',
    cash:   lang==='ar' ? 'نقداً'  : 'Cash',
    card:   lang==='ar' ? 'بطاقة'  : 'Card',
  }

  const TABS = [
    { id:'all',       label:t('bookings_all')       },
    { id:'confirmed', label:t('bookings_upcoming')  },
    { id:'completed', label:t('bookings_done')      },
    { id:'cancelled', label:t('bookings_cancelled') },
  ]

  const [tab,      setTab]      = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered   = tab==='all' ? MOCK : MOCK.filter(b=>b.status===tab)
  const totalSpent = MOCK.filter(b=>b.status==='completed').reduce((s,b)=>s+b.total,0)

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="flex-1 pb-20 md:pb-0">

        <div className="md:hidden border-b px-5 py-4"
          style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
          <h1 className="text-base font-bold" style={{ color:'var(--text)' }}>{t('bookings_title')}</h1>
          <p className="text-xs mt-0.5" style={{ color:'var(--text-3)' }}>
            {MOCK.length} {lang==='ar' ? 'حجز إجمالاً' : 'bookings total'}
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-8">
          <div className="flex flex-col md:flex-row gap-5">

            <div className="md:w-72 flex flex-col gap-3">

              <div className="rounded-2xl border p-5"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                <p className="text-xs font-medium mb-4" style={{ color:'var(--text-3)' }}>
                  {t('bookings_summary')}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val:MOCK.length,                                   label:t('bookings_total'),     color:'var(--text)'   },
                    { val:MOCK.filter(b=>b.status==='confirmed').length, label:t('bookings_upcoming'),  color:'#2563EB'       },
                    { val:MOCK.filter(b=>b.status==='completed').length, label:t('bookings_done'),      color:'var(--text-3)' },
                    { val:MOCK.filter(b=>b.status==='cancelled').length, label:t('bookings_cancelled'), color:'var(--error)'  },
                  ].map(({ val, label, color }) => (
                    <div key={label} className="rounded-xl p-3 text-center"
                      style={{ background:'var(--surface-2)' }}>
                      <p className="text-xl font-bold" style={{ color }}>{val}</p>
                      <p className="text-xs mt-0.5" style={{ color:'var(--text-3)' }}>{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-5" style={{ background:'var(--primary)' }} dir={dir}>
                <p className="text-xs mb-1" style={{ color:'rgba(255,255,255,0.7)' }}>
                  {t('bookings_spent')}
                </p>
                <p className="text-2xl font-bold text-white">
                  {totalSpent.toFixed(2)} <span className="text-sm font-medium">{lang==='ar'?'د.ل':'LYD'}</span>
                </p>
                <p className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.6)' }}>
                  {lang==='ar'?'من':'from'} {MOCK.filter(b=>b.status==='completed').length} {lang==='ar'?'حجز منتهي':'completed'}
                </p>
              </div>

              <button onClick={() => navigate('/map')}
                className="rounded-2xl py-3.5 text-sm font-bold transition-colors flex items-center justify-center gap-2 border"
                style={{ background:'var(--surface)', borderColor:'var(--primary-b)', color:'var(--primary)' }}
                dir={dir}>
                <i className="fa-solid fa-plus text-xs" />
                {t('bookings_new')}
              </button>
            </div>

            <div className="flex-1 flex flex-col gap-4">

              <div className="flex gap-1 border rounded-2xl p-1.5"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                {TABS.map(tab_item => (
                  <button key={tab_item.id}
                    onClick={() => { setTab(tab_item.id); setSelected(null) }}
                    className="flex-1 py-2.5 rounded-xl text-xs font-medium transition-all"
                    style={{
                      background: tab===tab_item.id ? 'var(--primary)'  : 'transparent',
                      color:      tab===tab_item.id ? '#ffffff'          : 'var(--text-3)',
                    }}>
                    {tab_item.label}
                    {tab_item.id!=='all' && (
                      <span style={{ color:tab===tab_item.id?'rgba(255,255,255,0.6)':'var(--border)', marginRight:4 }}>
                        ({MOCK.filter(b=>b.status===tab_item.id).length})
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {filtered.length===0 ? (
                <div className="rounded-2xl border flex flex-col items-center justify-center py-16 gap-3"
                  style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background:'var(--surface-2)' }}>
                    <i className="fa-solid fa-calendar-xmark text-xl" style={{ color:'var(--text-3)' }} />
                  </div>
                  <p className="text-sm" style={{ color:'var(--text-3)' }}>{t('bookings_empty')}</p>
                  <button onClick={() => navigate('/map')}
                    className="text-sm font-medium hover:underline" style={{ color:'var(--primary)' }}>
                    {t('bookings_book_now')} {isRTL?'←':'→'}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filtered.map(b => {
                    const st = STATUS_STYLES[b.status]
                    const isSelected = selected===b.id
                    return (
                      <div key={b.id} className="rounded-2xl border overflow-hidden transition-all"
                        style={{ background:'var(--surface)', borderColor:'var(--border)' }}>

                        <button
                          onClick={() => setSelected(isSelected ? null : b.id)}
                          className="w-full p-5"
                          style={{ textAlign: isRTL?'right':'left' }}
                          dir={dir}>
                          <div className="flex items-start justify-between mb-3">
                            <span className="text-xs font-medium px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                              style={{ background:st.bg, color:st.text }}>
                              <div className="w-1.5 h-1.5 rounded-full" style={{ background:st.dot }} />
                              {st.label}
                            </span>
                            <div style={{ textAlign: isRTL?'right':'left' }}>
                              <p className="text-sm font-bold" style={{ color:'var(--text)' }}>
                                {b.parkingName}
                              </p>
                              <div className="flex items-center gap-1.5 mt-0.5"
                                style={{ justifyContent: isRTL?'flex-end':'flex-start' }}>
                                <i className={`fa-solid fa-${VH_ICONS[b.vehicleType]} text-[10px]`}
                                  style={{ color:'var(--text-3)' }} />
                                <p className="text-xs" style={{ color:'var(--text-3)' }}>
                                  {lang==='ar'?'مربع':'Space'} {b.spaceNumber}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3"
                            style={{ borderTop:'1px solid var(--border-2)' }}>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold" style={{ color:'var(--primary)' }}>
                                {b.ticketNumber}
                              </span>
                              <span style={{ color:'var(--border)' }}>·</span>
                              <div className="flex items-center gap-1 text-xs" style={{ color:'var(--text-3)' }}>
                                <i className={`fa-solid fa-${PAY_ICONS[b.payMethod]} text-[10px]`} />
                                {PAY_LABELS[b.payMethod]}
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs" style={{ color:'var(--text-3)' }}>
                                {fmtDT(b.startTime)}
                              </span>
                              <span className="text-sm font-bold" style={{ color:'var(--primary)' }}>
                                {b.total.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                              </span>
                              <i className={`fa-solid fa-chevron-${isSelected?'up':'down'} text-xs`}
                                style={{ color:'var(--text-3)' }} />
                            </div>
                          </div>
                        </button>

                        {isSelected && (
                          <div className="px-5 pb-5"
                            style={{ borderTop:'1px solid var(--border-2)' }} dir={dir}>
                            <div className="rounded-xl overflow-hidden mt-4"
                              style={{ background:'var(--surface-2)' }}>
                              {[
                                [t('bookings_date'),  fmtDate(b.startTime)],
                                [t('bookings_entry'), `${pad(new Date(b.startTime).getHours())}:${pad(new Date(b.startTime).getMinutes())}`],
                                [t('bookings_exit'),  `${pad(new Date(b.endTime).getHours())}:${pad(new Date(b.endTime).getMinutes())}`],
                                [t('bookings_amount'),`${b.total.toFixed(2)} ${lang==='ar'?'د.ل':'LYD'}`],
                                [t('bookings_pay'),   PAY_LABELS[b.payMethod]],
                              ].map(([label, value], i, arr) => (
                                <div key={label}
                                  className="flex justify-between items-center px-4 py-3"
                                  style={{ borderBottom:i<arr.length-1?'1px solid var(--border)':'none' }}>
                                  <span className="text-xs" style={{ color:'var(--text-3)' }}>{label}</span>
                                  <span className="text-xs font-medium" style={{ color:'var(--text)' }}>{value}</span>
                                </div>
                              ))}
                            </div>

                            {b.status !== 'cancelled' && (
                              <button
                                onClick={() => navigate(`/ticket/${b.id}`, { state:b })}
                                className="mt-3 w-full rounded-xl py-3 text-sm font-bold transition-colors flex items-center justify-center gap-2 text-white"
                                style={{ background:'var(--primary)' }}>
                                <i className="fa-solid fa-qrcode text-sm" />
                                {t('bookings_show_ticket')}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}