// src/pages/DailyLogPage.jsx
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'

const MOODS = ['😊','😌','😢','😤','😴','🥰','😰','😑','🤒','✨','🤩','😭','😡','🥱','🫶']
const FLOW_OPTIONS = ['none','spotting','light','medium','heavy']
const SYMPTOMS = ['cramps','bloating','headache','fatigue','backPain','breastTenderness','moodSwings','acne','insomnia','nausea','hotFlashes','spotting']
const MUCUS_TYPES = ['dry','sticky','creamy','watery','egg_white']

export default function DailyLogPage() {
  const { t } = useTranslation()
  const { user, fertilityEnabled } = useAuth()
  const qc = useQueryClient()
  const [logDate, setLogDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    flow_intensity: 'none',
    mood: '',
    symptoms: [],
    notes: '',
    cervical_mucus: '',
    bbt: '',
  })

  // Fetch existing log for selected date
  const { data: existingLog, isLoading } = useQuery({
    queryKey: ['daily_log', logDate],
    queryFn: async () => {
      const { data } = await supabase.from('daily_logs').select('*').eq('user_id', user.id).eq('date', logDate).maybeSingle()
      return data
    },
    enabled: !!user,
  })

  // Populate form when existing log loads
  useEffect(() => {
    if (existingLog) {
      setForm({
        flow_intensity: existingLog.flow_intensity || 'none',
        mood: existingLog.mood || '',
        symptoms: existingLog.symptoms || [],
        notes: existingLog.notes || '',
        cervical_mucus: existingLog.cervical_mucus || '',
        bbt: existingLog.bbt || '',
      })
    } else {
      setForm({ flow_intensity: 'none', mood: '', symptoms: [], notes: '', cervical_mucus: '', bbt: '' })
    }
  }, [existingLog, logDate])

  const toggleSymptom = (s) =>
    setForm(f => ({ ...f, symptoms: f.symptoms.includes(s) ? f.symptoms.filter(x => x !== s) : [...f.symptoms, s] }))

  const handleSave = async () => {
    setSaving(true)
    const payload = {
      user_id: user.id,
      date: logDate,
      flow_intensity: form.flow_intensity !== 'none' ? form.flow_intensity : null,
      mood: form.mood || null,
      symptoms: form.symptoms,
      notes: form.notes || null,
      cervical_mucus: fertilityEnabled && form.cervical_mucus ? form.cervical_mucus : null,
      bbt: fertilityEnabled && form.bbt ? parseFloat(form.bbt) : null,
    }

    const { error } = existingLog
      ? await supabase.from('daily_logs').update(payload).eq('id', existingLog.id)
      : await supabase.from('daily_logs').insert(payload)

    setSaving(false)

    if (error) {
      toast.error(t('common.error'))
    } else {
      // Also create/update cycle if flow detected
      if (form.flow_intensity && form.flow_intensity !== 'none') {
        await supabase.from('cycles').upsert({
          user_id: user.id,
          start_date: logDate,
          flow_intensity: form.flow_intensity,
        }, { onConflict: 'user_id,start_date', ignoreDuplicates: true })
      }
      qc.invalidateQueries(['daily_log', logDate])
      qc.invalidateQueries(['cycles_all'])
      toast.success(t('log.saved'))
    }
  }

  return (
    <AppLayout>
      <Helmet>
        <title>Daily Log — Hanasaku 🌸</title>
        <meta name="description" content="Log your daily cycle data in Hanasaku 🌸" />
      </Helmet>

      <h2 className="glow-heading" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📝 {t('log.title')}</h2>

      {/* Date selector */}
      <SectionBox title="📅 Select Date" icon="🌸">
        <input
          type="date"
          value={logDate}
          onChange={e => setLogDate(e.target.value)}
          max={format(new Date(), 'yyyy-MM-dd')}
          className="input-y2k"
          style={{ maxWidth: '200px' }}
          aria-label="Log date"
        />
        {existingLog && (
          <span style={{ marginLeft: '12px', color: '#00cc44', fontSize: '0.82rem', fontFamily: 'Nunito, sans-serif' }}>
            ✅ Log exists for this date
          </span>
        )}
      </SectionBox>

      {/* Flow intensity */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <SectionBox title={t('log.flow')} icon="🩸">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {FLOW_OPTIONS.map(f => (
              <button key={f} type="button"
                onClick={() => setForm(fm => ({ ...fm, flow_intensity: f }))}
                style={{
                  padding: '8px 16px', borderRadius: '999px',
                  border: `2px solid ${form.flow_intensity === f ? '#ff4466' : 'rgba(255,68,102,0.3)'}`,
                  background: form.flow_intensity === f ? 'rgba(255,68,102,0.2)' : 'transparent',
                  color: form.flow_intensity === f ? '#ff4466' : 'var(--text-muted)',
                  cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem',
                  boxShadow: form.flow_intensity === f ? '0 0 8px rgba(255,68,102,0.4)' : 'none',
                  transition: 'all 0.2s',
                }}>
                {f === 'none' ? '○ No flow' : f === 'spotting' ? '· Spotting' : f === 'light' ? '♥ Light' : f === 'medium' ? '♥♥ Medium' : '♥♥♥ Heavy'}
              </button>
            ))}
          </div>
        </SectionBox>
      </motion.div>

      {/* Mood */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <SectionBox title={t('log.mood')} icon="😊">
          <div className="mood-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {MOODS.map(m => (
              <button key={m} type="button"
                className={`mood-btn ${form.mood === m ? 'selected' : ''}`}
                onClick={() => setForm(f => ({ ...f, mood: f.mood === m ? '' : m }))}
                aria-label={`Mood: ${m}`} aria-pressed={form.mood === m}>
                {m}
              </button>
            ))}
          </div>
        </SectionBox>
      </motion.div>

      {/* Symptoms */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <SectionBox title={t('log.symptoms')} icon="🩺">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SYMPTOMS.map(s => (
              <button key={s} type="button"
                className={`symptom-chip ${form.symptoms.includes(s) ? 'active' : ''}`}
                onClick={() => toggleSymptom(s)}
                aria-pressed={form.symptoms.includes(s)}>
                {t(`log.symptoms.${s}`)}
              </button>
            ))}
          </div>
        </SectionBox>
      </motion.div>

      {/* Fertility data (BBT + CM) — only if enabled */}
      {fertilityEnabled && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <SectionBox title="🌿 Fertility Data" icon="✿">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
                  {t('log.bbt')} ({t('common.optional')})
                </label>
                <input
                  type="number" step="0.01" min="35" max="40"
                  value={form.bbt}
                  onChange={e => setForm(f => ({ ...f, bbt: e.target.value }))}
                  className="input-y2k"
                  placeholder="36.5"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
                  {t('log.cervicalMucus')} ({t('common.optional')})
                </label>
                <select
                  value={form.cervical_mucus}
                  onChange={e => setForm(f => ({ ...f, cervical_mucus: e.target.value }))}
                  className="input-y2k"
                >
                  <option value="">— Select —</option>
                  {MUCUS_TYPES.map(m => (
                    <option key={m} value={m}>{t(`log.mucusTypes.${m}`)}</option>
                  ))}
                </select>
              </div>
            </div>
          </SectionBox>
        </motion.div>
      )}

      {/* Notes */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <SectionBox title={t('log.notes')} icon="📝">
          <textarea
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            className="input-y2k"
            placeholder="How are you feeling today? 🌸"
            rows={4}
            style={{ resize: 'vertical' }}
            aria-label="Daily notes"
          />
        </SectionBox>
      </motion.div>

      {/* Save button */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-y2k"
          style={{ fontSize: '1.1rem', padding: '12px 40px' }}
        >
          {saving ? '✨ saving...' : `🌸 ${t('log.save')}`}
        </button>
      </div>

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}
