// src/pages/SignupPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { LANGUAGES } from '@/utils/i18n'

export default function SignupPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1=account type, 2=credentials
  const [accountType, setAccountType] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()
    if (password !== confirm) { toast.error(t('auth.errors.passwordMismatch')); return }
    if (password.length < 8) { toast.error(t('auth.errors.weakPassword')); return }

    setLoading(true)
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) {
      toast.error(t('auth.errors.signupFailed'))
      setLoading(false)
      return
    }

    // Create profile row
    const { error: profileError } = await supabase.from('profiles').insert({
      user_id: data.user.id,
      name: email.split('@')[0],
      account_type: accountType,
      preferred_language: i18n.language,
    })

    // Create settings row
    await supabase.from('settings').insert({ user_id: data.user.id, theme: 'sakura' })

    setLoading(false)
    if (profileError) { toast.error(t('common.error')); return }

    toast.success(t('common.success'))
    navigate(accountType === 'primary' ? '/setup' : '/partner')
  }

  return (
    <>
      <Helmet>
        <title>Sign Up — Hanasaku 🌸</title>
        <meta name="description" content="Create your free Hanasaku cycle tracking account 🌸" />
      </Helmet>

      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: '480px' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '2.5rem' }}>🌸</div>
            <h1 className="pixel-heading" style={{ fontSize: '0.7rem', marginBottom: '4px' }}>HANASAKU</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif' }}>{t('auth.signupTitle')}</p>
          </div>

          {/* Language selector */}
          <div style={{ marginBottom: '16px', textAlign: 'center' }}>
            <select value={i18n.language} onChange={e => { i18n.changeLanguage(e.target.value); localStorage.setItem('hanasaku_lang', e.target.value) }} className="input-y2k" style={{ width: 'auto', display: 'inline-block', cursor: 'pointer' }} aria-label="Select language">
              {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.flag} {l.native}</option>)}
            </select>
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1 — Account type */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div className="section-box shimmer-card">
                  <div className="section-header"><span>🌸</span><span>{t('auth.chooseAccountType')}</span></div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Primary account card */}
                    <button onClick={() => { setAccountType('primary'); setStep(2) }} style={{
                      border: `2px solid ${accountType === 'primary' ? 'var(--accent)' : 'rgba(255,105,180,0.3)'}`,
                      background: accountType === 'primary' ? 'rgba(255,105,180,0.1)' : 'var(--card-bg)',
                      borderRadius: '4px', padding: '16px', cursor: 'pointer', textAlign: 'left',
                      transition: 'all 0.2s', boxShadow: accountType === 'primary' ? '0 0 12px var(--accent-glow)' : 'none',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '2rem' }}>🌸</span>
                        <div>
                          <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.1rem' }}>{t('auth.primaryAccount')}</div>
                          <div style={{ fontSize: '0.75rem', color: '#00cc44', fontWeight: 700 }}>⭐ Recommended</div>
                        </div>
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontFamily: 'Nunito, sans-serif', margin: 0 }}>{t('auth.primaryDesc')}</p>
                    </button>

                    {/* Partner account card */}
                    <button onClick={() => { setAccountType('partner'); setStep(2) }} style={{
                      border: `2px solid ${accountType === 'partner' ? 'var(--accent)' : 'rgba(255,105,180,0.3)'}`,
                      background: accountType === 'partner' ? 'rgba(255,105,180,0.1)' : 'var(--card-bg)',
                      borderRadius: '4px', padding: '16px', cursor: 'pointer', textAlign: 'left',
                      transition: 'all 0.2s', boxShadow: accountType === 'partner' ? '0 0 12px var(--accent-glow)' : 'none',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '2rem' }}>💑</span>
                        <div>
                          <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.1rem' }}>{t('auth.partnerAccount')}</div>
                        </div>
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontFamily: 'Nunito, sans-serif', margin: 0 }}>{t('auth.partnerDesc')}</p>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2 — Credentials */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="section-box shimmer-card">
                  <div className="section-header">
                    <span>{accountType === 'primary' ? '🌸' : '💑'}</span>
                    <span>{accountType === 'primary' ? t('auth.primaryAccount') : t('auth.partnerAccount')}</span>
                  </div>
                  <div style={{ padding: '20px' }}>
                    <form onSubmit={handleSignup} noValidate>
                      {[
                        { id: 'email', label: t('auth.email'), type: 'email', val: email, set: setEmail, placeholder: 'you@example.com', auto: 'email' },
                        { id: 'pw', label: t('auth.password'), type: 'password', val: password, set: setPassword, placeholder: '••••••••', auto: 'new-password' },
                        { id: 'cpw', label: t('auth.confirmPassword'), type: 'password', val: confirm, set: setConfirm, placeholder: '••••••••', auto: 'new-password' },
                      ].map(f => (
                        <div key={f.id} style={{ marginBottom: '16px' }}>
                          <label htmlFor={f.id} style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{f.label}</label>
                          <input id={f.id} type={f.type} value={f.val} onChange={e => f.set(e.target.value)} className="input-y2k" placeholder={f.placeholder} required autoComplete={f.auto} />
                        </div>
                      ))}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" onClick={() => setStep(1)} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)', flex: '0 0 auto' }}>
                          ← {t('common.back')}
                        </button>
                        <button type="submit" className="btn-y2k" disabled={loading} style={{ flex: 1 }}>
                          {loading ? '✨ creating...' : t('auth.signup')}
                        </button>
                      </div>
                    </form>
                    <div className="divider-y2k" style={{ marginTop: '16px' }}>♡ ♡ ♡</div>
                    <div style={{ textAlign: 'center', fontSize: '0.85rem', fontFamily: 'Nunito, sans-serif' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{t('auth.hasAccount')} </span>
                      <Link to="/login" className="link-y2k">{t('auth.login')}</Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  )
}
