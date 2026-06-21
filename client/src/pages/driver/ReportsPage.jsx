import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import Button from '../../components/Button'
import { useLang } from '../../context/LanguageContext'

const MOCK_REPORTS = [
  {
    id:1, type:'full', desc:'الموقف يعرض مواقف فارغة لكن فعلياً ممتلئ',
    date: new Date(Date.now()-86400000).toISOString(), status:'resolved',
  },
  {
    id:2, type:'block', desc:'مربع A3 محجوب بسيارة أخرى منذ الصباح',
    date: new Date(Date.now()-3600000).toISOString(), status:'pending',
  },
]

export default function ReportsPage() {
  const navigate = useNavigate()
  const { t, isRTL } = useLang()

  const [reports,   setReports]   = useState(MOCK_REPORTS)
  const [showForm,  setShowForm]  = useState(false)
  const [sent,      setSent]      = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [form, setForm] = useState({ type:'', desc:'' })

  const TYPES = [
    { id:'full',  label:t('reports_type_full'), icon:'car-burst'             },
    { id:'dmg',   label:t('reports_type_dmg'),  icon:'triangle-exclamation'  },
    { id:'block', label:t('reports_type_blk'),  icon:'ban'                   },
    { id:'other', label:t('reports_type_other'),icon:'ellipsis'              },
  ]

  function pad(n) { return String(n).padStart(2,'0') }
  function fmtDate(s) {
    if(!s) return ''
    const d=new Date(s)
    return `${d.getDate()}/${d.getMonth()+1} ${pad(d.getHours())}:${pad(d.getMinutes())}`
  }

  const handleSend = async () => {
    if (!form.type || !form.desc.trim()) return
    setLoading(true)
    await new Promise(r=>setTimeout(r,1000))
    setReports(p=>[{
      id: Date.now(), type:form.type, desc:form.desc,
      date: new Date().toISOString(), status:'pending',
    }, ...p])
    setSent(true)
    setLoading(false)
    setTimeout(() => { setSent(false); setShowForm(false); setForm({ type:'', desc:'' }) }, 2000)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      {/* موبايل هيدر */}
      <div className="md:hidden border-b px-5 py-4 flex items-center gap-3"
        style={{ background:'var(--surface)', borderColor:'var(--border)' }}
        dir={isRTL?'rtl':'ltr'}>
        <button onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background:'var(--surface-2)' }}>
          <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`}
            style={{ color:'var(--text-2)' }} />
        </button>
        <h1 className="text-base font-bold flex-1" style={{ color:'var(--text)' }}>
          {t('reports_title')}
        </h1>
        <button
          onClick={() => { setShowForm(true); setSent(false) }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold"
          style={{ background:'var(--primary)', color:'#fff' }}>
          <i className="fa-solid fa-plus text-[10px]" />
          {t('reports_new')}
        </button>
      </div>

      <div className="flex-1 pb-20 md:pb-0">
        <div className="max-w-2xl mx-auto px-4 py-5 md:py-8 flex flex-col gap-4">

          {/* ديسكتوب هيدر */}
          <div className="hidden md:flex items-center justify-between" dir={isRTL?'rtl':'ltr'}>
            <h1 className="text-lg font-bold" style={{ color:'var(--text)' }}>
              {t('reports_title')}
            </h1>
            <button
              onClick={() => { setShowForm(true); setSent(false) }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
              style={{ background:'var(--primary)', color:'#fff' }}>
              <i className="fa-solid fa-plus text-xs" />
              {t('reports_new')}
            </button>
          </div>

          {/* فورم بلاغ جديد */}
          {showForm && (
            <div className="rounded-2xl border p-5"
              style={{ background:'var(--surface)', borderColor:'var(--border)' }}
              dir={isRTL?'rtl':'ltr'}>

              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold" style={{ color:'var(--text)' }}>
                  {t('reports_new')}
                </p>
                <button onClick={() => setShowForm(false)}>
                  <i className="fa-solid fa-xmark text-sm" style={{ color:'var(--text-3)' }} />
                </button>
              </div>

              {sent ? (
                <div className="flex flex-col items-center py-6 gap-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background:'rgba(34,197,94,0.15)' }}>
                    <i className="fa-solid fa-circle-check text-2xl" style={{ color:'var(--success)' }} />
                  </div>
                  <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
                    {t('reports_sent')}
                  </p>
                </div>
              ) : (
                <>
                  {/* نوع المشكلة */}
                  <p className="text-xs font-medium mb-2" style={{ color:'var(--text-3)' }}>
                    {t('reports_type')}
                  </p>
                  <div className="flex flex-col gap-2 mb-4">
                    {TYPES.map(type => (
                      <button key={type.id}
                        onClick={() => setForm(p=>({...p, type:type.id}))}
                        className="flex items-center gap-3 p-3.5 rounded-xl border transition-all text-right"
                        style={{
                          borderColor: form.type===type.id ? 'var(--primary)' : 'var(--border)',
                          background:  form.type===type.id ? 'var(--primary-l)' : 'var(--surface-2)',
                        }}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: form.type===type.id ? 'var(--primary-l)' : 'var(--surface)' }}>
                          <i className={`fa-solid fa-${type.icon} text-sm`}
                            style={{ color: form.type===type.id ? 'var(--primary)' : 'var(--text-3)' }} />
                        </div>
                        <span className="text-sm font-medium"
                          style={{ color: form.type===type.id ? 'var(--text)' : 'var(--text-2)' }}>
                          {type.label}
                        </span>
                        {form.type===type.id && (
                          <i className="fa-solid fa-circle-check mr-auto"
                            style={{ color:'var(--primary)' }} />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* الوصف */}
                  <p className="text-xs font-medium mb-2" style={{ color:'var(--text-3)' }}>
                    {t('reports_desc')}
                  </p>
                  <textarea
                    rows={3}
                    placeholder={t('reports_desc_hint')}
                    value={form.desc}
                    onChange={e => setForm(p=>({...p, desc:e.target.value}))}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none border resize-none transition-colors mb-4"
                    style={{
                      background:'var(--input-bg)', color:'var(--text)',
                      borderColor:'var(--border)',
                    }}
                    onFocus={e => e.target.style.borderColor='var(--primary)'}
                    onBlur={e  => e.target.style.borderColor='var(--border)'}
                  />

                  <Button
                    loading={loading}
                    onClick={handleSend}
                    disabled={!form.type || !form.desc.trim()}
                    icon="paper-plane">
                    {t('reports_send')}
                  </Button>
                </>
              )}
            </div>
          )}

          {/* قائمة البلاغات */}
          {reports.length===0 ? (
            <div className="rounded-2xl border flex flex-col items-center justify-center py-16 gap-3"
              style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background:'var(--surface-2)' }}>
                <i className="fa-solid fa-flag text-xl" style={{ color:'var(--text-3)' }} />
              </div>
              <p className="text-sm" style={{ color:'var(--text-3)' }}>{t('reports_empty')}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {reports.map(r => {
                const type  = TYPES.find(t=>t.id===r.type)
                const isPending = r.status==='pending'
                return (
                  <div key={r.id} className="rounded-2xl border p-5"
                    style={{ background:'var(--surface)', borderColor:'var(--border)' }}
                    dir={isRTL?'rtl':'ltr'}>

                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-lg"
                        style={{
                          background: isPending ? 'rgba(234,179,8,0.12)' : 'rgba(34,197,94,0.12)',
                          color:      isPending ? 'var(--warning)' : 'var(--success)',
                        }}>
                        {isPending ? t('reports_pending') : t('reports_resolved')}
                      </span>
                      <div className="flex items-center gap-2">
                        {type && (
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background:'var(--primary-l)' }}>
                            <i className={`fa-solid fa-${type.icon} text-xs`}
                              style={{ color:'var(--primary)' }} />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
                            {type?.label || r.type}
                          </p>
                          <p className="text-xs mt-0.5" style={{ color:'var(--text-3)' }}>
                            {fmtDate(r.date)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed" style={{ color:'var(--text-2)' }}>
                      {r.desc}
                    </p>

                    {!isPending && (
                      <div className="mt-3 pt-3 flex items-center gap-2"
                        style={{ borderTop:'1px solid var(--border-2)' }}>
                        <i className="fa-solid fa-circle-check text-xs" style={{ color:'var(--success)' }} />
                        <span className="text-xs" style={{ color:'var(--success)' }}>
                          {t('reports_resolved')}
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

        </div>
      </div>

      <BottomNav />
    </div>
  )
}