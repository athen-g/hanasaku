// src/pages/WellnessPage.jsx
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { getCurrentPhase, PHASE_INFO } from '@/utils/cycleCalc'

const TIPS = {
  pain: {
    icon: '🌡️',
    title: 'Period Pain Relief',
    color: '#ff4466',
    items: [
      '🔥 Apply a warm heat pad to your lower abdomen for 15–20 minutes',
      '🧘 Try gentle yoga poses like child\'s pose and supine twist',
      '💧 Stay well hydrated — dehydration worsens cramps',
      '🫚 Gently massage your abdomen with circular motions',
      '💊 OTC pain relievers like ibuprofen can help — take with food',
      '🍫 Dark chocolate (70%+) has magnesium that may ease cramps',
      '🛁 A warm bath relaxes muscles and reduces pain',
    ],
  },
  exercise: {
    icon: '🏃',
    title: 'Exercise by Phase',
    color: '#00ddaa',
    phases: [
      { phase: 'Menstrual', icon: '🌑', text: 'Yoga, gentle walking, stretching. Honor your body — low energy is normal.' },
      { phase: 'Follicular', icon: '🌱', text: 'Great time for cardio, strength training, trying new classes. Energy is rising!' },
      { phase: 'Ovulation', icon: '⭐', text: 'Peak performance! HIIT, intense workouts, group fitness. You\'re at your strongest.' },
      { phase: 'Luteal', icon: '🌕', text: 'Pilates, swimming, lighter weights. Avoid over-exertion as progesterone rises.' },
    ],
  },
  nutrition: {
    icon: '🥗',
    title: 'Nutrition by Phase',
    color: '#ffaa00',
    phases: [
      { phase: 'Menstrual', icon: '🌑', text: 'Iron-rich foods (leafy greens, lentils), anti-inflammatory ginger and turmeric, dark chocolate for magnesium.' },
      { phase: 'Follicular', icon: '🌱', text: 'Fermented foods, lean proteins, seeds. Support estrogen with phytoestrogen-rich foods like flaxseed.' },
      { phase: 'Ovulation', icon: '⭐', text: 'Antioxidant-rich fruits and veggies, zinc (pumpkin seeds), vitamin C to support egg release.' },
      { phase: 'Luteal', icon: '🌕', text: 'Complex carbs to stabilize mood, calcium-rich foods, reduce caffeine and salt to ease bloating.' },
    ],
  },
  mentalHealth: {
    icon: '💜',
    title: 'Mood & Mental Health',
    color: '#9966ff',
    items: [
      '📔 Journal your feelings — tracking mood helps identify patterns',
      '🤝 Tell someone you trust how you\'re feeling',
      '🌿 5 minutes of mindfulness or deep breathing can reset your nervous system',
      '📱 Limit social media during luteal phase if it affects mood',
      '🎵 Music that matches or lifts your mood — both work scientifically',
      '🐾 Time with pets significantly reduces cortisol levels',
      '☀️ Get outside for natural light, even for 10 minutes',
      '🏥 If low mood persists, talk to a healthcare provider about PMDD',
    ],
  },
  sleep: {
    icon: '🌙',
    title: 'Sleep Tips During PMS',
    color: '#BF5FFF',
    items: [
      '🕙 Keep a consistent sleep schedule — even on weekends',
      '🌡️ A slightly cooler room (18–20°C) helps during hormonal temperature spikes',
      '📵 No screens 45 minutes before bed — blue light disrupts melatonin',
      '🛁 A warm bath 1 hour before bed raises then lowers body temperature, inducing sleep',
      '🌿 Magnesium glycinate before bed can reduce muscle tension and improve sleep quality',
      '💤 If you can\'t sleep, try progressive muscle relaxation or a body scan meditation',
      '☕ Limit caffeine after 2 PM, especially in your luteal phase',
    ],
  },
}

export default function WellnessPage() {
  const { t } = useTranslation()
  const { profile, isAuthenticated, fertilityEnabled } = useAuth()

  const phase = profile?.last_period_start
    ? getCurrentPhase(profile.last_period_start, profile.avg_cycle_length, profile.avg_period_duration)
    : null
  const phaseInfo = phase ? PHASE_INFO[phase.phase] : null

  return (
    <>
      <Helmet>
        <title>Feel Better — Hanasaku Wellness Tips 🌿</title>
        <meta name="description" content="Period pain relief, cycle-based exercise and nutrition tips, mood support, and sleep advice 🌿" />
        <link rel="canonical" href="https://hanasaku.app/feel-better" />
      </Helmet>

      <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Public header */}
        <header style={{ background: 'rgba(0,0,0,0.9)', borderBottom: '2px solid var(--border)', boxShadow: '0 0 16px var(--accent-glow)', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '0.65rem', color: 'var(--accent)', textShadow: '0 0 8px var(--accent)' }}>🌸 HANASAKU</span>
          </Link>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/learn" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem' }}>📚 Learn</Link>
            <Link to="/login" className="btn-y2k" style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '5px 12px' }}>Login</Link>
          </div>
        </header>

        <main style={{ maxWidth: '800px', margin: '0 auto', padding: '30px 16px', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <h1 className="glow-heading" style={{ fontSize: '2rem', marginBottom: '8px' }}>
                🌿 {t('wellness.title')}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
                Cycle-synced self-care, science-backed tips
              </p>
            </div>

            {/* Current phase tip (logged in users) */}
            {phaseInfo && (
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{
                border: `2px solid ${phaseInfo.color}`,
                borderRadius: '4px',
                padding: '16px',
                background: `${phaseInfo.color}15`,
                boxShadow: `0 0 16px ${phaseInfo.color}40`,
                marginBottom: '24px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '6px' }}>{phaseInfo.icon}</div>
                <div style={{ fontFamily: 'Fredoka One, cursive', color: phaseInfo.color, fontSize: '1.2rem' }}>
                  {t('wellness.forYourPhase')}: {t(`phases.${phase.phase}`)}
                </div>
                <p style={{ color: 'var(--text)', fontFamily: 'Nunito, sans-serif', fontSize: '0.88rem', marginTop: '8px', lineHeight: 1.6 }}>
                  {phaseInfo.description}
                </p>
              </motion.div>
            )}

            {/* Tip sections */}
            {Object.values(TIPS).map((section, si) => (
              <motion.section
                key={section.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: si * 0.08 }}
                style={{ border: `2px solid ${section.color}50`, borderRadius: '4px', background: 'var(--card-bg)', marginBottom: '16px', overflow: 'hidden' }}
              >
                {/* Section header */}
                <div style={{ background: `${section.color}20`, borderBottom: `1px solid ${section.color}40`, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.6rem' }} aria-hidden="true">{section.icon}</span>
                  <h2 style={{ fontFamily: 'Fredoka One, cursive', color: section.color, fontSize: '1.1rem', margin: 0, textShadow: `0 0 6px ${section.color}80` }}>
                    {section.title}
                  </h2>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  {section.items && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {section.items.map((item, i) => (
                        <div key={i} style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.6, paddingBottom: '8px', borderBottom: i < section.items.length - 1 ? `1px dotted ${section.color}30` : 'none' }}>
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                  {section.phases && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
                      {section.phases.map((p) => (
                        <div key={p.phase} style={{ border: `1px solid ${section.color}30`, borderRadius: '4px', padding: '10px', background: 'var(--input-bg)' }}>
                          <div style={{ fontFamily: 'Fredoka One, cursive', color: section.color, fontSize: '0.9rem', marginBottom: '4px' }}>
                            {p.icon} {p.phase}
                          </div>
                          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                            {p.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.section>
            ))}

            {/* CTA */}
            {!isAuthenticated && (
              <div style={{ textAlign: 'center', padding: '24px', border: '2px solid var(--border)', borderRadius: '4px', background: 'var(--card-bg)', boxShadow: '0 0 16px var(--accent-glow)', marginTop: '8px' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🌸</div>
                <h3 style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '8px' }}>
                  Get tips personalised to your current phase
                </h3>
                <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', marginBottom: '14px' }}>
                  Sign up free and Hanasaku shows you the right tips at the right time 🌸
                </p>
                <Link to="/signup" className="btn-y2k" style={{ textDecoration: 'none' }}>🌸 Join Hanasaku Free</Link>
              </div>
            )}

            <div className="divider-y2k" style={{ marginTop: '24px' }}>♡ ♡ ♡</div>
          </motion.div>
        </main>

        <footer style={{ textAlign: 'center', padding: '16px', borderTop: '1px solid rgba(255,105,180,0.2)', color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'Nunito, sans-serif' }}>
          <div aria-hidden="true" style={{ marginBottom: '6px' }}>🌸 ★ 🦋 ★ 🌸</div>
          Hanasaku 花咲く ·
          <Link to="/learn" className="link-y2k" style={{ marginLeft: '6px' }}>Learn</Link> ·
          <Link to="/login" className="link-y2k" style={{ marginLeft: '6px' }}>Login</Link>
        </footer>
      </div>
    </>
  )
}
