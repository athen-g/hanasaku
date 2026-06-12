// src/pages/PartnerDashPage.jsx
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import SectionBox from '@/components/common/SectionBox'
import { getCurrentPhase, PHASE_INFO, PARTNER_TIPS, predictNextPeriod } from '@/utils/cycleCalc'
import { format, differenceInDays } from 'date-fns'

export default function PartnerDashPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { primaryUserId } = useParams()
  const [access, setAccess] = useState(null)
  const [primaryProfile, setPrimaryProfile] = useState(null)
  const [recentLog, setRecentLog] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || !primaryUserId) return
    const load = async () => {
      // Verify access
      const { data: accessData } = await supabase
        .from('partner_access')
        .select('*')
        .eq('partner_user_id', user.id)
        .eq('primary_user_id', primaryUserId)
        .eq('is_active', true)
        .eq('status', 'accepted')
        .maybeSingle()

      if (!accessData) { setLoading(false); return }
      setAccess(accessData)

      // Update last_accessed_at
      await supabase.from('partner_access').update({ last_accessed_at: new Date().toISOString() }).eq('id', accessData.id)

      // Fetch primary profile
      const { data: profData } = await supabase.from('profiles').select('*').eq('user_id', primaryUserId).maybeSingle()
      setPrimaryProfile(profData)

      // Fetch recent log (full_insights only)
      if (accessData.permission_level === 'full_insights') {
        const { data: logData } = await supabase.from('daily_logs').select('*').eq('user_id', primaryUserId).order('date', { ascending: false }).limit(1).maybeSingle()
        setRecentLog(logData)
      }

      setLoading(false)
    }
    load()
  }, [user, primaryUserId])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', color: 'var(--accent)', fontFamily: '"Press Start 2P", monospace', fontSize: '0.6rem' }}>
      🌸 Loading...
    </div>
  )

  if (!access) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: '16px' }}>
      <div style={{ color: 'var(--accent)', fontSize: '2rem' }}>🥀</div>
      <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>Access not found or revoked.</p>
      <Link to="/partner" className="btn-y2k">← Back</Link>
    </div>
  )

  const phase = primaryProfile?.last_period_start
    ? getCurrentPhase(primaryProfile.last_period_start, primaryProfile.avg_cycle_length, primaryProfile.avg_period_duration)
    : null
  const phaseInfo = phase ? PHASE_INFO[phase.phase] : null
  const tip = phase ? PARTNER_TIPS[phase.phase] : null
  const nextPeriod = primaryProfile?.last_period_start
    ? predictNextPeriod(primaryProfile.last_period_start, primaryProfile.avg_cycle_length)
    : null
  const isFullInsights = access.permission_level === 'full_insights'

  return (
    <>
      <Helmet>
        <title>Partner Dashboard — Hanasaku 🌸</title>
      </Helmet>

      <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        <header style={{ background: 'rgba(0,0,0,0.85)', borderBottom: '2px solid var(--border)', boxShadow: '0 0 16px var(--accent-glow)', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '0.65rem', color: 'var(--accent)', textShadow: '0 0 8px var(--accent)' }}>🌸 HANASAKU</span>
          <Link to="/partner" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem' }}>← {t('partner.title')}</Link>
        </header>

        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px 16px', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Partner's name header */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>💑</div>
              <h1 className="glow-heading" style={{ fontSize: '1.3rem' }}>
                {primaryProfile?.name || 'Partner'}'s Cycle
              </h1>
              <div style={{ fontSize: '0.75rem', color: isFullInsights ? '#00ddaa' : 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
                {isFullInsights ? '🔓 Full Insights Access' : '👁 View Only Access'}
              </div>
            </div>

            {/* Current phase */}
            {phaseInfo ? (
              <SectionBox title={t('partner.dashboard.currentPhase')} icon={phaseInfo.icon}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '70px', height: '70px',
                    border: `3px solid ${phaseInfo.color}`,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2rem',
                    boxShadow: `0 0 16px ${phaseInfo.color}60`,
                    background: `${phaseInfo.color}15`,
                    flexShrink: 0,
                  }}>
                    {phaseInfo.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Fredoka One, cursive', color: phaseInfo.color, fontSize: '1.2rem', textShadow: `0 0 8px ${phaseInfo.color}` }}>
                      {t(`phases.${phase.phase}`)}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif' }}>
                      Day {phase.dayInCycle} of cycle
                    </div>
                    {nextPeriod && (
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '4px' }}>
                        🌸 Next period: {format(nextPeriod, 'MMM d')} ({phase.daysRemaining} days)
                      </div>
                    )}
                  </div>
                </div>
              </SectionBox>
            ) : (
              <SectionBox title="Status" icon="🌸">
                <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem' }}>
                  No cycle data available yet.
                </p>
              </SectionBox>
            )}

            {/* How to support tip */}
            {tip && (
              <SectionBox title={t('partner.dashboard.supportTip')} icon="💜">
                <div style={{
                  padding: '12px',
                  background: 'rgba(153,102,255,0.1)',
                  border: '1px solid rgba(153,102,255,0.4)',
                  borderRadius: '4px',
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '0.88rem',
                  color: 'var(--text)',
                  lineHeight: 1.6,
                }}>
                  💜 {tip}
                </div>
              </SectionBox>
            )}

            {/* Full insights: mood + symptoms */}
            {isFullInsights && recentLog && (
              <SectionBox title="Recent Snapshot" icon="📋">
                <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {recentLog.mood && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{t('partner.dashboard.currentMood')}:</span>
                      <span style={{ fontSize: '1.4rem' }}>{recentLog.mood}</span>
                    </div>
                  )}
                  {recentLog.symptoms?.length > 0 && (
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>{t('partner.dashboard.recentSymptoms')}: </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                        {recentLog.symptoms.map(s => (
                          <span key={s} className="symptom-chip active" style={{ pointerEvents: 'none' }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </SectionBox>
            )}

            <div className="divider-y2k">♡ ♡ ♡</div>
            <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
              🌸 Powered by Hanasaku · Partner view
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
