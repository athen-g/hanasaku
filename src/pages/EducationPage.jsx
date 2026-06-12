// src/pages/EducationPage.jsx
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const ARTICLES = [
  {
    key: 'whatIsCycle',
    icon: '🌸',
    color: '#FF69B4',
    content: `The menstrual cycle is a natural monthly process in people with uteruses. It prepares the body for potential pregnancy each month. The average cycle is 28 days, but anywhere from 21–35 days is normal. It starts on the first day of your period and ends the day before your next period begins.`,
  },
  {
    key: 'fourPhases',
    icon: '🌕',
    color: '#BF5FFF',
    content: `Your cycle has 4 phases:

🌑 Menstrual (Days 1–5): The uterine lining sheds. You may feel tired or have cramps — rest is important.

🌱 Follicular (Days 1–13, overlaps menstrual): Estrogen rises, an egg matures. Energy and mood often improve.

⭐ Ovulation (Around Day 14): A mature egg is released. You're at your most fertile. Many people feel great!

🌕 Luteal (Days 15–28): Progesterone rises to prepare for possible pregnancy. PMS symptoms may appear.`,
  },
  {
    key: 'fertilityOvulation',
    icon: '✿',
    color: '#00ddaa',
    content: `Ovulation happens when an ovary releases a mature egg, usually around day 14 of a 28-day cycle. The egg survives 12–24 hours; sperm can survive up to 5 days. Your fertile window is roughly days 10–16. Signs of ovulation include a slight rise in basal body temperature (BBT) and egg-white cervical mucus.`,
  },
  {
    key: 'pms',
    icon: '💜',
    color: '#9966ff',
    content: `Premenstrual Syndrome (PMS) affects up to 75% of people who menstruate. Symptoms typically appear 1–2 weeks before your period: mood swings, bloating, breast tenderness, headaches, and food cravings. Management tips: regular exercise, reducing caffeine and salt, getting enough sleep, and stress management. Severe PMS may be PMDD — talk to a doctor.`,
  },
  {
    key: 'pcos',
    icon: '🩺',
    color: '#ffaa00',
    content: `Polycystic Ovary Syndrome (PCOS) affects 1 in 10 people of reproductive age. Common signs: irregular periods, excess androgen (causing acne or extra hair growth), and polycystic ovaries on ultrasound. It can affect fertility but is manageable with lifestyle changes and medical support. If you suspect PCOS, see a healthcare provider.`,
  },
  {
    key: 'endometriosis',
    icon: '🌺',
    color: '#ff4466',
    content: `Endometriosis occurs when tissue similar to the uterine lining grows outside the uterus. It affects ~1 in 10 people who menstruate. Symptoms: severe period pain, pain during sex, heavy bleeding, and sometimes infertility. It's often under-diagnosed — if your pain is disrupting daily life, please seek medical care.`,
  },
  {
    key: 'hormones',
    icon: '⚗️',
    color: '#39FF14',
    content: `Four key hormones drive your cycle:

🔵 FSH (Follicle Stimulating Hormone): Signals follicles to grow
🟡 Estrogen: Builds uterine lining, boosts energy and mood
🟢 LH (Luteinizing Hormone): Triggers ovulation
🟣 Progesterone: Prepares uterus for pregnancy, dominates luteal phase

Hormone imbalances can cause irregular cycles, mood changes, and other symptoms.`,
  },
  {
    key: 'whenToSeeDoctor',
    icon: '🏥',
    color: '#ff9944',
    content: `See a healthcare provider if you experience:
• Periods that suddenly become very heavy or very light
• Cycles shorter than 21 days or longer than 35 days
• Severe cramps that interfere with daily activities
• Bleeding between periods
• No period for 3+ months (not pregnant)
• Symptoms that suggest PCOS or endometriosis
• Fertility concerns after 12 months of trying (6 months if over 35)`,
  },
]

// Public page — visible without login
export default function EducationPage() {
  const { t } = useTranslation()
  const [openKey, setOpenKey] = useState(null)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Hanasaku Learn Hub',
    description: 'Free menstrual health education articles',
    url: 'https://hanasaku.app/learn',
  }

  return (
    <>
      <Helmet>
        <title>Learn — Hanasaku Menstrual Health Education 🌸</title>
        <meta name="description" content="Free menstrual health education — understand your cycle, fertility, hormones, PCOS, and more 🌸" />
        <link rel="canonical" href="https://hanasaku.app/learn" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Public header */}
        <header style={{ background: 'rgba(0,0,0,0.9)', borderBottom: '2px solid var(--border)', boxShadow: '0 0 16px var(--accent-glow)', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '0.65rem', color: 'var(--accent)', textShadow: '0 0 8px var(--accent)' }}>🌸 HANASAKU</span>
          </Link>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/feel-better" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem' }}>🌿 Wellness</Link>
            <Link to="/login" className="btn-y2k" style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '5px 12px' }}>Login</Link>
          </div>
        </header>

        <main style={{ maxWidth: '800px', margin: '0 auto', padding: '30px 16px', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h1 className="glow-heading" style={{ fontSize: '2rem', marginBottom: '8px' }}>
                📚 {t('education.title')}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '1rem' }}>
                {t('education.subtitle')}
              </p>
              <div className="divider-y2k" style={{ marginTop: '16px' }}>✦ ─── ✦ ─── ✦</div>
            </div>

            {/* Article cards */}
            <div style={{ display: 'grid', gap: '14px' }}>
              {ARTICLES.map((article) => (
                <motion.article
                  key={article.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    border: `2px solid ${article.color}60`,
                    borderRadius: '4px',
                    background: 'var(--card-bg)',
                    overflow: 'hidden',
                    boxShadow: openKey === article.key ? `0 0 16px ${article.color}50` : 'none',
                    transition: 'box-shadow 0.3s',
                  }}
                >
                  {/* Header (clickable) */}
                  <button
                    onClick={() => setOpenKey(openKey === article.key ? null : article.key)}
                    aria-expanded={openKey === article.key}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '14px 16px',
                      background: `${article.color}18`,
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      borderBottom: openKey === article.key ? `1px solid ${article.color}40` : 'none',
                    }}
                  >
                    <span style={{ fontSize: '2rem', flexShrink: 0 }} aria-hidden="true">{article.icon}</span>
                    <div style={{ flex: 1 }}>
                      <h2 style={{
                        fontFamily: 'Fredoka One, cursive',
                        color: article.color,
                        fontSize: '1.1rem',
                        margin: 0,
                        textShadow: openKey === article.key ? `0 0 8px ${article.color}` : 'none',
                      }}>
                        {t(`education.articles.${article.key}`)}
                      </h2>
                    </div>
                    <span style={{ color: article.color, fontSize: '1.2rem', transition: 'transform 0.3s', transform: openKey === article.key ? 'rotate(90deg)' : 'rotate(0)' }} aria-hidden="true">▸</span>
                  </button>

                  {/* Content */}
                  <AnimatePresence>
                    {openKey === article.key && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '16px 20px' }}>
                          {/* Decorative floral element */}
                          <div style={{ float: 'right', marginLeft: '12px', marginBottom: '8px', fontSize: '2.5rem', opacity: 0.3 }} aria-hidden="true">
                            {article.icon}
                          </div>
                          <div style={{
                            fontFamily: 'Nunito, sans-serif',
                            fontSize: '0.88rem',
                            color: 'var(--text)',
                            lineHeight: 1.8,
                            whiteSpace: 'pre-line',
                          }}>
                            {article.content}
                          </div>
                          <div style={{ display: 'flex', gap: '6px', marginTop: '12px', flexWrap: 'wrap' }} aria-hidden="true">
                            {['🌸','★','🌺','✦'].map((d, i) => (
                              <span key={i} style={{ color: article.color, opacity: 0.5 }}>{d}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              ))}
            </div>

            {/* CTA */}
            <div style={{ textAlign: 'center', marginTop: '32px', padding: '24px', border: '2px solid var(--border)', borderRadius: '4px', background: 'var(--card-bg)', boxShadow: '0 0 16px var(--accent-glow)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🌸</div>
              <h3 style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '8px' }}>
                Ready to track your cycle?
              </h3>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.88rem', marginBottom: '16px' }}>
                Join Hanasaku and put this knowledge into practice 🌸
              </p>
              <Link to="/signup" className="btn-y2k" style={{ textDecoration: 'none', fontSize: '1rem' }}>
                🌸 Start Tracking Free
              </Link>
            </div>

            <div className="divider-y2k" style={{ marginTop: '24px' }}>♡ ♡ ♡</div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid rgba(255,105,180,0.2)', color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'Nunito, sans-serif' }}>
          <div aria-hidden="true" style={{ marginBottom: '6px' }}>🌸 ★ 🦋 ★ 🌸 ★ 🦋 ★ 🌸</div>
          Hanasaku 花咲く · Free menstrual health education
          <div style={{ marginTop: '8px' }}>
            <Link to="/login" className="link-y2k">Login</Link> · <Link to="/signup" className="link-y2k">Sign Up</Link> · <Link to="/feel-better" className="link-y2k">Wellness</Link>
          </div>
        </footer>
      </div>
    </>
  )
}
