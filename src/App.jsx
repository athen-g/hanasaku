// src/App.jsx
import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import LoadingScreen from '@/components/common/LoadingScreen'
import PetalParticles from '@/components/common/PetalParticles'
import CornerStars from '@/components/common/CornerStars'

// Lazy-loaded pages
const LoginPage        = lazy(() => import('@/pages/LoginPage'))
const SignupPage       = lazy(() => import('@/pages/SignupPage'))
const ProfileSetupPage = lazy(() => import('@/pages/ProfileSetupPage'))
const DashboardPage    = lazy(() => import('@/pages/DashboardPage'))
const CalendarPage     = lazy(() => import('@/pages/CalendarPage'))
const DailyLogPage     = lazy(() => import('@/pages/DailyLogPage'))
const InsightsPage     = lazy(() => import('@/pages/InsightsPage'))
const MedicationsPage  = lazy(() => import('@/pages/MedicationsPage'))
const HistoryPage      = lazy(() => import('@/pages/HistoryPage'))
const SettingsPage     = lazy(() => import('@/pages/SettingsPage'))
const PartnerHomePage  = lazy(() => import('@/pages/PartnerHomePage'))
const PartnerDashPage  = lazy(() => import('@/pages/PartnerDashPage'))
const EducationPage    = lazy(() => import('@/pages/EducationPage'))
const WellnessPage     = lazy(() => import('@/pages/WellnessPage'))
const ImportPage       = lazy(() => import('@/pages/ImportPage'))
const ExportPage       = lazy(() => import('@/pages/ExportPage'))
const NotFoundPage     = lazy(() => import('@/pages/NotFoundPage'))

// Auth guard — requires login
function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

// Primary-only guard
function RequirePrimary({ children }) {
  const { isAuthenticated, isPrimary, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!isPrimary) return <Navigate to="/partner" replace />
  return children
}

// Partner-only guard
function RequirePartner({ children }) {
  const { isAuthenticated, isPartner, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!isPartner) return <Navigate to="/dashboard" replace />
  return children
}

// Smart home redirect based on account type
function HomeRedirect() {
  const { isAuthenticated, isPrimary, isPartner, profile, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (isPartner) return <Navigate to="/partner" replace />
  if (!profile?.name) return <Navigate to="/setup" replace />
  return <Navigate to="/dashboard" replace />
}

export default function App() {
  const { i18n } = useTranslation()
  const { profile } = useAuth()

  // Sync language from profile and update <html lang>
  useEffect(() => {
    const lang = profile?.preferred_language || localStorage.getItem('hanasaku_lang') || 'en'
    if (i18n.language !== lang) i18n.changeLanguage(lang)
    document.documentElement.lang = lang
  }, [profile?.preferred_language, i18n])

  return (
    <>
      <PetalParticles />
      <CornerStars />
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          {/* Public routes */}
          <Route path="/"           element={<HomeRedirect />} />
          <Route path="/login"      element={<LoginPage />} />
          <Route path="/signup"     element={<SignupPage />} />
          <Route path="/learn"      element={<EducationPage />} />
          <Route path="/feel-better" element={<WellnessPage />} />

          {/* Setup */}
          <Route path="/setup" element={
            <RequireAuth><ProfileSetupPage /></RequireAuth>
          } />

          {/* Primary user routes */}
          <Route path="/dashboard" element={
            <RequirePrimary><DashboardPage /></RequirePrimary>
          } />
          <Route path="/calendar" element={
            <RequirePrimary><CalendarPage /></RequirePrimary>
          } />
          <Route path="/log" element={
            <RequirePrimary><DailyLogPage /></RequirePrimary>
          } />
          <Route path="/insights" element={
            <RequirePrimary><InsightsPage /></RequirePrimary>
          } />
          <Route path="/medications" element={
            <RequirePrimary><MedicationsPage /></RequirePrimary>
          } />
          <Route path="/history" element={
            <RequirePrimary><HistoryPage /></RequirePrimary>
          } />
          <Route path="/settings" element={
            <RequireAuth><SettingsPage /></RequireAuth>
          } />
          <Route path="/import" element={
            <RequirePrimary><ImportPage /></RequirePrimary>
          } />
          <Route path="/export" element={
            <RequirePrimary><ExportPage /></RequirePrimary>
          } />

          {/* Partner routes */}
          <Route path="/partner" element={
            <RequirePartner><PartnerHomePage /></RequirePartner>
          } />
          <Route path="/partner/:primaryUserId" element={
            <RequirePartner><PartnerDashPage /></RequirePartner>
          } />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}
