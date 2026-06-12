// src/components/common/SectionBox.jsx
// Core Y2K card: colored header bar + bordered content area

export default function SectionBox({ title, icon, children, className = '', headerRight }) {
  return (
    <div className={`section-box shimmer-card ${className}`} style={{ marginBottom: '12px' }}>
      {title && (
        <div className="section-header">
          {icon && <span aria-hidden="true">{icon}</span>}
          <span style={{ flex: 1 }}>{title}</span>
          {headerRight && <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{headerRight}</span>}
        </div>
      )}
      <div style={{ padding: '12px' }}>
        {children}
      </div>
    </div>
  )
}
