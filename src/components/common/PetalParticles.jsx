// src/components/common/PetalParticles.jsx
// Floating sakura petals drifting down the background

export default function PetalParticles() {
  const petals = ['🌸', '🌸', '✿', '🌸', '🌺', '🌸', '✿', '🌸']
  return (
    <div className="petals-container" aria-hidden="true">
      {petals.map((p, i) => (
        <span key={i} className="petal">{p}</span>
      ))}
    </div>
  )
}
