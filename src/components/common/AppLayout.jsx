// src/components/common/AppLayout.jsx
import TopNav from './TopNav'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import { useAuth } from '@/context/AuthContext'

export default function AppLayout({ children, hideSidebar = false }) {
  const { isPrimary } = useAuth()

  return (
    <div style={{ minHeight: '100vh' }}>
      <TopNav />
      <div className="layout-grid">
        {isPrimary && !hideSidebar && (
          <Sidebar />
        )}
        <main style={{ minWidth: 0 }} role="main">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
