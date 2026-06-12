// src/components/common/MobileNav.jsx
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/context/AuthContext'

const PRIMARY_TABS = [
  { to: '/dashboard',   icon: '🌸', key: 'home' },
  { to: '/calendar',    icon: '📅', key: 'calendar' },
  { to: '/log',         icon: '📝', key: 'log' },
  { to: '/insights',    icon: '📊', key: 'insights' },
  { to: '/settings',    icon: '⚙️', key: 'settings' },
]

export default function MobileNav() {
  const { t } = useTranslation()
  const { isPrimary } = useAuth()
  const tabs = isPrimary ? PRIMARY_TABS : [
    { to: '/partner', icon: '🌸', key: 'partner' },
    { to: '/settings', icon: '⚙️', key: 'settings' },
  ]

  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {tabs.map(tab => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
          aria-label={t(`nav.${tab.key}`)}
        >
          <span className="mobile-nav-icon" aria-hidden="true">{tab.icon}</span>
          <span>{t(`nav.${tab.key}`)}</span>
        </NavLink>
      ))}
    </nav>
  )
}
