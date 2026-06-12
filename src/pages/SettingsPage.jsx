// src/pages/SettingsPage.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { LANGUAGES } from '@/utils/i18n'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'

export default function SettingsPage() {
  const { t, i18n } = useTranslation()
  const { profile, user, updateProfile, isPrimary } = useAuth()
  const { theme, setTheme } = useTheme()
  const [partnerEmail, setPartnerEmail] = useState('')
  const [partnerPermission, setPartnerPermission] = useState('view_only')
  const [sendingRequest, setSendingRequest] = useState(false)
  const [sentRequests, setSentRequests] = useState([])
  const [saving, setSaving] = useState(false)
  const [notifPerms, setNotifPerms] = useState({
    period_reminder: true,
    fertile_window: true,
    daily_log_reminder: true,
    medication_reminders: true,
  })

  useEffect(() => {
    if (!user || !isPrimary) return
    supabase.from('partner_access').select(`*, profiles:partner_user_id(name, email:user_id)`).eq('primary_user_id', user.id)
      .then(({ data }) => setSentRequests(data || []))

    supabase.from('settings').select('notification_preferences').eq('user_id', user.id).maybeSingle()
      .then(({ data }) => { if (data?.notification_preferences) setNotifPerms(data.notification_preferences) })
  }, [user, isPrimary])

  const handleSaveLanguage = async (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('hanasaku_lang', lang)
    document.documentElement.lang = lang
    await updateProfile({ preferred_language: lang })
    toast.success(t('common.success'))
  }

  const handleThemeChange = async (t2) => {
    setTheme(t2)
    await supabase.from('settings').upsert({ user_id: user.id, theme: t2 }, { onConflict: 'user_id' })
  }

  const handleFertilityToggle = async () => {
    const newVal = !profile?.fertility_tracking_enabled
    await updateProfile({ fertility_tracking_enabled: newVal })
    toast.success(newVal ? '🌿 Fertility tracking ON' : '🌿 Fertility tracking OFF')
  }

  const handleSaveNotifications = async () => {
    await supabase.from('settings').upsert({ user_id: user.id, notification_preferences: notifPerms }, { onConflict: 'user_id' })
    toast.success(t('common.success'))
    if ('Notification' in window) Notification.requestPermission()
  }

  const handleSendPartnerRequest = async () => {
    if (!partnerEmail.trim()) { toast.error('Please enter an email'); return }
    setSendingRequest(true)

    // Find partner by email
    const { data: partnerData, error } = await supabase
      .from('profiles')
      .select('user_id, account_type')
      .eq('account_type', 'partner')
      .limit(1)

    // Note: Supabase doesn't expose auth emails from profiles directly.
    // In a real implementation you'd use a Supabase Edge Function for this lookup.
    // For now, we look up by matching email in auth (requires service role) — use an RPC.
    const { data: rpcData, error: rpcError } = await supabase.rpc('get_partner_user_id_by_email', { partner_email: partnerEmail.trim().toLowerCase() })

    if (rpcError || !rpcData) {
      toast.error(t('partner.noPartnerAccount'))
      setSendingRequest(false)
      return
    }

    const { error: insertError } = await supabase.from('partner_access').insert({
      primary_user_id: user.id,
      partner_user_id: rpcData,
      permission_level: partnerPermission,
      status: 'pending',
      is_active: false,
    })

    setSendingRequest(false)
    if (insertError) {
      if (insertError.code === '23505') toast.error('Request already sent to this partner')
      else toast.error(t('common.error'))
      return
    }
    setPartnerEmail('')
    toast.success(t('partner.requestSent'))
    supabase.from('partner_access').select(`*, profiles:partner_user_id(name)`).eq('primary_user_id', user.id)
      .then(({ data }) => setSentRequests(data || []))
  }

  const handleRevokeAccess = async (id) => {
    if (!confirm('Revoke this partner\'s access?')) return
    await supabase.from('partner_access').update({ is_active: false, status: 'declined' }).eq('id', id)
    setSentRequests(r => r.filter(x => x.id !== id))
    toast.success('Access revoked')
  }

  const THEME_OPTIONS = [
    { key: 'sakura', label: t('settings.themes.sakura') },
    { key: 'grape',  label: t('settings.themes.grape')  },
    { key: 'matrix', label: t('settings.themes.matrix') },
  ]

  return (
    <AppLayout>
      <Helmet>
        <title>Settings — Hanasaku 🌸</title>
        <meta name="description" content="Hanasaku settings — customize your experience 🌸" />
      </Helmet>

      <h2 className="glow-heading" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>⚙️ {t('settings.title')}</h2>

      {/* Theme */}
      <SectionBox title={t('settings.theme')} icon="🎨">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {THEME_OPTIONS.map(opt => (
            <button key={opt.key} onClick={() => handleThemeChange(opt.key)}
              className="btn-y2k"
              style={{
                opacity: theme === opt.key ? 1 : 0.5,
                boxShadow: theme === opt.key ? '0 0 16px var(--accent-glow)' : 'none',
                border: theme === opt.key ? '3px solid white' : undefined,
              }}>
              {opt.label}
            </button>
          ))}
        </div>
      </SectionBox>

      {/* Language */}
      <SectionBox title={t('settings.language')} icon="🌍">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '8px' }}>
          {LANGUAGES.map(lang => (
            <button key={lang.code}
              onClick={() => handleSaveLanguage(lang.code)}
              style={{
                padding: '8px 12px',
                border: `2px solid ${i18n.language === lang.code ? 'var(--accent)' : 'rgba(255,105,180,0.3)'}`,
                borderRadius: '4px',
                background: i18n.language === lang.code ? 'rgba(255,105,180,0.15)' : 'transparent',
                color: i18n.language === lang.code ? 'var(--accent)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontFamily: 'Nunito, sans-serif',
                fontSize: '0.82rem',
                textAlign: 'left',
                transition: 'all 0.2s',
                boxShadow: i18n.language === lang.code ? '0 0 6px var(--accent-glow)' : 'none',
              }}>
              {lang.flag} {lang.native}
            </button>
          ))}
        </div>
      </SectionBox>

      {/* Fertility tracking toggle (primary only) */}
      {isPrimary && (
        <SectionBox title={t('settings.tracking')} icon="🌿">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <button
              onClick={handleFertilityToggle}
              role="switch"
              aria-checked={profile?.fertility_tracking_enabled}
              style={{
                width: '52px', height: '28px',
                borderRadius: '14px',
                border: '2px solid var(--border)',
                background: profile?.fertility_tracking_enabled ? 'var(--accent)' : 'var(--input-bg)',
                cursor: 'pointer',
                position: 'relative',
                transition: 'all 0.3s',
                boxShadow: profile?.fertility_tracking_enabled ? '0 0 10px var(--accent-glow)' : 'none',
                flexShrink: 0,
              }}>
              <span style={{
                position: 'absolute',
                top: '2px',
                left: profile?.fertility_tracking_enabled ? '24px' : '2px',
                width: '20px', height: '20px',
                borderRadius: '50%',
                background: '#fff',
                transition: 'left 0.3s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
              }} />
            </button>
            <div>
              <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1rem' }}>
                {t('settings.fertilityToggle')}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif', lineHeight: 1.5, marginTop: '4px' }}>
                {t('settings.fertilityDesc')}
              </div>
            </div>
          </div>
        </SectionBox>
      )}

      {/* Notifications */}
      <SectionBox title={t('settings.notifications')} icon="🔔">
        {[
          { key: 'period_reminder',     label: t('settings.notifPeriod') },
          { key: 'fertile_window',      label: t('settings.notifFertile'), onlyFertility: true },
          { key: 'daily_log_reminder',  label: t('settings.notifDailyLog') },
          { key: 'medication_reminders', label: t('settings.notifMedications') },
        ].filter(n => !n.onlyFertility || profile?.fertility_tracking_enabled).map(n => (
          <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dotted rgba(255,105,180,0.2)' }}>
            <span style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', color: 'var(--text)' }}>{n.label}</span>
            <button role="switch" aria-checked={notifPerms[n.key]}
              onClick={() => setNotifPerms(p => ({ ...p, [n.key]: !p[n.key] }))}
              style={{
                width: '40px', height: '22px', borderRadius: '11px',
                border: '2px solid var(--border)',
                background: notifPerms[n.key] ? 'var(--accent)' : 'var(--input-bg)',
                cursor: 'pointer', position: 'relative', transition: 'all 0.3s',
              }}>
              <span style={{ position: 'absolute', top: '1px', left: notifPerms[n.key] ? '18px' : '1px', width: '16px', height: '16px', borderRadius: '50%', background: '#fff', transition: 'left 0.3s' }} />
            </button>
          </div>
        ))}
        <button onClick={handleSaveNotifications} className="btn-y2k" style={{ marginTop: '12px', fontSize: '0.85rem' }}>
          🔔 Save Notification Settings
        </button>
      </SectionBox>

      {/* Partner Access (primary only) */}
      {isPrimary && (
        <SectionBox title={t('settings.partnerAccess')} icon="💑">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
            <input type="email" value={partnerEmail} onChange={e => setPartnerEmail(e.target.value)}
              className="input-y2k" placeholder={t('partner.partnerEmail')} />
            <select value={partnerPermission} onChange={e => setPartnerPermission(e.target.value)} className="input-y2k">
              <option value="view_only">{t('partner.viewOnly')}</option>
              <option value="full_insights">{t('partner.fullInsights')}</option>
            </select>
            <button onClick={handleSendPartnerRequest} disabled={sendingRequest} className="btn-y2k">
              {sendingRequest ? '✨ sending...' : `🌸 ${t('partner.sendRequest')}`}
            </button>
          </div>

          {/* Sent requests list */}
          {sentRequests.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {sentRequests.map(r => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', border: '1px solid rgba(255,105,180,0.3)', borderRadius: '4px', background: 'var(--input-bg)', fontSize: '0.82rem', fontFamily: 'Nunito, sans-serif' }}>
                  <div>
                    <div style={{ color: 'var(--text)' }}>{r.profiles?.name || 'Partner'}</div>
                    <div style={{ color: r.status === 'accepted' ? '#00cc44' : r.status === 'declined' ? '#ff4466' : 'var(--text-muted)' }}>
                      {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    </div>
                  </div>
                  {r.is_active && (
                    <button onClick={() => handleRevokeAccess(r.id)} className="btn-y2k" style={{ fontSize: '0.7rem', padding: '3px 8px', background: 'linear-gradient(#ff4466,#cc0033)' }}>
                      {t('partner.revoke')}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </SectionBox>
      )}

      {/* Quick Links */}
      {isPrimary && (
        <SectionBox title="🗂 Data" icon="📦">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Link to="/import" className="btn-y2k" style={{ textDecoration: 'none', fontSize: '0.85rem' }}>📥 {t('settings.importData')}</Link>
            <Link to="/export" className="btn-y2k" style={{ textDecoration: 'none', fontSize: '0.85rem' }}>📤 {t('settings.exportData')}</Link>
            <Link to="/history" className="btn-y2k" style={{ textDecoration: 'none', fontSize: '0.85rem' }}>📖 {t('settings.myHistory')}</Link>
          </div>
        </SectionBox>
      )}

      <div className="divider-y2k">♡ ♡ ♡</div>
    </AppLayout>
  )
}
