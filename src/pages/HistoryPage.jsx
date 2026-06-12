// src/pages/HistoryPage.jsx
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { format, subMonths, addDays, parseISO } from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'

// Quick Entry Wizard
function HistoryWizard({ profile, onDone }) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [range, setRange] = useState(null)
  const [entries, setEntries] = useState([])
  const [saving, setSaving] = useState(false)

  const buildSlots = (months) => {
    const slots = []
    const avgLen = profile?.avg_cycle_length || 28
    const now = new Date()
    let current = subMonths(now, months)
    while (current <= now) {
      slots.push({ start_date: format(current, 'yyyy-MM-dd'), end_date: format(addDays(current, profile?.avg_period_duration || 5), 'yyyy-MM-dd'), confirmed: false })
      current = addDays(current, avgLen)
    }
    return slots
  }

  const selectRange = (months) => {
    setRange(months)
    setEntries(buildSlots(months))
    setStep(2)
  }

  const updateEntry = (i, key, val) =>
    setEntries(e => e.map((en, idx) => idx === i ? { ...en, [key]: val } : en))

  const handleSave = async () => {
    setSaving(true)
    const toInsert = entries.filter(e => e.start_date).map(e => ({
      user_id: user.id,
      start_date: e.start_date,
      end_date: e.end_date || null,
      data_source: 'manual',
    }))
    const { error } = await supabase.from('cycles').upsert(toInsert, { onConflict: 'user_id,start_date', ignoreDuplicates: true })
    setSaving(false)
    if (error) { toast.error(t('common.error')); return }
    toast.success(t('history.wizard.saved'))
    onDone()
  }

  return (
    <div className="section-box shimmer-card">
      <div className="section-header"><span>🌸</span><span>{t('history.wizard.title')}</span></div>
      <div style={{ padding: '20px' }}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="w1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginBottom: '16px' }}>
                {t('history.wizard.howFarBack')}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {[
                  { label: t('history.wizard.last3'),  months: 3 },
                  { label: t('history.wizard.last6'),  months: 6 },
                  { label: t('history.wizard.last12'), months: 12 },
                  { label: t('history.wizard.last24'), months: 24 },
                ].map(opt => (
                  <button key={opt.months} onClick={() => selectRange(opt.months)} className="btn-y2k" style={{ padding: '14px' }}>
                    📅 {opt.label}
                  </button>
                ))}
              </div>
              <button onClick={onDone} style={{ display: 'block', margin: '12px auto 0', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem' }}>
                {t('common.skip')} →
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="w2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', marginBottom: '12px', fontSize: '0.85rem' }}>
                {t('history.wizard.tapStartDate')}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto', paddingRight: '4px' }}>
                {entries.map((entry, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '8px', border: '1px solid rgba(255,105,180,0.3)', borderRadius: '4px', background: 'var(--input-bg)' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', whiteSpace: 'nowrap', fontFamily: 'Nunito, sans-serif' }}>#{i + 1}</span>
                    <input type="date" value={entry.start_date} onChange={e => updateEntry(i, 'start_date', e.target.value)}
                      className="input-y2k" style={{ flex: 1 }} aria-label={`Cycle ${i+1} start date`} />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>→</span>
                    <input type="date" value={entry.end_date} onChange={e => updateEntry(i, 'end_date', e.target.value)}
                      className="input-y2k" style={{ flex: 1 }} aria-label={`Cycle ${i+1} end date`} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <button onClick={() => setStep(3)} className="btn-y2k" style={{ flex: 1 }}>
                  {t('common.next')} →
                </button>
                <button onClick={() => setStep(1)} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)', flex: '0 0 auto' }}>
                  ← {t('common.back')}
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="w3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{ textAlign: 'center', padding: '12px 0 20px', fontFamily: 'Nunito, sans-serif' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🌸</div>
                <p style={{ color: 'var(--accent)', fontFamily: 'Fredoka One, cursive', fontSize: '1.1rem' }}>
                  {t('history.wizard.reviewTitle')}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}>
                  You've added {entries.length} {t('history.wizard.cyclesAdded')} {t('history.wizard.covering')} {range} months
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={handleSave} disabled={saving} className="btn-y2k" style={{ flex: 1 }}>
                  {saving ? '✨ saving...' : `🌸 ${t('history.wizard.saveStart')}`}
                </button>
                <button onClick={() => setStep(2)} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)', flex: '0 0 auto' }}>
                  ← {t('common.back')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function HistoryPage() {
  const { t } = useTranslation()
  const { user, profile } = useAuth()
  const qc = useQueryClient()
  const [searchParams] = useSearchParams()
  const showWizard = searchParams.get('wizard') === 'true'
  const [wizardVisible, setWizardVisible] = useState(showWizard)
  const [editCycle, setEditCycle] = useState(null)
  const [addForm, setAddForm] = useState({ start_date: '', end_date: '', flow_intensity: '', notes: '' })
  const [showAddForm, setShowAddForm] = useState(false)

  const { data: cycles = [], refetch } = useQuery({
    queryKey: ['cycles_all'],
    queryFn: async () => {
      const { data } = await supabase.from('cycles').select('*').eq('user_id', user.id).order('start_date', { ascending: false })
      return data || []
    },
    enabled: !!user,
  })

  const handleDelete = async (id) => {
    if (!confirm('Delete this cycle?')) return
    await supabase.from('cycles').delete().eq('id', id)
    refetch()
    toast.success('Cycle deleted')
  }

  const handleSave = async () => {
    if (!addForm.start_date) { toast.error('Start date required'); return }
    const payload = { user_id: user.id, ...addForm, data_source: 'manual' }
    if (editCycle) {
      await supabase.from('cycles').update(payload).eq('id', editCycle.id)
      setEditCycle(null)
    } else {
      await supabase.from('cycles').upsert(payload, { onConflict: 'user_id,start_date' })
    }
    setAddForm({ start_date: '', end_date: '', flow_intensity: '', notes: '' })
    setShowAddForm(false)
    refetch()
    toast.success(t('common.success'))
  }

  return (
    <AppLayout>
      <Helmet>
        <title>Cycle History — Hanasaku 🌸</title>
      </Helmet>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <h2 className="glow-heading" style={{ fontSize: '1.3rem', margin: 0 }}>📖 {t('history.title')}</h2>
        <button onClick={() => { setShowAddForm(v => !v); setEditCycle(null) }} className="btn-y2k" style={{ fontSize: '0.85rem' }}>
          + {t('history.addCycle')}
        </button>
      </div>

      {/* Wizard (first time or manual trigger) */}
      {wizardVisible && (
        <div style={{ marginBottom: '16px' }}>
          <HistoryWizard profile={profile} onDone={() => { setWizardVisible(false); refetch() }} />
        </div>
      )}

      {!wizardVisible && (
        <div style={{ marginBottom: '12px' }}>
          <button onClick={() => setWizardVisible(true)} className="btn-y2k" style={{ fontSize: '0.8rem', padding: '6px 14px' }}>
            🌸 Quick History Entry Wizard
          </button>
        </div>
      )}

      {/* Add/Edit form */}
      <AnimatePresence>
        {(showAddForm || editCycle) && (
          <motion.div key="addform" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <SectionBox title={editCycle ? '✏️ Edit Cycle' : t('history.addCycle')} icon="📅">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={lbl}>{t('history.startDate')} *</label>
                  <input type="date" value={addForm.start_date} onChange={e => setAddForm(f => ({ ...f, start_date: e.target.value }))} className="input-y2k" />
                </div>
                <div>
                  <label style={lbl}>{t('history.endDate')}</label>
                  <input type="date" value={addForm.end_date} onChange={e => setAddForm(f => ({ ...f, end_date: e.target.value }))} className="input-y2k" />
                </div>
                <div>
                  <label style={lbl}>Flow Intensity</label>
                  <select value={addForm.flow_intensity} onChange={e => setAddForm(f => ({ ...f, flow_intensity: e.target.value }))} className="input-y2k">
                    <option value="">— Select —</option>
                    {['light','medium','heavy','spotting'].map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label style={lbl}>Notes</label>
                  <input type="text" value={addForm.notes} onChange={e => setAddForm(f => ({ ...f, notes: e.target.value }))} className="input-y2k" placeholder="Optional" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button onClick={handleSave} className="btn-y2k">🌸 {t('common.save')}</button>
                <button onClick={() => { setShowAddForm(false); setEditCycle(null) }} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)' }}>{t('common.cancel')}</button>
              </div>
            </SectionBox>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cycles list */}
      <SectionBox title="📅 All Cycles" icon="🌸" headerRight={`${cycles.length} total`}>
        {cycles.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
            {t('history.noHistory')}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {cycles.map(c => {
              const fullLog = c.flow_intensity || c.notes
              return (
                <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', border: '1px solid rgba(255,105,180,0.3)', borderRadius: '4px', background: 'var(--input-bg)' }}>
                  <div>
                    <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '0.95rem' }}>
                      {format(parseISO(c.start_date), 'MMM d, yyyy')}
                      {c.end_date && <span style={{ color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', fontSize: '0.8rem' }}> → {format(parseISO(c.end_date), 'MMM d')}</span>}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                      <span style={{ fontSize: '0.65rem', color: fullLog ? '#00ddaa' : 'var(--text-muted)' }}>
                        {fullLog ? '✿ full log' : '· dates only'}
                      </span>
                      {c.data_source !== 'manual' && <span style={{ fontSize: '0.65rem', color: '#BF5FFF' }}>📥 imported</span>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => { setEditCycle(c); setAddForm({ start_date: c.start_date, end_date: c.end_date || '', flow_intensity: c.flow_intensity || '', notes: c.notes || '' }); setShowAddForm(false) }}
                      className="btn-y2k" style={{ fontSize: '0.7rem', padding: '3px 8px' }}>✏️</button>
                    <button onClick={() => handleDelete(c.id)} className="btn-y2k" style={{ fontSize: '0.7rem', padding: '3px 8px', background: 'linear-gradient(#ff4466,#cc0033)' }}>🗑</button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </SectionBox>

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}

const lbl = { display: 'block', marginBottom: '4px', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }
