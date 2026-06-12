// src/pages/InsightsPage.jsx
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { useQuery } from '@tanstack/react-query'
import { format, differenceInDays, parseISO } from 'date-fns'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend,
} from 'recharts'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'

const CHART_COLORS = ['#FF69B4','#BF5FFF','#39FF14','#00ddaa','#ffd700','#ff4466']

export default function InsightsPage() {
  const { t } = useTranslation()
  const { user, profile, fertilityEnabled } = useAuth()

  const { data: cycles = [] } = useQuery({
    queryKey: ['cycles_all'],
    queryFn: async () => {
      const { data } = await supabase.from('cycles').select('*').eq('user_id', user.id).order('start_date', { ascending: true })
      return data || []
    },
    enabled: !!user,
  })

  const { data: logs = [] } = useQuery({
    queryKey: ['logs_all'],
    queryFn: async () => {
      const { data } = await supabase.from('daily_logs').select('*').eq('user_id', user.id).order('date', { ascending: false }).limit(90)
      return data || []
    },
    enabled: !!user,
  })

  // Cycle length trend data
  const cycleLengthData = useMemo(() => {
    if (cycles.length < 2) return []
    return cycles.slice(0, -1).map((c, i) => {
      const next = cycles[i + 1]
      if (!next) return null
      const length = differenceInDays(parseISO(next.start_date), parseISO(c.start_date))
      if (length < 10 || length > 60) return null
      return { name: format(parseISO(c.start_date), 'MMM yy'), length }
    }).filter(Boolean).slice(-8)
  }, [cycles])

  // Symptom frequency
  const symptomCounts = useMemo(() => {
    const counts = {}
    logs.forEach(l => l.symptoms?.forEach(s => { counts[s] = (counts[s] || 0) + 1 }))
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, count]) => ({ name, count }))
  }, [logs])

  // Mood distribution
  const moodCounts = useMemo(() => {
    const counts = {}
    logs.forEach(l => { if (l.mood) counts[l.mood] = (counts[l.mood] || 0) + 1 })
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([mood, count]) => ({ mood, count }))
  }, [logs])

  const avgCycleLength = useMemo(() => {
    if (cycleLengthData.length === 0) return profile?.avg_cycle_length || 28
    return Math.round(cycleLengthData.reduce((a, b) => a + b.length, 0) / cycleLengthData.length)
  }, [cycleLengthData, profile])

  const avgPeriodDuration = useMemo(() => {
    const withDuration = cycles.filter(c => c.period_duration)
    if (!withDuration.length) return profile?.avg_period_duration || 5
    return Math.round(withDuration.reduce((a, c) => a + c.period_duration, 0) / withDuration.length)
  }, [cycles, profile])

  // Custom tooltip style
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', padding: '8px 12px', borderRadius: '4px', fontFamily: 'Nunito, sans-serif', fontSize: '0.8rem', color: 'var(--text)', boxShadow: '0 0 8px var(--accent-glow)' }}>
          <div style={{ color: 'var(--accent)' }}>{label}</div>
          {payload.map(p => <div key={p.name}>{p.name}: <strong>{p.value}</strong></div>)}
        </div>
      )
    }
    return null
  }

  const insufficient = cycles.length < 3

  return (
    <AppLayout>
      <Helmet>
        <title>Insights — Hanasaku 🌸</title>
        <meta name="description" content="View your cycle insights and patterns in Hanasaku 🌸" />
      </Helmet>

      <h2 className="glow-heading" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📊 {t('insights.title')}</h2>

      {insufficient ? (
        <SectionBox title="🌱 Need More Data" icon="🌸">
          <div style={{ textAlign: 'center', padding: '24px', fontFamily: 'Nunito, sans-serif', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🌱</div>
            <p>{t('insights.notEnoughData')}</p>
            <p style={{ fontSize: '0.8rem', marginTop: '8px' }}>You have {cycles.length} cycle{cycles.length !== 1 ? 's' : ''} logged. Need at least 3.</p>
          </div>
        </SectionBox>
      ) : (
        <>
          {/* Stats summary */}
          <SectionBox title="🌸 Your Cycle at a Glance" icon="★">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
              {[
                { label: t('insights.avgCycleLength'), value: `${avgCycleLength} ${t('common.days')}`, icon: '📅', color: '#FF69B4' },
                { label: t('insights.avgPeriodDuration'), value: `${avgPeriodDuration} ${t('common.days')}`, icon: '🩸', color: '#ff4466' },
                { label: 'Cycles Tracked', value: cycles.length, icon: '📊', color: '#BF5FFF' },
                { label: 'Days Logged', value: logs.length, icon: '📝', color: '#00ddaa' },
              ].map(s => (
                <div key={s.label} style={{
                  border: `2px solid ${s.color}40`,
                  borderRadius: '4px',
                  padding: '14px',
                  textAlign: 'center',
                  background: `${s.color}10`,
                }}>
                  <div style={{ fontSize: '1.8rem' }}>{s.icon}</div>
                  <div style={{ fontFamily: 'Fredoka One, cursive', color: s.color, fontSize: '1.3rem', textShadow: `0 0 6px ${s.color}80` }}>{s.value}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginTop: '2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </SectionBox>

          <div className="divider-y2k">✦ ─── ✦ ─── ✦</div>

          {/* Cycle length trend */}
          {cycleLengthData.length > 1 && (
            <SectionBox title={t('insights.cycleLengthTrend')} icon="📈">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={cycleLengthData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,105,180,0.15)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#FF69B4', fontSize: 11, fontFamily: 'Nunito' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#FF69B4', fontSize: 11 }} axisLine={false} tickLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="length" stroke="#FF69B4" strokeWidth={2} dot={{ fill: '#FF69B4', r: 4, strokeWidth: 0 }} name="Days" />
                </LineChart>
              </ResponsiveContainer>
            </SectionBox>
          )}

          {/* Symptom frequency */}
          {symptomCounts.length > 0 && (
            <SectionBox title={t('insights.commonSymptoms')} icon="🩺">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={symptomCounts} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,105,180,0.15)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#FF69B4', fontSize: 10, fontFamily: 'Nunito' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#FF69B4', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" name="Times" radius={[4, 4, 0, 0]}>
                    {symptomCounts.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </SectionBox>
          )}

          {/* Mood distribution */}
          {moodCounts.length > 0 && (
            <SectionBox title={t('insights.moodPatterns')} icon="😊">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {moodCounts.map(({ mood, count }) => (
                  <div key={mood} style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '6px 12px',
                    border: '1px solid var(--border)',
                    borderRadius: '999px',
                    background: 'var(--input-bg)',
                    fontFamily: 'Nunito, sans-serif', fontSize: '0.82rem',
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>{mood}</span>
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{count}×</span>
                  </div>
                ))}
              </div>
            </SectionBox>
          )}
        </>
      )}

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}
