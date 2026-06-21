import { useNavigate } from 'react-router-dom'
import { useLang } from '../../context/LanguageContext'

export default function WelcomePage() {
  const navigate = useNavigate()
  const { t, lang, toggleLang } = useLang()

  return (
    <div className="min-h-screen bg-white lg:bg-[#E6EDF8] flex items-center justify-center lg:p-6">
      <div className="w-full lg:max-w-5xl">
        <div className="flex flex-col lg:flex-row lg:bg-white lg:rounded-3xl lg:shadow-sm lg:border lg:border-[#D6E0F0] overflow-hidden lg:min-h-[560px]">

          {/* ── يسار — ديسكتوب (خلفية غامقة → لوقو أبيض) ── */}
          <div className="hidden lg:flex w-[42%] bg-[#0F224D] flex-col items-center justify-between p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <img src="/logo-dark.png" alt="ركنة" className="w-48 h-auto object-contain" />
              <div>
                <p className="text-[11px] font-bold text-white/50 tracking-[4px] uppercase mb-3">Smart Parking</p>
                <p className="text-sm text-white leading-relaxed tracking-[2px]">
                  LandUse and Urban Regeneration 2026
                </p>
              </div>
            </div>
          </div>

          {/* ── يمين — المحتوى (خلفية بيضاء → لوقو أزرق) ── */}
          <div className="flex-1 flex flex-col justify-center px-6 py-10 lg:px-12">

            {/* صورة الموبايل */}
            <div className="flex lg:hidden justify-center mb-8">
              <img src="/logo-light.png" alt="ركنة" className="w-44 h-auto object-contain" />
            </div>

            <div className="max-w-sm mx-auto w-full" dir={lang==='ar'?'rtl':'ltr'}>
              <h1 className="text-2xl text-center font-bold text-[#0F224D] mb-2">
                {t('welcome_title')}
              </h1>
              <p className="text-sm text-center text-[#8A96AC] mb-8 leading-relaxed">
                {t('welcome_subtitle')}
              </p>

              <div className="flex flex-col gap-3">
                <button onClick={() => navigate('/login')}
                  className="w-full bg-[#0F224D] hover:bg-[#0A1838] text-white rounded-2xl py-4 text-base font-bold transition-colors">
                  {t('welcome_login')}
                </button>
                <button onClick={() => navigate('/register')}
                  className="w-full bg-[#E6EDF8] hover:bg-[#D6E0F0] border border-[#D6E0F0] hover:border-[#0F224D] text-[#0F224D] rounded-2xl py-4 text-base font-bold transition-colors">
                  {t('welcome_register')}
                </button>
                <p className="text-center text-xs text-[#8A96AC] mt-2">
                  {t('welcome_by_continuing')}{' '}
                  <span className="text-[#0F224D] cursor-pointer hover:underline">
                    {t('welcome_terms')}
                  </span>
                </p>
              </div>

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