// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <>
      <Helmet>
        <title>404 — Hanasaku 🥀</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{ fontSize: '4rem', marginBottom: '12px', filter: 'grayscale(0.5)' }}>🥀</div>
          <h1 className="pixel-heading" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>404</h1>
          <h2 style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.5rem', textShadow: '0 0 10px var(--accent-glow)', marginBottom: '12px' }}>
            {t('404.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginBottom: '24px' }}>
            {t('404.message')}
          </p>
          <div className="divider-y2k">✦ ✧ ✦</div>
          <Link to="/" className="btn-y2k" style={{ display: 'inline-block', textDecoration: 'none', marginTop: '16px' }}>
            🌸 {t('404.back')}
          </Link>
          <div style={{ marginTop: '20px', fontSize: '1rem', opacity: 0.3 }} aria-hidden="true">
            ♡ ★ 🌸 ★ ♡
          </div>
        </motion.div>
      </div>
    </>
  )
}
