// src/pages/MedicationsPage.jsx
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'

const FREQUENCIES = ['daily','specific_days','cycle_phase']
const PHASES = ['menstrual','follicular','ovulation','luteal']
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

const emptyMed = { name: '', dosage: '', frequency: 'daily', reminder_time: '', cycle_phase_trigger: '', specific_days: [], start_date: '', end_date: '', notes: '', is_active: true }

export default function MedicationsPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const qc = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyMed)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  const { data: meds = [] } = useQuery({
    queryKey: ['medications'],
    queryFn: async () => {
      const { data } = await supabase.from('medications').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      return data || []
    },
    enabled: !!user,
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Medication name is required'); return }
    setSaving(true)
    const payload = { ...form, user_id: user.id }

    const { error } = editId
      ? await supabase.from('medications').update(payload).eq('id', editId)
      : await supabase.from('medications').insert(payload)

    setSaving(false)
    if (error) { toast.error(t('common.error')); return }
    qc.invalidateQueries(['medications'])
    toast.success(t('common.success'))
    setShowForm(false)
    setForm(emptyMed)
    setEditId(null)

    // Request browser notification permission
    if ('Notification' in window && form.reminder_time) {
      Notification.requestPermission()
    }
  }

  const handleEdit = (med) => {
    setForm({ name: med.name, dosage: med.dosage || '', frequency: med.frequency, reminder_time: med.reminder_time || '', cycle_phase_trigger: med.cycle_phase_trigger || '', specific_days: med.specific_days || [], start_date: med.start_date || '', end_date: med.end_date || '', notes: med.notes || '', is_active: med.is_active })
    setEditId(med.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this medication?')) return
    await supabase.from('medications').delete().eq('id', id)
    qc.invalidateQueries(['medications'])
    toast.success('Deleted')
  }

  const handleToggle = async (med) => {
    await supabase.from('medications').update({ is_active: !med.is_active }).eq('id', med.id)
    qc.invalidateQueries(['medications'])
  }

  const toggleDay = (d) => {
    const val = DAYS.indexOf(d) + 1
    set('specific_days', form.specific_days.includes(val) ? form.specific_days.filter(x => x !== val) : [...form.specific_days, val])
  }

  return (
    <AppLayout>
      <Helmet>
        <title>Medications — Hanasaku 🌸</title>
        <meta name="description" content="Track your medications and supplements in Hanasaku 🌸" />
      </Helmet>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <h2 className="glow-heading" style={{ fontSize: '1.3rem', margin: 0 }}>💊 {t('medications.title')}</h2>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyMed) }} className="btn-y2k" style={{ fontSize: '0.85rem' }}>
          {showForm ? '✕ Cancel' : `+ ${t('medications.add')}`}
        </button>
      </div>

      {/* Add/Edit form */}
      <AnimatePresence>
        {showForm && (
          <motion.div key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <SectionBox title={editId ? '✏️ Edit Medication' : `+ ${t('medications.add')}`} icon="💊">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {/* Name */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle}>{t('medications.name')} *</label>
                  <input className="input-y2k" value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Vitamin D" />
                </div>
                {/* Dosage */}
                <div>
                  <label style={labelStyle}>{t('medications.dosage')}</label>
                  <input className="input-y2k" value={form.dosage} onChange={e => set('dosage', e.target.value)} placeholder="e.g. 1000mg" />
                </div>
                {/* Frequency */}
                <div>
                  <label style={labelStyle}>{t('medications.frequency')}</label>
                  <select className="input-y2k" value={form.frequency} onChange={e => set('frequency', e.target.value)}>
                    {FREQUENCIES.map(f => <option key={f} value={f}>{t(`medications.frequencies.${f}`)}</option>)}
                  </select>
                </div>

                {/* Phase trigger */}
                {form.frequency === 'cycle_phase' && (
                  <div>
                    <label style={labelStyle}>{t('medications.cyclePhase')}</label>
                    <select className="input-y2k" value={form.cycle_phase_trigger} onChange={e => set('cycle_phase_trigger', e.target.value)}>
                      <option value="">— Select Phase —</option>
                      {PHASES.map(p => <option key={p} value={p}>{t(`medications.phases.${p}`)}</option>)}
                    </select>
                  </div>
                )}

                {/* Specific days */}
                {form.frequency === 'specific_days' && (
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}>Days of Week</label>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {DAYS.map((d, i) => (
                        <button key={d} type="button"
                          className={`symptom-chip ${form.specific_days.includes(i + 1) ? 'active' : ''}`}
                          onClick={() => toggleDay(d)}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reminder time */}
                <div>
                  <label style={labelStyle}>{t('medications.reminderTime')}</label>
                  <input type="time" className="input-y2k" value={form.reminder_time} onChange={e => set('reminder_time', e.target.value)} />
                </div>

                {/* Start / End dates */}
                <div>
                  <label style={labelStyle}>{t('medications.startDate')}</label>
                  <input type="date" className="input-y2k" value={form.start_date} onChange={e => set('start_date', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>{t('medications.endDate')}</label>
                  <input type="date" className="input-y2k" value={form.end_date} onChange={e => set('end_date', e.target.value)} />
                </div>

                {/* Notes */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle}>{t('medications.notes')}</label>
                  <textarea className="input-y2k" value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} placeholder="Any notes..." style={{ resize: 'vertical' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <button onClick={handleSave} disabled={saving} className="btn-y2k">
                  {saving ? '✨ saving...' : `🌸 ${t('common.save')}`}
                </button>
                <button onClick={() => { setShowForm(false); setEditId(null); setForm(emptyMed) }}
                  className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)' }}>
                  {t('common.cancel')}
                </button>
              </div>
            </SectionBox>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Medication list */}
      <SectionBox title="💊 Your Medications" icon="🌸" headerRight={`${meds.length} total`}>
        {meds.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>💊</div>
            <p>No medications yet. Add one above! 🌸</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {meds.map(med => (
              <motion.div key={med.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{
                  border: `2px solid ${med.is_active ? 'var(--border)' : 'rgba(255,105,180,0.2)'}`,
                  borderRadius: '4px', padding: '12px',
                  background: 'var(--input-bg)',
                  opacity: med.is_active ? 1 : 0.6,
                  boxShadow: med.is_active ? '0 0 6px var(--accent-glow)' : 'none',
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1rem' }}>
                      💊 {med.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {med.dosage && <span>📦 {med.dosage}</span>}
                      <span>🔄 {t(`medications.frequencies.${med.frequency}`)}</span>
                      {med.reminder_time && <span>⏰ {med.reminder_time}</span>}
                      {med.cycle_phase_trigger && <span>🌸 {t(`medications.phases.${med.cycle_phase_trigger}`)}</span>}
                    </div>
                    {med.notes && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', fontStyle: 'italic' }}>{med.notes}</div>}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                    <button onClick={() => handleToggle(med)} className="btn-y2k" style={{ fontSize: '0.7rem', padding: '4px 8px' }}>
                      {med.is_active ? '⏸ Pause' : '▶ Resume'}
                    </button>
                    <button onClick={() => handleEdit(med)} className="btn-y2k" style={{ fontSize: '0.7rem', padding: '4px 8px' }}>✏️</button>
                    <button onClick={() => handleDelete(med.id)} className="btn-y2k" style={{ fontSize: '0.7rem', padding: '4px 8px', background: 'linear-gradient(#ff4466,#cc0033)' }}>🗑</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </SectionBox>

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}

const labelStyle = {
  display: 'block',
  marginBottom: '4px',
  fontSize: '0.8rem',
  color: 'var(--text-muted)',
  fontFamily: 'Nunito, sans-serif',
}
