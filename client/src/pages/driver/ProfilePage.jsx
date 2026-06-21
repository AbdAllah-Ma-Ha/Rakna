import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../../components/InputField'
import Button from '../../components/Button'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import { getUser, logout } from '../../utils/auth'
import { useSettings } from '../../context/SettingsContext'
import { useLang } from '../../context/LanguageContext'

export default function ProfilePage() {
  const navigate = useNavigate()
  const user = getUser()
  const { theme, toggleTheme } = useSettings()
  const { t, isRTL } = useLang()

  const [section,  setSection]  = useState('info')
  const [editMode, setEditMode] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState('')
  const [showPass, setShowPass] = useState(false)

  const [form, setForm] = useState({
    firstName: user?.firstName || 'محمد',
    lastName:  user?.lastName  || 'العربي',
    phone:     user?.phone     || '0912345678',
    email:     user?.email     || 'user@email.com',
  })
  const [passForm,   setPassForm]   = useState({ current:'', newPass:'', confirm:'' })
  const [passErrors, setPassErrors] = useState({})

  const update     = (f,v) => { setForm(p=>({...p,[f]:v})); setSuccess('') }
  const updatePass = (f,v) => { setPassForm(p=>({...p,[f]:v})); if(passErrors[f]) setPassErrors(p=>({...p,[f]:''})) }

  const handleSave = async () => {
    setLoading(true)
    await new Promise(r=>setTimeout(r,800))
    setSuccess(t('profile_save') + ' ✓')
    setEditMode(false); setLoading(false)
  }

  const validatePass = () => {
    const e={}
    if(!passForm.current)                    e.current='أدخل كلمة المرور الحالية'
    if(!passForm.newPass)                    e.newPass='أدخل كلمة المرور الجديدة'
    else if(passForm.newPass.length<8)       e.newPass='8 أحرف على الأقل'
    if(passForm.newPass!==passForm.confirm)  e.confirm='كلمات المرور غير متطابقة'
    setPassErrors(e)
    return Object.keys(e).length===0
  }

  const handleChangePass = async () => {
    if(!validatePass()) return
    setLoading(true)
    await new Promise(r=>setTimeout(r,800))
    setSuccess(t('profile_change_pass') + ' ✓')
    setPassForm({current:'',newPass:'',confirm:''}); setLoading(false)
  }

  const MENU = [
    { id:'info',         label:t('profile_info'),     icon:'user'              },
    { id:'security',     label:t('profile_security'), icon:'shield-halved'     },
    { id:'bookings',     label:t('profile_bookings'), icon:'calendar-check',   link:'/bookings'      },
    { id:'wallet',       label:t('profile_wallet'),   icon:'wallet',           link:'/wallet'        },
    { id:'notif',        label:t('profile_notif'),    icon:'bell'              },
    { id:'reports',      label:t('profile_reports'),  icon:'flag',             link:'/reports'       },
    { id:'accessibility',label:t('profile_access'),   icon:'universal-access', link:'/accessibility' },
  ]

  const dir = isRTL ? 'rtl' : 'ltr'

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="flex-1 pb-20 md:pb-0">

        {/* موبايل هيدر */}
        <div className="md:hidden border-b px-5 py-4 flex items-center gap-3"
          style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
          <button onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background:'var(--surface-2)' }}>
            <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`}
              style={{ color:'var(--text-2)' }} />
          </button>
          <h1 className="text-base font-bold" style={{ color:'var(--text)' }}>
            {t('profile_title')}
          </h1>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-8">
          <div className="flex flex-col md:flex-row gap-5">

            {/* Sidebar */}
            <div className="md:w-72 flex flex-col gap-3">

              {/* كارت المستخدم */}
              <div className="rounded-2xl border p-5 flex flex-col items-center text-center"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                <div className="w-20 h-20 rounded-full flex items-center justify-center border-4 mb-3"
                  style={{ background:'var(--primary-l)', borderColor:'var(--primary-b)' }}>
                  <i className="fa-solid fa-user text-3xl" style={{ color:'var(--primary)' }} />
                </div>
                <p className="text-base font-bold" style={{ color:'var(--text)' }}>
                  {form.firstName} {form.lastName}
                </p>
                <p className="text-sm mt-0.5 truncate w-full text-center" style={{ color:'var(--text-3)' }}>
                  {form.email}
                </p>
                <p className="text-xs mt-0.5" style={{ color:'var(--text-3)' }}>{form.phone}</p>
                <button
                  onClick={() => { setSection('info'); setEditMode(true) }}
                  className="mt-4 w-full rounded-xl py-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 border"
                  style={{ borderColor:'var(--primary-b)', color:'var(--primary)' }}>
                  <i className="fa-solid fa-pen text-xs" />
                  {t('profile_edit')}
                </button>
              </div>

              {/* القائمة */}
              <div className="rounded-2xl border overflow-hidden"
                style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>

                {/* Dark Mode toggle */}
                <button onClick={toggleTheme}
                  className="w-full flex items-center gap-3 px-5 py-3.5 transition-colors border-b"
                  style={{ borderColor:'var(--border-2)', textAlign:isRTL?'right':'left' }}>
                  <i className={`fa-solid fa-${theme==='dark'?'sun':'moon'} text-sm w-4`}
                    style={{ color:'var(--text-3)' }} />
                  <span className="text-sm font-medium flex-1" style={{ color:'var(--text)' }}>
                    {theme==='dark' ? t('profile_light') : t('profile_dark')}
                  </span>
                  <div className="w-9 h-5 rounded-full relative flex-shrink-0 transition-colors"
                    style={{ background:theme==='dark'?'var(--primary)':'var(--border)' }}>
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${theme==='dark'?'left-4':'left-0.5'}`} />
                  </div>
                </button>

                {MENU.map((item, i) => (
                  <button key={item.id}
                    onClick={() => item.link ? navigate(item.link) : setSection(item.id)}
                    className="w-full flex items-center gap-3 px-5 py-3.5 transition-colors"
                    style={{
                      textAlign:    isRTL?'right':'left',
                      borderBottom: i<MENU.length-1?'1px solid var(--border-2)':'none',
                      background:   section===item.id&&!item.link?'var(--primary-l)':'transparent',
                      color:        section===item.id&&!item.link?'var(--primary)':'var(--text-2)',
                    }}>
                    <i className={`fa-solid fa-${item.icon} text-sm w-4`}
                      style={{ color:section===item.id&&!item.link?'var(--primary)':'var(--text-3)' }} />
                    <span className="text-sm font-medium flex-1">{item.label}</span>
                    <i className={`fa-solid fa-arrow-${isRTL?'left':'right'} text-xs`}
                      style={{ color:'var(--border)' }} />
                  </button>
                ))}
              </div>

              {/* زر الخروج — يوجه لـ / */}
              <button onClick={() => { logout(); navigate('/') }}
                className="rounded-2xl py-3.5 text-sm font-bold transition-colors flex items-center justify-center gap-2 w-full border"
                style={{ background:'var(--surface)', borderColor:'var(--error)', color:'var(--error)' }}
                dir={dir}>
                <i className="fa-solid fa-right-from-bracket" />
                {t('profile_logout')}
              </button>
            </div>

            {/* المحتوى الرئيسي */}
            <div className="flex-1 flex flex-col gap-4">

              {success && (
                <div className="rounded-2xl px-5 py-3.5 flex items-center gap-2 text-sm border"
                  style={{ background:'rgba(34,197,94,0.1)', borderColor:'rgba(34,197,94,0.3)', color:'var(--success)' }}
                  dir={dir}>
                  <i className="fa-solid fa-circle-check flex-shrink-0" />
                  {success}
                </div>
              )}

              {section==='info' && (
                <div className="rounded-2xl border overflow-hidden"
                  style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
                  <div className="flex items-center justify-between px-5 py-4 border-b"
                    style={{ borderColor:'var(--border-2)' }} dir={dir}>
                    <h2 className="text-sm font-bold" style={{ color:'var(--text)' }}>
                      {t('profile_info')}
                    </h2>
                    {!editMode && (
                      <button onClick={() => setEditMode(true)}
                        className="text-xs font-medium hover:underline flex items-center gap-1"
                        style={{ color:'var(--primary)' }}>
                        <i className="fa-solid fa-pen text-[10px]" />
                        {t('save')}
                      </button>
                    )}
                  </div>

                  {!editMode ? (
                    <div dir={dir}>
                      {[
                        { label:t('profile_first'), value:form.firstName, icon:'user'     },
                        { label:t('profile_last'),  value:form.lastName,  icon:'user'     },
                        { label:t('profile_phone'), value:form.phone,     icon:'phone'    },
                        { label:t('profile_email'), value:form.email,     icon:'envelope' },
                      ].map(({ label, value, icon }, i, arr) => (
                        <div key={label}
                          className="flex justify-between items-center px-5 py-4"
                          style={{ borderBottom:i<arr.length-1?'1px solid var(--border-2)':'none' }}>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                              style={{ background:'var(--surface-2)' }}>
                              <i className={`fa-solid fa-${icon} text-xs`} style={{ color:'var(--text-3)' }} />
                            </div>
                            <span className="text-sm" style={{ color:'var(--text-2)' }}>{label}</span>
                          </div>
                          <span className="text-sm font-medium" style={{ color:'var(--text)' }}>
                            {value||'—'}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-5" dir={dir}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <InputField label={t('profile_first')} placeholder="محمد"
                          value={form.firstName} onChange={v=>update('firstName',v)} icon="user" />
                        <InputField label={t('profile_last')} placeholder="العربي"
                          value={form.lastName} onChange={v=>update('lastName',v)} />
                      </div>
                      <InputField label={t('profile_phone')} type="tel" placeholder="0912345678"
                        value={form.phone} onChange={v=>update('phone',v)} icon="phone" />
                      <InputField label={t('profile_email')} type="email" placeholder="example@email.com"
                        value={form.email} onChange={v=>update('email',v)} icon="envelope" />
                      <div className="flex gap-3 mt-2">
                        <Button variant="secondary" fullWidth={false}
                          onClick={() => { setEditMode(false); setSuccess('') }}>
                          {t('cancel')}
                        </Button>
                        <Button loading={loading} onClick={handleSave} icon="check">
                          {t('profile_save')}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {section==='security' && (
                <div className="rounded-2xl border p-5"
                  style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
                  <h2 className="text-sm font-bold mb-5" style={{ color:'var(--text)' }}>
                    {t('profile_pass_title')}
                  </h2>
                  <InputField label={t('profile_curr_pass')}
                    type={showPass?'text':'password'} placeholder="••••••••"
                    value={passForm.current} onChange={v=>updatePass('current',v)}
                    error={passErrors.current} icon="lock"
                    rightAction={{ icon:showPass?'eye-slash':'eye', onClick:()=>setShowPass(p=>!p) }} />
                  <InputField label={t('profile_new_pass')}
                    type="password" placeholder="••••••••"
                    value={passForm.newPass} onChange={v=>updatePass('newPass',v)}
                    error={passErrors.newPass} icon="lock" />
                  <InputField label={t('profile_conf_pass')}
                    type="password" placeholder="••••••••"
                    value={passForm.confirm} onChange={v=>updatePass('confirm',v)}
                    error={passErrors.confirm} icon="lock" />
                  <Button loading={loading} onClick={handleChangePass} icon="shield-halved">
                    {t('profile_change_pass')}
                  </Button>
                </div>
              )}

              {section==='notif' && <NotifSection />}
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

function NotifSection() {
  const { t, isRTL } = useLang()
  const items = [
    { labelKey:'profile_notif_gen',  init:true  },
    { labelKey:'profile_notif_book', init:true  },
    { labelKey:'profile_notif_rem',  init:false },
    { labelKey:'profile_notif_upd',  init:false },
  ]
  const [states, setStates] = useState(items.map(i=>i.init))

  return (
    <div className="rounded-2xl border overflow-hidden"
      style={{ background:'var(--surface)', borderColor:'var(--border)' }}
      dir={isRTL?'rtl':'ltr'}>
      <div className="px-5 py-4 border-b" style={{ borderColor:'var(--border-2)' }}>
        <h2 className="text-sm font-bold" style={{ color:'var(--text)' }}>
          {t('profile_notif')}
        </h2>
      </div>
      {items.map((item, i) => (
        <div key={item.labelKey}
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom:i<items.length-1?'1px solid var(--border-2)':'none' }}>
          <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
            {t(item.labelKey)}
          </p>
          <button
            onClick={() => setStates(p => p.map((v,j) => j===i ? !v : v))}
            className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
            style={{ background:states[i]?'var(--primary)':'var(--border)' }}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${states[i]?'left-6':'left-1'}`} />
          </button>
        </div>
      ))}
    </div>
  )
}