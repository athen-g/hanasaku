// src/components/common/Sidebar.jsx
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/context/AuthContext'
import SectionBox from './SectionBox'
import { getCurrentPhase, PHASE_INFO } from '@/utils/cycleCalc'

export default function Sidebar() {
  const { t } = useTranslation()
  const { profile, user } = useAuth()

  const phase = profile?.last_period_start
    ? getCurrentPhase(profile.last_period_start, profile.avg_cycle_length, profile.avg_period_duration)
    : null

  const phaseInfo = phase ? PHASE_INFO[phase.phase] : null

  return (
    <aside aria-label="Profile sidebar">
      {/* Profile box */}
      <SectionBox title={profile?.name || 'Hanasaku User'} icon="🌸">
        <div style={{ textAlign: 'center' }}>
          {/* Avatar */}
          <div style={{
            width: '80px', height: '80px',
            borderRadius: '4px',
            border: '3px solid var(--border)',
            boxShadow: '0 0 12px var(--accent-glow)',
            overflow: 'hidden',
            margin: '0 auto 8px',
            background: 'var(--input-bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2.5rem',
          }}>
            {profile?.avatar_url
              ? <img src={profile.avatar_url} alt={`${profile.name}'s avatar`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
              : '🌸'}
          </div>

          {/* Online badge */}
          <div className="online-badge" style={{ justifyContent: 'center', marginBottom: '6px' }}>
            <span className="online-dot" />
            <span>{t('dashboard.onlineNow')}</span>
          </div>

          {/* Current phase */}
          {phaseInfo && (
            <div style={{ marginTop: '8px' }}>
              <span style={{ fontSize: '1.5rem' }}>{phaseInfo.icon}</span>
              <div style={{
                fontSize: '0.75rem',
                color: phaseInfo.color,
                fontFamily: 'Nunito, sans-serif',
                textShadow: `0 0 6px ${phaseInfo.color}`,
              }}>
                {t(`phases.${phase.phase}`)}
              </div>
              {phase.daysRemaining >= 0 && (
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {phase.daysRemaining} {t('common.days')} until next period
                </div>
              )}
            </div>
          )}
        </div>
      </SectionBox>

      {/* Divider */}
      <div className="divider-y2k">✦ ✧ ✦ ✧ ✦</div>

      {/* Quick links */}
      <SectionBox title="Quick Links" icon="★">
        <nav aria-label="Quick navigation">
          {[
            { to: '/dashboard',   icon: '🌸', label: t('nav.home') },
            { to: '/calendar',    icon: '📅', label: t('nav.calendar') },
            { to: '/log',         icon: '📝', label: t('nav.log') },
            { to: '/insights',    icon: '📊', label: t('nav.insights') },
            { to: '/medications', icon: '💊', label: t('nav.medications') },
            { to: '/history',     icon: '📖', label: t('nav.history') },
          ].map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 4px',
                textDecoration: 'none',
                color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                fontFamily: 'Nunito, sans-serif',
                fontSize: '0.85rem',
                borderBottom: '1px dotted rgba(255,105,180,0.2)',
                transition: 'color 0.2s',
                textShadow: isActive ? '0 0 6px var(--accent)' : 'none',
              })}
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </SectionBox>

      {/* Decorative */}
      <div style={{
        textAlign: 'center',
        padding: '8px',
        fontSize: '1.2rem',
        color: 'var(--accent)',
        opacity: 0.6,
        letterSpacing: '0.2em',
      }} aria-hidden="true">
        ♡ ♡ ♡
      </div>

      {/* Decorative box with butterflies */}
      <div style={{
        border: '1px solid var(--border)',
        padding: '8px',
        textAlign: 'center',
        fontSize: '0.7rem',
        color: 'var(--text-muted)',
        fontFamily: 'Nunito, sans-serif',
        lineHeight: 1.5,
        background: 'var(--card-bg)',
      }}>
        <div style={{ fontSize: '1rem', marginBottom: '4px' }} aria-hidden="true">🦋 ★ 🦋 ★ 🦋</div>
        <div>Hanasaku 花咲く</div>
        <div style={{ opacity: 0.6 }}>Track your bloom 🌸</div>
      </div>
    </aside>
  )
}
