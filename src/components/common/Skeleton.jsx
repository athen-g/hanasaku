// src/components/common/Skeleton.jsx
export default function Skeleton({ width = '100%', height = '1rem', style = {} }) {
  return (
    <div
      className="skeleton"
      style={{ width, height, borderRadius: '4px', ...style }}
      aria-hidden="true"
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="section-box" style={{ marginBottom: '12px' }}>
      <div style={{ padding: '8px 12px', background: 'var(--input-bg)', height: '36px' }} />
      <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Skeleton height="0.9rem" width="60%" />
        <Skeleton height="0.9rem" width="80%" />
        <Skeleton height="0.9rem" width="45%" />
      </div>
    </div>
  )
}
