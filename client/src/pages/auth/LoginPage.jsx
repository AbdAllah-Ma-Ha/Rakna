import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../../components/InputField'
import Button from '../../components/Button'
import { useLang } from '../../context/LanguageContext'
import { saveToken } from '../../utils/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const { t, lang, toggleLang } = useLang()

  const [showPass,  setShowPass]  = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [serverErr, setServerErr] = useState('')
  const [form,      setForm]      = useState({ email:'', password:'' })
  const [errors,    setErrors]    = useState({})

  const update = (field, value) => {
    setForm(p => ({ ...p, [field]:value }))
    if (errors[field]) setErrors(p => ({ ...p, [field]:'' }))
    if (serverErr) setServerErr('')
  }

  const validate = () => {
    const e = {}
    if (!form.email.trim())                     e.email    = lang==='ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email    = lang==='ar' ? 'صيغة البريد غير صحيحة'   : 'Invalid email format'
    if (!form.password)                         e.password = lang==='ar' ? 'كلمة المرور مطلوبة'       : 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleLogin = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 800))
      saveToken('demo_token')
      localStorage.setItem('bp_user', JSON.stringify({
        firstName: 'محمد', lastName: 'العربي',
        email: form.email, role: 'driver'
      }))
      navigate('/map')
    } catch {
      setServerErr(lang==='ar'
        ? 'بريد إلكتروني أو كلمة مرور غير صحيحة'
        : 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  const dir = lang==='ar' ? 'rtl' : 'ltr'

  return (
    <div className="min-h-screen bg-white lg:bg-[#E6EDF8] flex items-center justify-center lg:p-6">
      <div className="w-full lg:max-w-5xl">
        <div className="flex flex-col lg:flex-row lg:bg-white lg:rounded-3xl lg:shadow-sm lg:border lg:border-[#D6E0F0] overflow-hidden lg:min-h-[560px]">

          {/* يسار */}
          <div className="hidden lg:flex w-[42%] bg-[#0F224D] flex-col justify-center p-12 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-[11px] font-bold text-white/50 tracking-[4px] uppercase text-center">Smart Parking</p>
              <h2 className="text-4xl font-bold text-center text-white leading-tight">
                {t('login_hero_title').split('\n').map((line, i) => (
                  <span key={i}>{line}{i===0 }</span>
                ))}
              </h2>
              <p className="text-sm text-center text-white/60 leading-relaxed">
                {t('login_hero_sub').split('\n').map((line, i) => (
                  <span key={i}>{line}{i===0 }</span>
                ))}
              </p>
            </div>


            <div className="flex items-center justify-center gap-8 pt-4 border-t border-white/20">
              <div>
                <p className="text-2xl font-bold text-white">+200</p>
                <p className="text-xs text-white/50 mt-0.5">{t('welcome_stat_spots')}</p>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-xs text-white/50 mt-0.5">{t('welcome_stat_service')}</p>
              </div>
            </div>
          </div>

          {/* يمين */}
          <div className="flex-1 flex flex-col justify-center px-6 py-10 lg:px-12">

            {/* لوقو الموبايل */}
            <div className="flex lg:hidden items-center justify-center gap-3 mb-8" dir={dir}>
              <div className="w-12 h-12 bg-[#0F224D] rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-square-parking text-white text-xl" />
              </div>
              <span className="text-2xl font-bold text-[#0F224D]">ركنة</span>
            </div>

            <div className="max-w-sm mx-auto w-full" dir={dir}>
              <div className="mb-7">
                <h1 className="text-2xl font-bold text-center text-[#0F224D] mb-1">
                  {t('login_title')}
                </h1>
              </div>

              {serverErr && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 flex items-center gap-2 text-red-500 text-sm">
                  <i className="fa-solid fa-circle-exclamation flex-shrink-0" />
                  {serverErr}
                </div>
              )}

              <InputField
                label={t('login_email')} type="email" placeholder="example@email.com"
                value={form.email} onChange={v => update('email', v)}
                error={errors.email} icon="envelope" />

              <InputField
                label={t('login_password')}
                type={showPass ? 'text' : 'password'} placeholder="••••••••"
                value={form.password} onChange={v => update('password', v)}
                error={errors.password} icon="lock"
                rightAction={{ icon:showPass?'eye-slash':'eye', onClick:()=>setShowPass(p=>!p) }} />

              <div className="flex justify-start -mt-2 mb-6">
                <Link to="/forgot-password" className="text-xs text-[#0F224D] hover:underline">
                  {t('login_forgot')}
                </Link>
              </div>

              <Button loading={loading} onClick={handleLogin} icon="right-to-bracket">
                {t('login_btn')}
              </Button>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-[#D6E0F0]" />
                <span className="text-xs text-[#8A96AC]">{lang==='ar'?'أو':'or'}</span>
                <div className="flex-1 h-px bg-[#D6E0F0]" />
              </div>

              <Link to="/register"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-[#D6E0F0] text-sm font-medium text-[#4A5A78] hover:border-[#0F224D] hover:text-[#0F224D] transition-colors">
                <i className="fa-solid fa-user-plus text-sm" />
                {t('login_no_account')}
              </Link>

              {/* زر اللغة */}
              <div className="flex justify-center mt-8">
                <button onClick={toggleLang}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-colors"
                  style={{ background:'#E6EDF8', borderColor:'#D6E0F0', color:'#8A96AC' }}>
                  <i className="fa-solid fa-language text-sm" style={{ color:'#0F224D' }} />
                  {lang==='ar' ? 'English' : 'العربية'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}