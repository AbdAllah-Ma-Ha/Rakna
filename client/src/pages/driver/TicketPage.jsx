import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import { useLang } from '../../context/LanguageContext'

function pad(n) { return String(n).padStart(2,'0') }
function fmtTime(s) { if(!s)return''; const d=new Date(s); return `${pad(d.getHours())}:${pad(d.getMinutes())}` }
function fmtDate(s) {
  if(!s) return ''
  const d=new Date(s)
  const daysAr=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']
  const daysEn=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  return `${daysAr[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`
}

export default function TicketPage() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const { state } = useLocation()
  const { t, lang, isRTL } = useLang()

  const dir = isRTL ? 'rtl' : 'ltr'

  const PAY_LABELS = {
    wallet: t('ticket_pay_wallet'),
    cash:   t('ticket_pay_cash'),
    card:   t('ticket_pay_card'),
  }
  const PAY_ICONS = { wallet:'wallet', cash:'money-bill-wave', card:'credit-card' }

  const ticket = state || {
    spaceNumber:'A1', parkingName:'موقف بورقيبة',
    startTime:new Date().toISOString(),
    endTime:new Date(Date.now()+7200000).toISOString(),
    total:5.00, payMethod:'wallet',
  }

  const ticketNumber = `TKT-${id?.slice(-6).toUpperCase()||'DEMO'}`
  const hours = Math.max(0,(new Date(ticket.endTime)-new Date(ticket.startTime))/3600000).toFixed(1)
  const qrData = JSON.stringify({
    ticket:ticketNumber, space:ticket.spaceNumber,
    start:ticket.startTime, end:ticket.endTime,
  })

  const rows = [
    { label:t('ticket_parking'), value:ticket.parkingName,           icon:'square-parking'            },
    { label:t('ticket_space'),   value:`${lang==='ar'?'رقم':'No.'} ${ticket.spaceNumber}`, icon:'hashtag' },
    { label:t('ticket_date'),    value:fmtDate(ticket.startTime),    icon:'calendar'                  },
    { label:t('ticket_entry'),   value:fmtTime(ticket.startTime),    icon:'clock'                     },
    { label:t('ticket_exit'),    value:fmtTime(ticket.endTime),      icon:'clock'                     },
    { label:t('ticket_duration'),value:`${hours} ${lang==='ar'?'ساعة':'hrs'}`, icon:'hourglass-half' },
    { label:t('ticket_payment'), value:PAY_LABELS[ticket.payMethod], icon:PAY_ICONS[ticket.payMethod] },
  ]

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="md:hidden border-b px-5 py-4 flex items-center justify-center flex-shrink-0"
        style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
        <h1 className="text-base font-bold" style={{ color:'var(--text)' }}>{t('ticket_title')}</h1>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-8">
          <div className="h-full flex flex-col md:flex-row gap-5">

            {/* يسار */}
            <div className="md:w-80 flex flex-col gap-4 md:overflow-y-auto">

              <div className="rounded-2xl border p-5 flex flex-col items-center text-center"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ background:'rgba(34,197,94,0.15)' }}>
                  <i className="fa-solid fa-circle-check text-xl" style={{ color:'var(--success)' }} />
                </div>
                <h2 className="text-base font-bold mb-1" style={{ color:'var(--text)' }}>
                  {t('ticket_success')}
                </h2>
                <p className="text-xs" style={{ color:'var(--text-3)' }}>{t('ticket_scan')}</p>
              </div>

              <div className="rounded-2xl border p-5 flex flex-col items-center"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
                <div className="p-4 rounded-2xl border shadow-sm mb-3 bg-white"
                  style={{ borderColor:'var(--border)' }}>
                  <QRCodeSVG value={qrData} size={150} bgColor="#ffffff" fgColor="#1D1D2F" level="H" />
                </div>
                <p className="text-xs mb-2" style={{ color:'var(--text-3)' }}>{t('ticket_scan_hint')}</p>
                <div className="rounded-xl px-3 py-1.5" style={{ background:'var(--primary-l)' }}>
                  <p className="text-xs font-bold tracking-wider" style={{ color:'var(--primary)' }}>
                    {ticketNumber}
                  </p>
                </div>
              </div>

              {ticket.payMethod==='cash' && (
                <div className="rounded-2xl px-4 py-3 flex items-start gap-3 border"
                  style={{ background:'rgba(234,179,8,0.1)', borderColor:'rgba(234,179,8,0.3)' }} dir={dir}>
                  <i className="fa-solid fa-triangle-exclamation text-sm mt-0.5 flex-shrink-0"
                    style={{ color:'#CA8A04' }} />
                  <p className="text-xs leading-relaxed" style={{ color:'#92400E' }}>
                    {t('ticket_cash_warn')}
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <button onClick={() => navigate('/map')}
                  className="w-full text-white rounded-2xl py-3.5 text-sm font-bold transition-colors flex items-center justify-center gap-2"
                  style={{ background:'var(--primary)' }}>
                  <i className="fa-solid fa-map-location-dot text-sm" />
                  {t('ticket_back_map')}
                </button>
                <button onClick={() => navigate('/bookings')}
                  className="w-full rounded-2xl py-3.5 text-sm font-bold transition-colors flex items-center justify-center gap-2 border"
                  style={{ background:'var(--surface)', borderColor:'var(--border)', color:'var(--text-2)' }}>
                  <i className="fa-solid fa-calendar-check text-sm" />
                  {t('ticket_my_book')}
                </button>
              </div>
            </div>

            {/* يمين */}
            <div className="flex-1 flex flex-col md:overflow-y-auto">

              <div className="hidden md:flex items-center justify-between mb-4" dir={dir}>
                <h1 className="text-lg font-bold" style={{ color:'var(--text)' }}>
                  {t('ticket_title')}
                </h1>
              </div>

              <div className="rounded-2xl border overflow-hidden flex-1 flex flex-col"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }}>

                <div className="px-5 py-4 flex items-center justify-between flex-shrink-0"
                  style={{ background:'var(--primary-l)', borderBottom:'1px solid var(--primary-b)' }} dir={dir}>
                  <div>
                    <p className="text-[10px] mb-0.5 uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                      {ticket.parkingName}
                    </p>
                    <p className="text-sm font-bold" style={{ color:'var(--text)' }}>
                      {lang==='ar'?'تذكرة حجز مركبة':'Vehicle Parking Ticket'}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background:'var(--primary-l)' }}>
                    <i className="fa-solid fa-square-parking text-lg" style={{ color:'var(--primary)' }} />
                  </div>
                </div>

                <div className="flex-1" dir={dir}>
                  {rows.map(({ label, value, icon }, i) => (
                    <div key={label}
                      className="flex items-center justify-between px-5 py-4"
                      style={{ borderBottom:i<rows.length-1?'1px solid var(--border-2)':'none' }}>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background:'var(--surface-2)' }}>
                          <i className={`fa-solid fa-${icon} text-xs`} style={{ color:'var(--text-3)' }} />
                        </div>
                        <span className="text-sm" style={{ color:'var(--text-2)' }}>{label}</span>
                      </div>
                      <span className="text-sm font-medium" style={{ color:'var(--text)' }}>{value}</span>
                    </div>
                  ))}
                </div>

                <div className="px-5 py-5 flex justify-between items-center flex-shrink-0"
                  style={{ background:'var(--primary-l)', borderTop:'1px solid var(--primary-b)' }} dir={dir}>
                  <span className="text-base font-bold" style={{ color:'var(--text)' }}>
                    {t('ticket_amount')}
                  </span>
                  <span className="text-2xl font-bold" style={{ color:'var(--primary)' }}>
                    {ticket.total?.toFixed(2)} {lang==='ar'?'د.ل':'LYD'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}