// src/pages/ImportPage.jsx
import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Papa from 'papaparse'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'
import { format, parseISO, isValid } from 'date-fns'

function ImportMethod({ icon, title, description, onFileSelect, accept, instructions }) {
  const inputRef = useRef()
  const [expanded, setExpanded] = useState(false)
  return (
    <div style={{ border: '2px solid rgba(255,105,180,0.3)', borderRadius: '4px', background: 'var(--input-bg)', marginBottom: '10px' }}>
      <button onClick={() => setExpanded(e => !e)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <span style={{ fontSize: '1.8rem' }}>{icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1rem' }}>{title}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontFamily: 'Nunito, sans-serif' }}>{description}</div>
        </div>
        <span style={{ color: 'var(--accent)' }}>{expanded ? '▾' : '▸'}</span>
      </button>
      {expanded && (
        <div style={{ padding: '0 12px 12px' }}>
          {instructions && (
            <div style={{ background: 'rgba(255,105,180,0.06)', border: '1px solid rgba(255,105,180,0.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--accent)' }}>How to export:</strong><br />{instructions}
            </div>
          )}
          <input ref={inputRef} type="file" accept={accept} style={{ display: 'none' }} onChange={e => e.target.files[0] && onFileSelect(e.target.files[0])} />
          <button className="btn-y2k" onClick={() => inputRef.current.click()} style={{ fontSize: '0.85rem' }}>
            📥 Choose File
          </button>
        </div>
      )}
    </div>
  )
}

export default function ImportPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [preview, setPreview] = useState(null)
  const [importing, setImporting] = useState(false)
  const [result, setResult] = useState(null)

  // Parse Clue JSON
  const parseClue = async (file) => {
    const text = await file.text()
    const json = JSON.parse(text)
    const cycles = []
    const clueData = json.cycles || json.data?.cycles || []
    clueData.forEach(c => {
      if (c.start_date || c.startDate) {
        cycles.push({
          start_date: format(parseISO(c.start_date || c.startDate), 'yyyy-MM-dd'),
          end_date: c.end_date ? format(parseISO(c.end_date), 'yyyy-MM-dd') : null,
          data_source: 'clue_import',
        })
      }
    })
    setPreview({ cycles, source: 'Clue' })
  }

  // Parse Flo CSV
  const parseFlo = (file) => {
    Papa.parse(file, {
      header: true, skipEmptyLines: true,
      complete: (results) => {
        const cycles = []
        results.data.forEach(row => {
          const start = row['Start date'] || row['Period Start'] || row['start_date']
          if (start) {
            const parsed = new Date(start)
            if (isValid(parsed)) {
              cycles.push({ start_date: format(parsed, 'yyyy-MM-dd'), data_source: 'flo_import' })
            }
          }
        })
        setPreview({ cycles, source: 'Flo' })
      }
    })
  }

  // Parse Apple Health XML
  const parseAppleHealth = async (file) => {
    const text = await file.text()
    const parser = new DOMParser()
    const doc = parser.parseFromString(text, 'text/xml')
    const records = doc.querySelectorAll('Record[type="HKCategoryTypeIdentifierMenstrualFlow"]')
    const cycles = []
    const seen = new Set()
    records.forEach(r => {
      const startDate = r.getAttribute('startDate')?.split(' ')[0]
      if (startDate && !seen.has(startDate)) {
        seen.add(startDate)
        cycles.push({ start_date: startDate, data_source: 'apple_health_import' })
      }
    })
    setPreview({ cycles: cycles.sort((a, b) => b.start_date.localeCompare(a.start_date)), source: 'Apple Health' })
  }

  // Parse generic CSV
  const parseGenericCSV = (file) => {
    Papa.parse(file, {
      header: true, skipEmptyLines: true,
      complete: (results) => {
        const cycles = results.data.map(row => ({
          start_date: row.cycle_start_date || row.start_date,
          end_date: row.cycle_end_date || row.end_date || null,
          flow_intensity: row.flow_intensity || null,
          notes: row.notes || null,
          data_source: 'csv_import',
        })).filter(c => c.start_date && isValid(new Date(c.start_date)))
        setPreview({ cycles, source: 'CSV' })
      }
    })
  }

  const handleImport = async () => {
    if (!preview?.cycles?.length) return
    setImporting(true)

    // Fetch existing start dates to detect duplicates
    const { data: existing } = await supabase.from('cycles').select('start_date').eq('user_id', user.id)
    const existingDates = new Set(existing?.map(c => c.start_date) || [])

    const toInsert = []
    let duplicates = 0
    let errors = 0

    preview.cycles.forEach(c => {
      if (!c.start_date || !isValid(new Date(c.start_date))) { errors++; return }
      if (existingDates.has(c.start_date)) { duplicates++; return }
      toInsert.push({ ...c, user_id: user.id })
    })

    let imported = 0
    if (toInsert.length > 0) {
      const { error } = await supabase.from('cycles').insert(toInsert)
      if (!error) imported = toInsert.length
      else errors += toInsert.length
    }

    setImporting(false)
    setPreview(null)
    setResult({ imported, duplicates, errors })
    toast.success(`✅ Import complete!`)
  }

  const downloadTemplate = () => {
    const csv = 'cycle_start_date,cycle_end_date,period_duration,flow_intensity,symptoms,mood,notes\n2024-01-15,2024-01-20,5,medium,"cramps,bloating",😊,First cycle\n'
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'hanasaku_import_template.csv'; a.click()
  }

  return (
    <AppLayout>
      <Helmet><title>Import Data — Hanasaku 🌸</title></Helmet>

      <h2 className="glow-heading" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📥 {t('import.title')}</h2>

      <ImportMethod icon="🌸" title={t('import.clue')} description="Import your Clue app data (JSON format)"
        accept=".json" onFileSelect={parseClue}
        instructions="In Clue: Profile → Settings → Export data → Choose JSON → Download and upload here" />

      <ImportMethod icon="🌺" title={t('import.flo')} description="Import your Flo app data (CSV format)"
        accept=".csv" onFileSelect={parseFlo}
        instructions="In Flo: Profile → Settings → Export data → Choose CSV → Download and upload here" />

      <ImportMethod icon="🍎" title={t('import.apple')} description="Import from Apple Health (export.xml)"
        accept=".xml" onFileSelect={parseAppleHealth}
        instructions="On iPhone: Health app → Profile → Export All Health Data → extract ZIP → upload export.xml here" />

      <ImportMethod icon="📊" title={t('import.csv')} description="Import any CSV using our template"
        accept=".csv" onFileSelect={parseGenericCSV} />

      <SectionBox title="📋 CSV Template" icon="📥">
        <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontFamily: 'Nunito, sans-serif', marginBottom: '8px' }}>
          Download our CSV template to enter historical data manually:
        </p>
        <button onClick={downloadTemplate} className="btn-y2k" style={{ fontSize: '0.85rem' }}>
          ⬇️ {t('import.downloadTemplate')}
        </button>
      </SectionBox>

      {/* Preview */}
      {preview && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <SectionBox title={`👀 Preview — ${preview.cycles.length} cycles from ${preview.source}`} icon="🌸">
            <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '12px' }}>
              {preview.cycles.slice(0, 10).map((c, i) => (
                <div key={i} style={{ padding: '6px 0', borderBottom: '1px dotted rgba(255,105,180,0.2)', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif', color: 'var(--text)' }}>
                  🌸 {c.start_date}{c.end_date ? ` → ${c.end_date}` : ''}
                </div>
              ))}
              {preview.cycles.length > 10 && <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', padding: '4px 0' }}>...and {preview.cycles.length - 10} more</div>}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handleImport} disabled={importing} className="btn-y2k">
                {importing ? '✨ importing...' : `✅ ${t('import.confirm')}`}
              </button>
              <button onClick={() => setPreview(null)} className="btn-y2k" style={{ background: 'none', border: '2px solid var(--border)', color: 'var(--accent)' }}>
                ✕ {t('common.cancel')}
              </button>
            </div>
          </SectionBox>
        </motion.div>
      )}

      {/* Result */}
      {result && (
        <SectionBox title="✅ Import Complete" icon="🌸">
          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ color: '#00cc44' }}>✅ {result.imported} {t('import.success')}</div>
            {result.duplicates > 0 && <div style={{ color: '#ffaa00' }}>⚠️ {result.duplicates} {t('import.duplicates')}</div>}
            {result.errors > 0 && <div style={{ color: '#ff4466' }}>❌ {result.errors} {t('import.errors')}</div>}
          </div>
        </SectionBox>
      )}

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}
