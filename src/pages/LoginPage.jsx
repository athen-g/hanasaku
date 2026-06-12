// src/pages/LoginPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { LANGUAGES } from '@/utils/i18n'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) return

    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (error) {
      toast.error(t('auth.errors.loginFailed'))
    } else {
      navigate('/')
    }
  }

  return (
    <>
      <Helmet>
        <title>Login — Hanasaku 🌸</title>
        <meta name="description" content="Login to your Hanasaku cycle tracking account 🌸" />
      </Helmet>

      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        zIndex: 1,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ width: '100%', maxWidth: '420px' }}
        >
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🌸</div>
            <h1 className="pixel-heading" style={{ fontSize: '0.8rem', marginBottom: '4px' }}>
              HANASAKU
            </h1>
            <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem' }}>
              花咲く — Track your bloom
            </p>
          </div>

          {/* Language Selector */}
          <div style={{ marginBottom: '16px', textAlign: 'center' }}>
            <select
              value={i18n.language}
              onChange={(e) => {
                i18n.changeLanguage(e.target.value)
                localStorage.setItem('hanasaku_lang', e.target.value)
              }}
              className="input-y2k"
              style={{ width: 'auto', display: 'inline-block', cursor: 'pointer' }}
              aria-label="Select language"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.native}
                </option>
              ))}
            </select>
          </div>

          {/* Login form card */}
          <div className="section-box shimmer-card">
            <div className="section-header">
              <span>🌸</span>
              <span>{t('auth.loginTitle')}</span>
            </div>
            <div style={{ padding: '20px' }}>
              <form onSubmit={handleLogin} noValidate>
                <div style={{ marginBottom: '16px' }}>
                  <label
                    htmlFor="email"
                    style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}
                  >
                    {t('auth.email')}
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-y2k"
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label
                    htmlFor="password"
                    style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}
                  >
                    {t('auth.password')}
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-y2k"
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-y2k"
                  disabled={loading}
                  style={{ width: '100%', marginBottom: '12px' }}
                >
                  {loading ? '✨ logging in...' : t('auth.login')}
                </button>
              </form>

              <div className="divider-y2k">✦ ✧ ✦</div>

              <div style={{ textAlign: 'center', fontSize: '0.85rem', fontFamily: 'Nunito, sans-serif' }}>
                <span style={{ color: 'var(--text-muted)' }}>{t('auth.noAccount')} </span>
                <Link to="/signup" className="link-y2k">{t('auth.signup')}</Link>
              </div>
            </div>
          </div>

          {/* Public links */}
          <div style={{
            textAlign: 'center',
            marginTop: '16px',
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            fontSize: '0.8rem',
          }}>
            <Link to="/learn" className="link-y2k">📚 {t('nav.learn')}</Link>
            <Link to="/feel-better" className="link-y2k">🌿 {t('nav.wellness')}</Link>
          </div>

          {/* Decoration */}
          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.9rem', opacity: 0.5 }} aria-hidden="true">
            ♡ ★ 🌸 ★ ♡
          </div>
        </motion.div>
      </div>
    </>
  )
}
