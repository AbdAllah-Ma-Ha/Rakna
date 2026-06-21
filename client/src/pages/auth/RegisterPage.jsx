import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../../components/InputField'
import Button from '../../components/Button'
import { useLang } from '../../context/LanguageContext'
import { saveToken } from '../../utils/auth'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { t, lang, toggleLang } = useLang()

  const STEPS = [t('reg_title_1'), t('reg_title_2'), t('reg_title_3')]

  const [step,      setStep]      = useState(1)
  const [loading,   setLoading]   = useState(false)
  const [showPass,  setShowPass]  = useState(false)
  const [serverErr, setServerErr] = useState('')
  const [form, setForm] = useState({
    firstName:'', lastName:'', phone:'',
    email:'', password:'', confirmPassword:'',
  })
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(p => ({ ...p, [field]:value }))
    if (errors[field]) setErrors(p => ({ ...p, [field]:'' }))
    if (serverErr) setServerErr('')
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = lang==='ar' ? 'الاسم الأول مطلوب'  : 'First name required'
    if (!form.lastName.trim())  e.lastName  = lang==='ar' ? 'الاسم الأخير مطلوب' : 'Last name required'
    if (!form.phone.trim())     e.phone     = lang==='ar' ? 'رقم الهاتف مطلوب'   : 'Phone required'
    else if (!/^09\d{8}$/.test(form.phone)) e.phone = lang==='ar'
      ? 'صيغة غير صحيحة — مثال: 0912345678'
      : 'Invalid format — e.g. 0912345678'
    setErrors(e); return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.email.trim())                     e.email           = lang==='ar' ? 'البريد الإلكتروني مطلوب' : 'Email required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email           = lang==='ar' ? 'صيغة البريد غير صحيحة'   : 'Invalid email'
    if (!form.password)                         e.password        = lang==='ar' ? 'كلمة المرور مطلوبة'       : 'Password required'
    else if (form.password.length < 8)          e.password        = lang==='ar' ? 'كلمة المرور 8 أحرف على الأقل' : 'Minimum 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = lang==='ar' ? 'كلمات المرور غير متطابقة' : 'Passwords do not match'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (step===1 && validateStep1()) setStep(2)
    if (step===2 && validateStep2()) setStep(3)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 1000))
      saveToken('demo_token')
      localStorage.setItem('bp_user', JSON.stringify({
        firstName: form.firstName, lastName: form.lastName,
        email: form.email, role: 'driver'
      }))
      navigate('/map')
    } catch {
      setServerErr(lang==='ar'
        ? 'حدث خطأ في الاتصال، حاول مرة أخرى'
        : 'Connection error, please try again')
      setStep(2)
    } finally { setLoading(false) }
  }

  const dir = lang==='ar' ? 'rtl' : 'ltr'

  return (
    <div className="min-h-screen bg-white lg:bg-[#E6EDF8] flex items-center justify-center lg:p-6">
      <div className="w-full lg:max-w-5xl">
        <div className="flex flex-col lg:flex-row lg:bg-white lg:rounded-3xl lg:shadow-sm lg:border lg:border-[#D6E0F0] overflow-hidden lg:min-h-[560px]">

          {/* يسار */}
          <div className="hidden lg:flex w-[42%] bg-[#0F224D] flex-col justify-center p-12 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-[11px] font-bold text-center text-white/50 tracking-[4px] uppercase">Smart Parking</p>
              <h2 className="text-4xl text-center font-bold text-white leading-tight">
                {t('reg_hero_title').split('\n').map((line,i) => (
                  <span key={i}>{line}{i===0}</span>
                ))}
              </h2>
              <p className="text-sm text-center text-white/60 leading-relaxed">
                {t('reg_hero_sub').split('\n').map((line,i) => (
                  <span key={i}>{line}{i===0}</span>
                ))}
              </p>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {[
                { icon:'user-check',    key:'reg_feat_1' },
                { icon:'shield-halved', key:'reg_feat_2' },
                { icon:'qrcode',        key:'reg_feat_3' },
              ].map(({ icon, key }) => (
                <div key={key} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className={`fa-solid fa-${icon} text-white text-sm`} />
                  </div>
                  <p className="text-sm text-white/80">{t(key)}</p>
                </div>
              ))}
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

            {/* مؤشر الخطوات */}
            <div className="flex items-center justify-center gap-0 mb-8">
              {STEPS.map((label, i) => (
                <div key={i} className="flex items-center">
                  <div className="flex flex-col items-center gap-1">
                    <div className={[
                      'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                      i+1<step   ? 'bg-[#0F224D] text-white' :
                      i+1===step ? 'bg-[#0F224D] text-white ring-4 ring-[#0F224D]/15' :
                                   'bg-[#E6EDF8] text-[#8A96AC] border border-[#D6E0F0]',
                    ].join(' ')}>
                      {i+1<step ? <i className="fa-solid fa-check text-[9px]" /> : i+1}
                    </div>
                    <span className={`text-[10px] whitespace-nowrap ${i+1===step?'text-[#0F224D] font-medium':'text-[#8A96AC]'}`}>
                      {label}
                    </span>
                  </div>
                  {i<STEPS.length-1 && (
                    <div className={`w-12 h-px mx-2 mb-4 ${i+1<step?'bg-[#0F224D]':'bg-[#D6E0F0]'}`} />
                  )}
                </div>
              ))}
            </div>

            <div className="max-w-sm mx-auto w-full" dir={dir}>
              {serverErr && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4 flex items-center gap-2 text-red-500 text-sm">
                  <i className="fa-solid fa-circle-exclamation flex-shrink-0" />
                  {serverErr}
                </div>
              )}

              {step===1 && (
                <>
                  <div className="mb-5" />
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label={t('reg_first')} placeholder={lang==='ar'?'محمد':'Mohammed'}
                      value={form.firstName} onChange={v=>update('firstName',v)}
                      error={errors.firstName} icon="user" />
                    <InputField label={t('reg_last')} placeholder={lang==='ar'?'العربي':'Al-Arabi'}
                      value={form.lastName} onChange={v=>update('lastName',v)}
                      error={errors.lastName} />
                  </div>
                  <InputField label={t('reg_phone')} type="tel" placeholder="0912345678"
                    value={form.phone} onChange={v=>update('phone',v)}
                    error={errors.phone} icon="phone" />
                  <Button onClick={handleNext} icon="arrow-left">{t('reg_next')}</Button>
                  <div className="flex items-center gap-3 my-5">
                    <div className="flex-1 h-px bg-[#D6E0F0]" />
                    <span className="text-xs text-[#8A96AC]">{lang==='ar'?'أو':'or'}</span>
                    <div className="flex-1 h-px bg-[#D6E0F0]" />
                  </div>
                  <Link to="/login"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-[#D6E0F0] text-sm font-medium text-[#4A5A78] hover:border-[#0F224D] hover:text-[#0F224D] transition-colors">
                    <i className="fa-solid fa-right-to-bracket text-sm" />
                    {t('login_btn')}
                  </Link>
                  <p className="text-center text-xs text-[#8A96AC] mt-4">
                    {t('welcome_by_continuing')}{' '}
                    <span className="text-[#0F224D] cursor-pointer hover:underline">
                      {t('welcome_terms')}
                    </span>
                  </p>
                </>
              )}

              {step===2 && (
                <>
                  <div className="mb-5" />
                  <InputField label={t('reg_email')} type="email" placeholder="example@email.com"
                    value={form.email} onChange={v=>update('email',v)}
                    error={errors.email} icon="envelope" />
                  <InputField label={t('reg_pass')}
                    type={showPass?'text':'password'} placeholder="••••••••"
                    value={form.password} onChange={v=>update('password',v)}
                    error={errors.password} icon="lock"
                    rightAction={{ icon:showPass?'eye-slash':'eye', onClick:()=>setShowPass(p=>!p) }} />
                  <InputField label={t('reg_confirm')} type="password" placeholder="••••••••"
                    value={form.confirmPassword} onChange={v=>update('confirmPassword',v)}
                    error={errors.confirmPassword} icon="lock" />
                  <div className="flex gap-3">
                    <Button variant="secondary" fullWidth={false} onClick={() => setStep(1)} icon="arrow-right">
                      {t('back')}
                    </Button>
                    <Button onClick={handleNext} icon="arrow-left">{t('reg_next')}</Button>
                  </div>
                </>
              )}

              {step===3 && (
                <>
                  <div className="flex items-center gap-3 mb-5" />
                  <div className="bg-[#E6EDF8] border border-[#D6E0F0] rounded-xl overflow-hidden mb-5">
                    {[
                      [lang==='ar'?'الاسم':'Name',   `${form.firstName} ${form.lastName}`],
                      [lang==='ar'?'الهاتف':'Phone', form.phone],
                      [lang==='ar'?'البريد':'Email', form.email],
                    ].map(([label, value], i, arr) => (
                      <div key={label}
                        className={['flex justify-between items-center px-4 py-3', i<arr.length-1?'border-b border-[#D6E0F0]':''].join(' ')}>
                        <span className="text-sm text-[#8A96AC]">{label}</span>
                        <span className="text-sm font-medium text-[#0F224D]">{value}</span>
                      </div>
                    ))}
                  </div>
                  <Button loading={loading} onClick={handleSubmit} icon="check">
                    {t('reg_create')}
                  </Button>
                  <Button variant="secondary" onClick={() => setStep(2)} icon="arrow-right" className="mt-2">
                    {t('reg_edit')}
                  </Button>
                </>
              )}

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