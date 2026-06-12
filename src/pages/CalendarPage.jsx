// src/pages/CalendarPage.jsx
import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { useQuery } from '@tanstack/react-query'
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  startOfWeek, endOfWeek, isSameMonth, isSameDay, isToday, addMonths, subMonths, parseISO,
} from 'date-fns'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/utils/supabase'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'
import { buildCalendarMarkers } from '@/utils/cycleCalc'

const WEEKDAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

// Marker styles
const MARKER_STYLES = {
  period:           { symbol: '♥', color: '#ff4466', label: 'Period' },
  predicted_period: { symbol: '♥', color: '#ff446688', label: 'Predicted Period' },
  fertile:          { symbol: '✿', color: '#00ddaa', label: 'Fertile Window' },
  ovulation:        { symbol: '★', color: '#ffd700', label: 'Ovulation' },
  pms:              { symbol: '◆', color: '#9966ff', label: 'PMS Window' },
}

export default function CalendarPage() {
  const { t } = useTranslation()
  const { profile, user, fertilityEnabled } = useAuth()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)

  const { data: cycles } = useQuery({
    queryKey: ['cycles_all'],
    queryFn: async () => {
      const { data } = await supabase.from('cycles').select('*').eq('user_id', user.id).order('start_date', { ascending: false })
      return data || []
    },
    enabled: !!user,
  })

  const { data: logs } = useQuery({
    queryKey: ['logs_month', format(currentMonth, 'yyyy-MM')],
    queryFn: async () => {
      const start = format(startOfMonth(currentMonth), 'yyyy-MM-dd')
      const end   = format(endOfMonth(currentMonth), 'yyyy-MM-dd')
      const { data } = await supabase.from('daily_logs').select('*').eq('user_id', user.id).gte('date', start).lte('date', end)
      return data || []
    },
    enabled: !!user,
  })

  const markers = useMemo(() =>
    buildCalendarMarkers(cycles, profile?.last_period_start, profile?.avg_cycle_length, profile?.avg_period_duration, fertilityEnabled),
    [cycles, profile, fertilityEnabled]
  )

  const logsMap = useMemo(() => {
    const m = {}
    logs?.forEach(l => { m[l.date] = l })
    return m
  }, [logs])

  // Build calendar grid
  const monthStart = startOfMonth(currentMonth)
  const monthEnd   = endOfMonth(currentMonth)
  const gridStart  = startOfWeek(monthStart)
  const gridEnd    = endOfWeek(monthEnd)
  const days       = eachDayOfInterval({ start: gridStart, end: gridEnd })

  const selectedLog     = selectedDate ? logsMap[selectedDate] : null
  const selectedMarker  = selectedDate ? markers.get(selectedDate) : null

  return (
    <AppLayout>
      <Helmet>
        <title>Calendar — Hanasaku 🌸</title>
        <meta name="description" content="View your cycle calendar in Hanasaku 🌸" />
      </Helmet>

      {/* Calendar nav */}
      <SectionBox title={t('calendar.title')} icon="📅">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <button onClick={() => setCurrentMonth(m => subMonths(m, 1))} className="btn-y2k" style={{ padding: '6px 14px' }}>← Prev</button>
          <h2 style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1.2rem', margin: 0, textShadow: '0 0 8px var(--accent-glow)' }}>
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <button onClick={() => setCurrentMonth(m => addMonths(m, 1))} className="btn-y2k" style={{ padding: '6px 14px' }}>Next →</button>
        </div>

        {/* Weekday headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '2px' }}>
          {WEEKDAYS.map(d => (
            <div key={d} style={{
              textAlign: 'center', padding: '6px 2px',
              fontFamily: 'Fredoka One, cursive', fontSize: '0.75rem',
              color: 'var(--accent)', background: 'var(--input-bg)',
              border: '1px solid var(--border)',
            }}>{d}</div>
          ))}
        </div>

        {/* Day grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
          {days.map(day => {
            const key     = format(day, 'yyyy-MM-dd')
            const marker  = markers.get(key)
            const log     = logsMap[key]
            const isThisMonth = isSameMonth(day, currentMonth)
            const todayDay    = isToday(day)
            const isSelected  = selectedDate === key

            return (
              <button
                key={key}
                onClick={() => setSelectedDate(selectedDate === key ? null : key)}
                aria-label={`${format(day, 'MMMM d')}: ${marker?.type || 'no marker'}`}
                style={{
                  border: isSelected
                    ? '2px solid var(--accent)'
                    : todayDay
                    ? '2px solid var(--accent)'
                    : '1px solid rgba(255,105,180,0.2)',
                  borderRadius: '2px',
                  background: isSelected ? 'rgba(255,105,180,0.2)'
                    : todayDay ? 'rgba(255,105,180,0.1)' : 'var(--card-bg)',
                  minHeight: '56px',
                  padding: '4px',
                  cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
                  opacity: isThisMonth ? 1 : 0.3,
                  boxShadow: todayDay ? '0 0 10px var(--accent-glow), inset 0 0 6px rgba(255,105,180,0.2)' : 'none',
                  transition: 'all 0.15s',
                }}
              >
                {/* Date number */}
                <span style={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: todayDay ? 900 : 400,
                  color: todayDay ? 'var(--accent)' : 'var(--text)',
                  textShadow: todayDay ? '0 0 6px var(--accent)' : 'none',
                  lineHeight: 1,
                }}>
                  {todayDay ? '★' : ''}{format(day, 'd')}
                </span>

                {/* Phase marker */}
                {marker && (
                  <span style={{
                    fontSize: '0.8rem',
                    color: MARKER_STYLES[marker.type]?.color || 'var(--accent)',
                    textShadow: `0 0 4px ${MARKER_STYLES[marker.type]?.color || 'var(--accent)'}`,
                    lineHeight: 1,
                  }} aria-hidden="true">
                    {marker.marker}
                  </span>
                )}

                {/* Log dot */}
                {log && (
                  <span style={{ fontSize: '0.55rem', color: '#aaaaff' }} aria-hidden="true">●</span>
                )}
              </button>
            )
          })}
        </div>
      </SectionBox>

      {/* Legend */}
      <SectionBox title="📖 Legend" icon="★">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {Object.entries(MARKER_STYLES).map(([key, { symbol, color, label }]) => {
            if (!fertilityEnabled && (key === 'fertile' || key === 'ovulation')) return null
            return (
              <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif' }}>
                <span style={{ color, textShadow: `0 0 4px ${color}`, fontSize: '1rem' }}>{symbol}</span>
                <span style={{ color: 'var(--text-muted)' }}>{label}</span>
              </div>
            )
          })}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif' }}>
            <span style={{ color: 'var(--accent)', fontSize: '1rem' }}>★</span>
            <span style={{ color: 'var(--text-muted)' }}>Today</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif' }}>
            <span style={{ color: '#aaaaff', fontSize: '0.6rem' }}>●</span>
            <span style={{ color: 'var(--text-muted)' }}>Logged</span>
          </div>
        </div>
      </SectionBox>

      {/* Selected date details */}
      {selectedDate && (
        <SectionBox title={`📅 ${format(parseISO(selectedDate), 'MMMM d, yyyy')}`} icon="🌸">
          {selectedMarker && (
            <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.5rem', color: MARKER_STYLES[selectedMarker.type]?.color }}>{selectedMarker.marker}</span>
              <span style={{ fontFamily: 'Fredoka One, cursive', color: MARKER_STYLES[selectedMarker.type]?.color }}>
                {MARKER_STYLES[selectedMarker.type]?.label}
              </span>
            </div>
          )}
          {selectedLog ? (
            <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {selectedLog.mood && <div><span style={{ color: 'var(--text-muted)' }}>Mood: </span>{selectedLog.mood}</div>}
              {selectedLog.flow_intensity && <div><span style={{ color: 'var(--text-muted)' }}>Flow: </span>{selectedLog.flow_intensity}</div>}
              {selectedLog.symptoms?.length > 0 && (
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Symptoms: </span>
                  {selectedLog.symptoms.join(', ')}
                </div>
              )}
              {selectedLog.notes && <div><span style={{ color: 'var(--text-muted)' }}>Notes: </span>{selectedLog.notes}</div>}
              {fertilityEnabled && selectedLog.bbt && <div><span style={{ color: 'var(--text-muted)' }}>BBT: </span>{selectedLog.bbt}°C</div>}
              {fertilityEnabled && selectedLog.cervical_mucus && <div><span style={{ color: 'var(--text-muted)' }}>CM: </span>{selectedLog.cervical_mucus}</div>}
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem' }}>
              No log for this day.
            </div>
          )}
        </SectionBox>
      )}

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}
