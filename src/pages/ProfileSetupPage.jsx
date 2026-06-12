// src/pages/ProfileSetupPage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'

const CONDITIONS = ['pcos','endometriosis','fibroids','thyroid','anemia','none']
const FLOW_OPTIONS = ['light','medium','heavy']

export default function ProfileSetupPage() {
  const { t } = useTranslation()
  const { user, fetchProfile } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    dob: '',
    avg_cycle_length: 28,
    avg_period_duration: 5,
    last_period_start: '',
    flow_preference: 'medium',
    conditions: [],
  })
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(null)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const toggleCondition = (c) => {
    set('conditions', form.conditions.includes(c)
      ? form.conditions.filter(x => x !== c)
      : [...form.conditions.filter(x => x !== 'none'), c])
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setAvatarFile(file)
      setAvatarPreview(URL.createObjectURL(file))
    }
  }

  const handleFinish = async () => {
    if (!form.name.trim()) { toast.error('Please enter your name'); return }
    setLoading(true)

    let avatar_url = null
    if (avatarFile) {
      const ext = avatarFile.name.split('.').pop()
      const path = `${user.id}/avatar.${ext}`
      const { error: upErr } = await supabase.storage.from('avatars').upload(path, avatarFile, { upsert: true })
      if (!upErr) {
        const { data: signedData } = await supabase.storage.from('avatars').createSignedUrl(path, 60 * 60 * 24 * 365)
        avatar_url = signedData?.signedUrl
      }
    }

    const { error } = await supabase.from('profiles').update({
      ...form,
      avatar_url,
      conditions: form.conditions,
      fertility_tracking_enabled: true,
    }).eq('user_id', user.id)

    setLoading(false)
    if (error) { toast.error(t('common.error')); return }
    await fetchProfile(user.id)
    toast.success('Profile saved! Let\'s bloom 🌸')
    navigate('/history?wizard=true')
  }

  const steps = [
    { title: 'About You 🌸', num: 1 },
    { title: 'Your Cycle 📅', num: 2 },
    { title: 'Health Info 🌿', num: 3 },
  ]

  return (
    <>
      <Helmet><title>Setup Profile — Hanasaku 🌸</title></Helmet>
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative', zIndex: 1 }}>
        <div style={{ width: '100%', maxWidth: '520px' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h1 className="glow-heading" style={{ fontSize: '1.5rem' }}>🌸 {t('profile.setup')}</h1>
          </div>

          {/* Step indicators */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
            {steps.map(s => (
              <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{
                  width: '28px', height: '28px',
                  borderRadius: '50%',
                  border: `2px solid ${step >= s.num ? 'var(--accent)' : 'rgba(255,105,180,0.3)'}`,
                  background: step > s.num ? 'var(--accent)' : step === s.num ? 'rgba(255,105,180,0.2)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.7rem', fontFamily: 'Fredoka One, cursive',
                  color: step >= s.num ? 'var(--accent)' : 'var(--text-muted)',
                  boxShadow: step === s.num ? '0 0 8px var(--accent-glow)' : 'none',
                  transition: 'all 0.3s',
                }}>{step > s.num ? '✓' : s.num}</div>
                {s.num < 3 && <div style={{ width: '30px', height: '1px', background: step > s.num ? 'var(--accent)' : 'rgba(255,105,180,0.2)' }} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1 — Name, DOB, Avatar */}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div className="section-box shimmer-card">
                  <div className="section-header"><span>🌸</span><span>About You</span></div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Avatar upload */}
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        width: '80px', height: '80px', borderRadius: '4px',
                        border: '3px solid var(--border)', boxShadow: '0 0 12px var(--accent-glow)',
                        margin: '0 auto 10px', background: 'var(--input-bg)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2.5rem', overflow: 'hidden', cursor: 'pointer',
                      }} onClick={() => document.getElementById('avatar-input').click()}>
                        {avatarPreview ? <img src={avatarPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🌸'}
                      </div>
                      <input id="avatar-input" type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
                      <button type="button" onClick={() => document.getElementById('avatar-input').click()} className="btn-y2k" style={{ fontSize: '0.75rem', padding: '4px 12px' }}>
                        📷 {t('profile.avatar')}
                      </button>
                    </div>

                    <div>
                      <label htmlFor="name" style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.name')} *</label>
                      <input id="name" type="text" value={form.name} onChange={e => set('name', e.target.value)} className="input-y2k" placeholder="Your name 🌸" required />
                    </div>
                    <div>
                      <label htmlFor="dob" style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.dob')}</label>
                      <input id="dob" type="date" value={form.dob} onChange={e => set('dob', e.target.value)} className="input-y2k" />
                    </div>
                    <button onClick={() => { if (!form.name.trim()) { toast.error('Name is required'); return } setStep(2) }} className="btn-y2k" style={{ width: '100%' }}>
                      {t('common.next')} →
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2 — Cycle info */}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="section-box shimmer-card">
                  <div className="section-header"><span>📅</span><span>Your Cycle</span></div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.lastPeriod')} *</label>
                      <input type="date" value={form.last_period_start} onChange={e => set('last_period_start', e.target.value)} className="input-y2k" />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.cycleLength')}: <strong style={{ color: 'var(--accent)' }}>{form.avg_cycle_length}</strong></label>
                      <input type="range" min="21" max="45" value={form.avg_cycle_length} onChange={e => set('avg_cycle_length', +e.target.value)} style={{ width: '100%', accentColor: 'var(--accent)' }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}><span>21</span><span>45</span></div>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.periodDuration')}: <strong style={{ color: 'var(--accent)' }}>{form.avg_period_duration}</strong></label>
                      <input type="range" min="2" max="10" value={form.avg_period_duration} onChange={e => set('avg_period_duration', +e.target.value)} style={{ width: '100%', accentColor: 'var(--accent)' }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}><span>2</span><span>10</span></div>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.flowPreference')}</label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {FLOW_OPTIONS.map(f => (
                          <button key={f} type="button" onClick={() => set('flow_preference', f)}
                            style={{
                              flex: 1, padding: '8px', borderRadius: '999px',
                              border: `2px solid ${form.flow_preference === f ? 'var(--accent)' : 'rgba(255,105,180,0.3)'}`,
                              background: form.flow_preference === f ? 'var(--accent)' : 'transparent',
                              color: form.flow_preference === f ? '#fff' : 'var(--text-muted)',
                              cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontSize: '0.8rem',
                              transition: 'all 0.2s',
                            }}>
                            {t(`profile.flow.${f}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => setStep(1)} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)', flex: '0 0 auto' }}>← {t('common.back')}</button>
                      <button onClick={() => setStep(3)} className="btn-y2k" style={{ flex: 1 }}>{t('common.next')} →</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Conditions */}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="section-box shimmer-card">
                  <div className="section-header"><span>🌿</span><span>Health Info</span></div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>{t('profile.conditions')} ({t('common.optional')})</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {CONDITIONS.map(c => (
                          <button key={c} type="button" onClick={() => toggleCondition(c)}
                            className={`symptom-chip ${form.conditions.includes(c) ? 'active' : ''}`}>
                            {t(`profile.conditionOptions.${c}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div style={{ background: 'rgba(255,105,180,0.08)', border: '1px solid rgba(255,105,180,0.3)', borderRadius: '4px', padding: '12px', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
                      <strong style={{ color: 'var(--accent)' }}>🌿 Fertility Tracking</strong> is ON by default. You can turn it off anytime in Settings.
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => setStep(2)} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)', flex: '0 0 auto' }}>← {t('common.back')}</button>
                      <button onClick={handleFinish} className="btn-y2k" disabled={loading} style={{ flex: 1 }}>
                        {loading ? '✨ saving...' : '🌸 Start Tracking'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}
