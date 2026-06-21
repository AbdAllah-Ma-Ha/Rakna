import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import { useSettings } from '../../context/SettingsContext'
import { useLang } from '../../context/LanguageContext'

export default function AccessibilityPage() {
  const navigate = useNavigate()
  const { theme, toggleTheme, fontSize, setFontSize, FONT_LABELS, driveMode, toggleDriveMode, contrast, toggleContrast } = useSettings()
  const { t, lang, toggleLang, isRTL } = useLang()

  const dir = isRTL ? 'rtl' : 'ltr'

  const Toggle = ({ on, onToggle }) => (
    <button onClick={onToggle}
      className="relative w-12 h-6 rounded-full transition-colors flex-shrink-0"
      style={{ background: on ? 'var(--primary)' : 'var(--border)' }}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${on?'left-7':'left-1'}`} />
    </button>
  )

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="flex-1 pb-20 md:pb-8">

        {/* موبايل هيدر */}
        <div className="md:hidden border-b px-5 py-4 flex items-center gap-3"
          style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
          <button onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background:'var(--bg)' }}>
            <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`}
              style={{ color:'var(--text-2)' }} />
          </button>
          <h1 className="text-base font-bold" style={{ color:'var(--text)' }}>
            {t('access_title')}
          </h1>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-5 md:py-8 flex flex-col gap-4">

          {/* ── المظهر ── */}
          <div className="rounded-2xl overflow-hidden border"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <div className="px-5 py-4 border-b" style={{ borderColor:'var(--border)', background:'var(--bg)' }}>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                {t('access_appear')}
              </p>
            </div>

            <div className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor:'var(--border)' }} dir={dir}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background:'var(--primary-l)' }}>
                  <i className={`fa-solid fa-${theme==='dark'?'moon':'sun'} text-sm`}
                    style={{ color:'var(--primary)' }} />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
                    {theme==='dark' ? t('access_dark') : t('access_appear')}
                  </p>
                  <p className="text-xs" style={{ color:'var(--text-3)' }}>{t('access_dark_sub')}</p>
                </div>
              </div>
              <Toggle on={theme==='dark'} onToggle={toggleTheme} />
            </div>

            <div className="flex items-center justify-between px-5 py-4" dir={dir}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background:'var(--primary-l)' }}>
                  <i className="fa-solid fa-circle-half-stroke text-sm" style={{ color:'var(--primary)' }} />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color:'var(--text)' }}>{t('access_contrast')}</p>
                  <p className="text-xs" style={{ color:'var(--text-3)' }}>{t('access_cont_sub')}</p>
                </div>
              </div>
              <Toggle on={contrast} onToggle={toggleContrast} />
            </div>
          </div>

          {/* ── اللغة ── */}
          <div className="rounded-2xl overflow-hidden border"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <div className="px-5 py-4 border-b" style={{ borderColor:'var(--border)', background:'var(--bg)' }}>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                {lang==='ar' ? 'اللغة' : 'Language'}
              </p>
            </div>
            <div className="flex items-center justify-between px-5 py-4" dir={dir}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background:'var(--primary-l)' }}>
                  <i className="fa-solid fa-language text-sm" style={{ color:'var(--primary)' }} />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
                    {lang==='ar' ? 'اللغة العربية' : 'English Language'}
                  </p>
                  <p className="text-xs" style={{ color:'var(--text-3)' }}>
                    {lang==='ar' ? 'التطبيق باللغة العربية' : 'App in English'}
                  </p>
                </div>
              </div>
              <button onClick={toggleLang}
                className="px-4 py-2 rounded-xl text-sm font-bold border transition-all"
                style={{ background:'var(--primary-l)', borderColor:'var(--primary-b)', color:'var(--primary)' }}>
                {lang==='ar' ? 'EN' : 'ع'}
              </button>
            </div>
          </div>

          {/* ── حجم الخط ── */}
          <div className="rounded-2xl overflow-hidden border"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <div className="px-5 py-4 border-b" style={{ borderColor:'var(--border)', background:'var(--bg)' }}>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                {t('access_font')}
              </p>
            </div>
            <div className="p-5" dir={dir}>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {Object.entries(FONT_LABELS).map(([key, label]) => (
                  <button key={key} onClick={() => setFontSize(key)}
                    className="py-3 rounded-xl border text-sm font-medium transition-all"
                    style={{
                      background:  fontSize===key ? 'var(--primary)' : 'var(--bg)',
                      color:       fontSize===key ? '#ffffff'         : 'var(--text-2)',
                      borderColor: fontSize===key ? 'var(--primary)' : 'var(--border)',
                    }}>
                    {lang==='ar' ? label : { sm:'Small', md:'Medium', lg:'Large', xl:'X-Large' }[key]}
                  </button>
                ))}
              </div>
              <div className="rounded-xl p-4 border" style={{ background:'var(--bg)', borderColor:'var(--border)' }}>
                <p className="text-sm font-medium mb-1" style={{ color:'var(--text)' }}>{t('access_preview')}</p>
                <p style={{ color:'var(--text-2)' }}>{t('access_preview_text')}</p>
              </div>
            </div>
          </div>

          {/* ── وضع القيادة ── */}
          <div className="rounded-2xl overflow-hidden border"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <div className="px-5 py-4 border-b" style={{ borderColor:'var(--border)', background:'var(--bg)' }}>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color:'var(--text-3)' }}>
                {t('access_drive')}
              </p>
            </div>
            <div className="flex items-center justify-between px-5 py-4" dir={dir}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: driveMode ? '#FEF9C3' : 'var(--primary-l)' }}>
                  <i className="fa-solid fa-car text-sm"
                    style={{ color: driveMode ? '#854F0B' : 'var(--primary)' }} />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color:'var(--text)' }}>
                    {t('access_drive')}
                    {driveMode && (
                      <span className="mx-2 text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background:'#FEF9C3', color:'#854F0B' }}>
                        {t('access_drive_on')}
                      </span>
                    )}
                  </p>
                  <p className="text-xs" style={{ color:'var(--text-3)' }}>{t('access_drive_sub')}</p>
                </div>
              </div>
              <Toggle on={driveMode} onToggle={toggleDriveMode} />
            </div>
            {driveMode && (
              <div className="mx-5 mb-5 p-4 rounded-xl border"
                style={{ background:'#FEF9C3', borderColor:'#FDE047' }}>
                <div className="flex items-start gap-2" dir={dir}>
                  <i className="fa-solid fa-triangle-exclamation text-sm mt-0.5 flex-shrink-0"
                    style={{ color:'#854F0B' }} />
                  <p className="text-xs leading-relaxed" style={{ color:'#633806' }}>
                    {t('access_drive_warn')}
                  </p>
                </div>
              </div>
            )}
          </div>

          {driveMode && (
            <div className="rounded-2xl overflow-hidden border-2" style={{ borderColor:'#EAB308' }}>
              <div className="px-5 py-3" style={{ background:'#FEF9C3' }}>
                <p className="text-xs font-bold" style={{ color:'#854F0B' }}>
                  {lang==='ar' ? 'معاينة وضع القيادة' : 'Drive Mode Preview'}
                </p>
              </div>
              <div className="p-5 flex flex-col gap-3" style={{ background:'var(--surface)' }} dir={dir}>
                <button className="w-full rounded-2xl font-bold text-white drive-btn flex items-center justify-center gap-3"
                  style={{ background:'var(--primary)', minHeight:'64px', fontSize:'1.2rem' }}>
                  <i className="fa-solid fa-map-location-dot" />
                  {lang==='ar' ? 'عرض الخريطة' : 'View Map'}
                </button>
                <button className="w-full rounded-2xl font-bold drive-btn flex items-center justify-center gap-3 border"
                  style={{ background:'var(--bg)', color:'var(--text)', borderColor:'var(--border)', minHeight:'64px', fontSize:'1.2rem' }}>
                  <i className="fa-solid fa-calendar-check" />
                  {lang==='ar' ? 'حجوزاتي' : 'My Bookings'}
                </button>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              setFontSize('md')
              if (driveMode) toggleDriveMode()
              if (contrast) toggleContrast()
              if (theme==='dark') toggleTheme()
            }}
            className="w-full rounded-2xl py-3.5 text-sm font-bold border transition-colors"
            style={{ background:'var(--bg)', color:'var(--text-2)', borderColor:'var(--border)' }}
            dir={dir}>
            <i className="fa-solid fa-rotate-left ml-2" />
            {t('access_reset')}
          </button>

        </div>
      </div>
      <BottomNav />
    </div>
  )
}