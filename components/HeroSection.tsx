import React from 'react'
import MatrixBackground from './MatrixBackground'
import SystemBlueprint from './SystemBlueprint'

const HeroSection: React.FC = () => {
  const proofPoints = [
    { icon: 'fa-ruler-combined', label: '10+ years project delivery' },
    { icon: 'fa-satellite-dish', label: 'Real-time systems' },
    { icon: 'fa-layer-group', label: 'End-to-end ownership' },
  ]

  return (
    <section id="hero" className="hero-section">
      <MatrixBackground />

      <div className="container-wide hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Product-minded full-stack developer</p>
          <h1>I build practical software for complex, real-world systems.</h1>
          <p className="hero-intro">
            React, TypeScript, Node.js and PostgreSQL—backed by 10+ years
            delivering construction projects and leading work from idea to
            reality.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View my work <span aria-hidden="true">→</span>
            </a>
            <a className="button button-secondary" href="#contact">
              Let&apos;s talk
            </a>
          </div>

          <div className="proof-grid" aria-label="Career highlights">
            {proofPoints.map((point) => (
              <div className="proof-card" key={point.label}>
                <i className={`fa-solid ${point.icon}`} aria-hidden="true" />
                <span>{point.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <SystemBlueprint />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
