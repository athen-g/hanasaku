// src/pages/PartnerHomePage.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/common/AppLayout'
import SectionBox from '@/components/common/SectionBox'

export default function PartnerHomePage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [requests, setRequests] = useState([])
  const [accepted, setAccepted] = useState([])
  const [loadingId, setLoadingId] = useState(null)

  const fetchData = async () => {
    const { data } = await supabase
      .from('partner_access')
      .select(`*, profiles:primary_user_id(name, avatar_url)`)
      .eq('partner_user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) {
      setRequests(data.filter(r => r.status === 'pending'))
      setAccepted(data.filter(r => r.status === 'accepted' && r.is_active))
    }
  }

  useEffect(() => {
    if (!user) return
    fetchData()

    // Realtime subscription for new partner requests
    const channel = supabase
      .channel('partner_requests')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'partner_access',
        filter: `partner_user_id=eq.${user.id}`,
      }, (payload) => {
        fetchData()
        if (payload.eventType === 'INSERT') {
          toast('🌸 New partner request received!')
        }
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [user])

  const handleAction = async (id, action) => {
    setLoadingId(id)
    await supabase.from('partner_access').update({
      status: action,
      is_active: action === 'accepted',
    }).eq('id', id)
    setLoadingId(null)
    toast.success(action === 'accepted' ? '🌸 Request accepted!' : 'Request declined')
    fetchData()
  }

  return (
    <>
      <Helmet>
        <title>Partner Home — Hanasaku 🌸</title>
        <meta name="description" content="Your Hanasaku partner dashboard 🌸" />
      </Helmet>

      <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Simple top nav for partner */}
        <header style={{
          background: 'rgba(0,0,0,0.85)',
          borderBottom: '2px solid var(--border)',
          boxShadow: '0 0 16px var(--accent-glow)',
          padding: '10px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 100,
        }}>
          <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '0.65rem', color: 'var(--accent)', textShadow: '0 0 8px var(--accent)' }}>
            🌸 HANASAKU
          </span>
          <Link to="/settings" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem' }}>⚙️ Settings</Link>
        </header>

        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px 16px', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="glow-heading" style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '8px' }}>
              🌸 {t('partner.partnerHome.title')}
            </h1>

            {/* Pending requests */}
            <SectionBox title={t('partner.partnerHome.pendingRequests')} icon="🌸" headerRight={requests.length > 0 ? `${requests.length} new` : ''}>
              {requests.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Nunito, sans-serif' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🌸</div>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {t('partner.partnerHome.waiting')}
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '8px' }}>
                    {t('partner.partnerHome.waitingDesc')}
                  </p>
                </div>
              ) : (
                <AnimatePresence>
                  {requests.map(req => (
                    <motion.div key={req.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      style={{
                        border: '2px solid var(--border)',
                        borderRadius: '4px',
                        padding: '14px',
                        background: 'var(--input-bg)',
                        marginBottom: '10px',
                        boxShadow: '0 0 10px var(--accent-glow)',
                      }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                        <div style={{
                          width: '44px', height: '44px',
                          borderRadius: '4px',
                          border: '2px solid var(--border)',
                          overflow: 'hidden',
                          background: 'var(--card-bg)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '1.5rem', flexShrink: 0,
                        }}>
                          {req.profiles?.avatar_url
                            ? <img src={req.profiles.avatar_url} alt={req.profiles.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            : '🌸'}
                        </div>
                        <div>
                          <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)', fontSize: '1rem' }}>
                            {req.profiles?.name || 'Someone'}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'Nunito, sans-serif' }}>
                            {t('partner.partnerHome.invitedYou')}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                            Access: <strong style={{ color: 'var(--accent)' }}>{t(`partner.permissions.${req.permission_level}`)}</strong>
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleAction(req.id, 'accepted')}
                          disabled={loadingId === req.id}
                          className="btn-y2k" style={{ flex: 1, background: 'linear-gradient(#00cc44, #008833)' }}>
                          ✅ {t('partner.partnerHome.accept')}
                        </button>
                        <button
                          onClick={() => handleAction(req.id, 'declined')}
                          disabled={loadingId === req.id}
                          className="btn-y2k" style={{ flex: 1, background: 'linear-gradient(#ff4466, #cc0033)' }}>
                          ✕ {t('partner.partnerHome.decline')}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </SectionBox>

            {/* Active connections */}
            {accepted.length > 0 && (
              <SectionBox title="🌸 Active Connections" icon="💑">
                {accepted.map(conn => (
                  <Link key={conn.id} to={`/partner/${conn.primary_user_id}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', textDecoration: 'none', border: '1px solid rgba(255,105,180,0.3)', borderRadius: '4px', marginBottom: '8px', background: 'var(--input-bg)', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 8px var(--accent-glow)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,105,180,0.3)'; e.currentTarget.style.boxShadow = 'none' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '4px', border: '2px solid var(--border)', overflow: 'hidden', background: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                      {conn.profiles?.avatar_url ? <img src={conn.profiles.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🌸'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--accent)' }}>{conn.profiles?.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#00cc44' }}>✅ Connected · {t(`partner.permissions.${conn.permission_level}`)}</div>
                    </div>
                    <span style={{ color: 'var(--accent)' }}>→</span>
                  </Link>
                ))}
              </SectionBox>
            )}

            <div className="divider-y2k">✦ ✧ ✦ ✧ ✦</div>
            <div style={{ textAlign: 'center', opacity: 0.4, fontSize: '0.85rem' }} aria-hidden="true">🌸 ★ 🦋 ★ 🌸</div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
