import { NavLink } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

export default function BottomNav() {
  const { t } = useLang()

  const NAV_ITEMS = [
    { to:'/map',      icon:'map-location-dot', label:t('nav_map')      },
    { to:'/bookings', icon:'calendar-check',   label:t('nav_bookings') },
    { to:'/wallet',   icon:'wallet',           label:t('nav_wallet')   },
    { to:'/profile',  icon:'user',             label:t('nav_profile')  },
  ]

  return (
    <nav className="fixed bottom-0 right-0 left-0 z-[2000] md:hidden"
      style={{
        background: 'var(--nav-bg)',
        borderTop:  '1px solid var(--nav-border)',
      }}>
      <div className="flex">
        {NAV_ITEMS.map(({ to, icon, label }) => (
          <NavLink key={to} to={to}
            className="flex-1 flex flex-col items-center justify-center py-3 gap-1 text-xs transition-colors"
            style={({ isActive }) => ({
              color: isActive ? 'var(--primary)' : 'var(--text-3)',
            })}>
            {({ isActive }) => (
              <>
                <div className="w-10 h-6 rounded-full flex items-center justify-center transition-all"
                  style={{ background: isActive ? 'var(--primary-l)' : 'transparent' }}>
                  <i className={`fa-solid fa-${icon} text-base`} />
                </div>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}