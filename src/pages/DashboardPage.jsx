// src/pages/DashboardPage.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'
import { SkeletonCard } from '@/components/common/Skeleton'
import { getCurrentPhase, predictNextPeriod, getFertilityWindow, PHASE_INFO, PARTNER_TIPS } from '@/utils/cycleCalc'

// Mood emojis
const MOODS = ['😊','😌','😢','😤','😴','🥰','😰','😑','🤒','✨']

export default function DashboardPage() {
  const { t } = useTranslation()
  const { profile, user, fertilityEnabled } = useAuth()
  const today = format(new Date(), 'yyyy-MM-dd')

  // Today's log
  const { data: todayLog, refetch: refetchLog } = useQuery({
    queryKey: ['daily_log', today],
    queryFn: async () => {
      const { data } = await supabase.from('daily_logs').select('*').eq('user_id', user.id).eq('date', today).maybeSingle()
      return data
    },
    enabled: !!user,
  })

  // Today's medications
  const { data: medications } = useQuery({
    queryKey: ['medications_today'],
    queryFn: async () => {
      const { data } = await supabase.from('medications').select('*').eq('user_id', user.id).eq('is_active', true)
      return data || []
    },
    enabled: !!user,
  })

  // Recent cycles
  const { data: cycles } = useQuery({
    queryKey: ['cycles_recent'],
    queryFn: async () => {
      const { data } = await supabase.from('cycles').select('*').eq('user_id', user.id).order('start_date', { ascending: false }).limit(6)
      return data || []
    },
    enabled: !!user,
  })

  const markMedTaken = async (medId) => {
    await supabase.from('medication_logs').insert({ user_id: user.id, medication_id: medId, was_taken: true })
    toast.success('Medication logged ✅')
  }

  if (!profile) return (
    <AppLayout>
      <SkeletonCard /><SkeletonCard /><SkeletonCard />
    </AppLayout>
  )

  // Compute cycle data
  const phase = profile.last_period_start
    ? getCurrentPhase(profile.last_period_start, profile.avg_cycle_length, profile.avg_period_duration)
    : null
  const nextPeriod = profile.last_period_start
    ? predictNextPeriod(profile.last_period_start, profile.avg_cycle_length)
    : null
  const fertilityWindow = fertilityEnabled && profile.last_period_start
    ? getFertilityWindow(profile.last_period_start, profile.avg_cycle_length)
    : null
  const phaseInfo = phase ? PHASE_INFO[phase.phase] : null

  return (
    <AppLayout>
      <Helmet>
        <title>Dashboard — Hanasaku 🌸</title>
        <meta name="description" content="Your Hanasaku cycle dashboard 🌸" />
      </Helmet>

      {/* Welcome header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '16px' }}>
        <h2 className="glow-heading" style={{ fontSize: '1.4rem', margin: 0 }}>
          {t('dashboard.welcomeBack')}, {profile.name}! 🌸
        </h2>
        <div style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem' }}>
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </div>
      </motion.div>

      <div className="divider-y2k">✦ ─── ✦ ─── ✦</div>

      {/* Phase + cycle day hero */}
      {phaseInfo && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <SectionBox title={t('dashboard.currentPhase')} icon={phaseInfo.icon}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px' }}>
              {/* Phase card */}
              <div style={{
                border: `2px solid ${phaseInfo.color}`,
                borderRadius: '4px',
                padding: '16px',
                textAlign: 'center',
                background: `${phaseInfo.color}18`,
                boxShadow: `0 0 12px ${phaseInfo.color}40`,
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '4px' }}>{phaseInfo.icon}</div>
                <div style={{ fontFamily: 'Fredoka One, cursive', color: phaseInfo.color, fontSize: '0.95rem', textShadow: `0 0 6px ${phaseInfo.color}` }}>
                  {t(`phases.${phase.phase}`)}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'Nunito, sans-serif', marginTop: '4px' }}>
                  {t('dashboard.cycleDay')} {phase.dayInCycle}
                </div>
              </div>

              {/* Next period countdown */}
              <div style={{ border: '2px solid var(--border)', borderRadius: '4px', padding: '16px', textAlign: 'center', background: 'var(--input-bg)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '4px' }}>🌸</div>
                <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.5rem', textShadow: '0 0 8px var(--accent-glow)' }}>
                  {phase.daysRemaining}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'Nunito, sans-serif' }}>
                  {t('dashboard.daysUntilPeriod')}
                </div>
                {nextPeriod && (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '4px' }}>
                    {format(nextPeriod, 'MMM d')}
                  </div>
                )}
              </div>

              {/* Fertile window (if enabled) */}
              {fertilityWindow && (
                <div style={{ border: '2px solid #00ddaa', borderRadius: '4px', padding: '16px', textAlign: 'center', background: 'rgba(0,221,170,0.08)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '4px' }}>✿</div>
                  <div style={{ fontFamily: 'Fredoka One, cursive', color: '#00ddaa', fontSize: '0.85rem' }}>
                    {t('dashboard.fertileWindow')}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontFamily: 'Nunito, sans-serif', marginTop: '4px' }}>
                    {format(fertilityWindow.start, 'MMM d')} – {format(fertilityWindow.end, 'MMM d')}
                  </div>
                  <div style={{ color: '#ffd700', fontSize: '0.7rem' }}>
                    ★ Ovulation: {format(fertilityWindow.ovulation, 'MMM d')}
                  </div>
                </div>
              )}
            </div>

            {/* Phase description */}
            <div style={{
              marginTop: '12px',
              padding: '10px',
              background: `${phaseInfo.color}10`,
              border: `1px solid ${phaseInfo.color}40`,
              borderRadius: '4px',
              fontSize: '0.82rem',
              color: 'var(--text)',
              fontFamily: 'Nunito, sans-serif',
              lineHeight: 1.5,
            }}>
              {phaseInfo.description}
            </div>
          </SectionBox>
        </motion.div>
      )}

      {!phase && (
        <SectionBox title="🌸 Start Tracking" icon="🌱">
          <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Nunito, sans-serif' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🌸</div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Log your first period to get started!</p>
            <Link to="/log" className="btn-y2k" style={{ display: 'inline-block', textDecoration: 'none' }}>📝 Log Today</Link>
          </div>
        </SectionBox>
      )}

      <div className="divider-y2k">★ ─── ★ ─── ★</div>

      {/* Today's mood & quick log */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <SectionBox
          title={`📝 Today's Quick Log`}
          headerRight={todayLog ? '✅ Logged' : '○ Not logged'}
        >
          <div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginBottom: '10px' }}>
              {t('dashboard.mood')}
            </div>
            <div className="mood-grid" style={{ gridTemplateColumns: 'repeat(10, 1fr)' }}>
              {MOODS.map(m => (
                <div key={m} style={{ fontSize: '1.4rem', textAlign: 'center', padding: '4px', opacity: todayLog?.mood === m ? 1 : 0.5, transform: todayLog?.mood === m ? 'scale(1.2)' : 'scale(1)', transition: 'all 0.2s' }}>
                  {m}
                </div>
              ))}
            </div>
            {todayLog?.mood && (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginTop: '6px' }}>
                Today's mood: {todayLog.mood}
              </div>
            )}
            <Link to="/log" className="btn-y2k" style={{ display: 'inline-block', textDecoration: 'none', marginTop: '12px', fontSize: '0.85rem' }}>
              📝 {todayLog ? 'Edit Today\'s Log' : 'Log Today'}
            </Link>
          </div>
        </SectionBox>
      </motion.div>

      {/* Today's medications */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <SectionBox title={t('dashboard.todaysMedications')} icon="💊">
          {!medications?.length ? (
            <div style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', padding: '8px 0' }}>
              {t('dashboard.noMedications')} <Link to="/medications" className="link-y2k">+ Add one</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {medications.filter(m => m.frequency === 'daily' || m.frequency === 'cycle_phase').slice(0, 5).map(med => (
                <div key={med.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '8px 10px',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  background: 'var(--input-bg)',
                }}>
                  <div>
                    <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.88rem', color: 'var(--text)', fontWeight: 700 }}>
                      💊 {med.name}
                    </div>
                    {med.dosage && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{med.dosage}</div>}
                  </div>
                  <button onClick={() => markMedTaken(med.id)} className="btn-y2k" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                    ✅ {t('medications.taken')}
                  </button>
                </div>
              ))}
            </div>
          )}
        </SectionBox>
      </motion.div>

      {/* Decorative divider */}
      <div className="divider-y2k" style={{ margin: '8px 0' }}>♡ ♡ ♡</div>

      {/* Quick links grid */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <SectionBox title="🌸 Quick Actions" icon="✦">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
            {[
              { to: '/calendar', icon: '📅', label: 'Calendar' },
              { to: '/insights', icon: '📊', label: 'Insights' },
              { to: '/history', icon: '📖', label: 'History' },
              { to: '/medications', icon: '💊', label: 'Medications' },
              { to: '/learn', icon: '📚', label: 'Learn' },
              { to: '/feel-better', icon: '🌿', label: 'Wellness' },
            ].map(item => (
              <Link key={item.to} to={item.to} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                padding: '12px 8px',
                border: '2px solid rgba(255,105,180,0.3)',
                borderRadius: '4px',
                background: 'var(--input-bg)',
                textDecoration: 'none',
                transition: 'all 0.2s',
                color: 'var(--text-muted)',
                fontFamily: 'Nunito, sans-serif',
                fontSize: '0.78rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 8px var(--accent-glow)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,105,180,0.3)'; e.currentTarget.style.boxShadow = 'none' }}>
                <span style={{ fontSize: '1.6rem' }}>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </SectionBox>
      </motion.div>

      {/* Decorative footer */}
      <div style={{ textAlign: 'center', padding: '16px', opacity: 0.4, fontSize: '0.9rem' }} aria-hidden="true">
        🦋 ★ 🌸 ★ 🦋 ★ 🌸 ★ 🦋
      </div>
    </AppLayout>
  )
}
