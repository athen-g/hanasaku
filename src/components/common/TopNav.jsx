// src/components/common/TopNav.jsx
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'

const PRIMARY_TABS = [
  { to: '/dashboard',   icon: '🌸', key: 'home' },
  { to: '/calendar',    icon: '📅', key: 'calendar' },
  { to: '/log',         icon: '📝', key: 'log' },
  { to: '/insights',    icon: '📊', key: 'insights' },
  { to: '/medications', icon: '💊', key: 'medications' },
  { to: '/learn',       icon: '📚', key: 'learn' },
  { to: '/feel-better', icon: '🌿', key: 'wellness' },
  { to: '/settings',    icon: '⚙️', key: 'settings' },
]

const PARTNER_TABS = [
  { to: '/partner', icon: '🌸', key: 'partner' },
  { to: '/settings', icon: '⚙️', key: 'settings' },
]

export default function TopNav() {
  const { t } = useTranslation()
  const { isPrimary, signOut, profile } = useAuth()
  const { cycleTheme, theme } = useTheme()
  const tabs = isPrimary ? PRIMARY_TABS : PARTNER_TABS

  const themeIcons = { sakura: '🌸', grape: '💜', matrix: '💚' }

  return (
    <header className="top-nav" role="navigation" aria-label="Main navigation">
      {/* Logo */}
      <NavLink to="/" style={{ textDecoration: 'none', padding: '8px 12px', marginRight: '4px' }}>
        <span style={{
          fontFamily: '"Press Start 2P", monospace',
          fontSize: '0.65rem',
          color: 'var(--accent)',
          textShadow: '0 0 8px var(--accent)',
          whiteSpace: 'nowrap',
        }}>🌸 HANASAKU</span>
      </NavLink>

      {/* Nav tabs */}
      <nav style={{ display: 'flex', flex: 1, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {tabs.map(tab => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
          >
            <span aria-hidden="true">{tab.icon}</span>
            <span className="hidden md:inline">{t(`nav.${tab.key}`)}</span>
          </NavLink>
        ))}
      </nav>

      {/* Right side: theme switcher + signout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 8px' }}>
        <button
          onClick={cycleTheme}
          aria-label="Switch theme"
          title={`Current: ${theme}`}
          style={{
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '4px 8px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            color: 'var(--accent)',
          }}
        >
          {themeIcons[theme]}
        </button>
        <button
          onClick={signOut}
          className="btn-y2k"
          style={{ fontSize: '0.75rem', padding: '5px 10px' }}
          aria-label="Sign out"
        >
          {t('auth.logout')}
        </button>
      </div>
    </header>
  )
}
