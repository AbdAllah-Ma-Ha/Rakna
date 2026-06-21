import { Link, useNavigate, useLocation } from 'react-router-dom'
import { logout, getUser } from '../utils/auth'
import { useLang } from '../context/LanguageContext'
import { useSettings } from '../context/SettingsContext'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user     = getUser()
  const { t, lang, isRTL } = useLang()
  const { theme } = useSettings()

  const dir = isRTL ? 'rtl' : 'ltr'

  const NAV_LINKS = [
    { to:'/map',      icon:'map-location-dot', label:t('nav_map')      },
    { to:'/bookings', icon:'calendar-check',   label:t('nav_bookings') },
    { to:'/wallet',   icon:'wallet',           label:t('nav_wallet')   },
  ]

  return (
    <nav className="hidden md:flex items-center justify-between px-8 py-3.5 sticky top-0 z-[2000]"
      style={{
        background:   'var(--nav-bg)',
        borderBottom: '1px solid var(--nav-border)',
        boxShadow:    'var(--card-shadow)',
        direction:    dir,
      }}>

      {/* لوقو */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <img
          src={theme === 'dark' ? '/logo-dark.png' : '/logo-light.png'}
          alt="ركنة"
          className="h-16 w-auto object-contain cursor-pointer"
        />
      </div>

      {/* روابط الناف */}
      <div className="flex items-center gap-1">
        {NAV_LINKS.map(({ to, icon, label }) => {
          const isActive = location.pathname === to
          return (
            <Link key={to} to={to}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={{
                background: isActive ? 'var(--primary-l)' : 'transparent',
                color:      isActive ? 'var(--primary)'   : 'var(--text-2)',
              }}>
              <i className={`fa-solid fa-${icon} text-sm`} />
              {label}
            </Link>
          )
        })}
      </div>

      {/* حساب + خروج */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <Link to="/profile"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors"
          style={{ color:'var(--text)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background:'var(--primary-l)' }}>
            <i className="fa-solid fa-user text-xs" style={{ color:'var(--primary)' }} />
          </div>
          <span className="text-sm font-medium">
            {user?.firstName || t('nav_profile')}
          </span>
        </Link>
        <button
          onClick={() => { logout(); navigate('/') }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-colors"
          style={{ color:'var(--text-3)' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--error)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
        >
          <i className="fa-solid fa-right-from-bracket" />
          {t('nav_logout')}
        </button>
      </div>
    </nav>
  )
}