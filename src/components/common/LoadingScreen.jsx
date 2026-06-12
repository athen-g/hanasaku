// src/components/common/LoadingScreen.jsx
import { useTranslation } from 'react-i18next'

export default function LoadingScreen() {
  const { t } = useTranslation()
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'var(--bg)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '24px', zIndex: 9999,
    }}>
      <div style={{
        fontSize: '3rem',
        animation: 'float 1.5s ease-in-out infinite',
      }}>🌸</div>
      <div style={{
        fontFamily: '"Press Start 2P", monospace',
        color: 'var(--accent)',
        fontSize: '0.7rem',
        textShadow: '0 0 10px var(--accent)',
        letterSpacing: '0.2em',
        animation: 'glow 2s ease-in-out infinite',
      }}>
        HANASAKU
      </div>
      <div style={{
        width: '160px', height: '4px',
        background: 'var(--input-bg)',
        borderRadius: '2px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
      }}>
        <div style={{
          height: '100%',
          background: 'var(--accent)',
          boxShadow: '0 0 8px var(--accent)',
          animation: 'shimmer 1s ease-in-out infinite',
          backgroundSize: '200% 100%',
          backgroundImage: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
        }} />
      </div>
      <div style={{
        color: 'var(--text-muted)',
        fontFamily: 'Nunito, sans-serif',
        fontSize: '0.8rem',
      }}>{t('common.loading')}</div>
    </div>
  )
}
