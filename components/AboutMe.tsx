import React from 'react'
import Image from 'next/image'

const AboutMe: React.FC = () => {
  const strengths = [
    {
      label: 'Construction',
      value: '10+ years',
      detail: 'Carpentry, contracting and project delivery',
    },
    {
      label: 'Software',
      value: 'Full stack',
      detail: 'Frontend, services, data and deployment',
    },
    {
      label: 'Product',
      value: 'End to end',
      detail: 'Discovery, roadmap, build, observe and iterate',
    },
  ]

  return (
    <section id="about" className="section about-section">
      <div className="container-wide">
        <div className="about-grid">
          <div className="about-portrait-wrap">
            <div className="about-measure measure-top">4000</div>
            <div className="about-measure measure-side">4000</div>
            <div className="about-portrait">
              <Image
                src="/isaac.jpg"
                fill
                sizes="(max-width: 840px) 88vw, 38vw"
                alt="Isaac Moses Bell"
                priority={false}
              />
            </div>
            <span className="portrait-caption">Hamilton, New Zealand</span>
          </div>

          <div className="about-copy">
            <p className="eyebrow">Builder, in both senses</p>
            <h2>Practical delivery experience, now applied to software.</h2>
            <div className="about-body">
              <p>
                I&apos;m a qualified New Zealand carpenter and construction
                project manager who now designs and ships software.
              </p>
              <p>
                My construction career spans hands-on carpentry, supervision,
                contracting, residential project management and client-side
                representation. It taught me how to turn an idea into a workable
                plan, coordinate people with different priorities, manage risk
                and keep moving when real-world conditions change.
              </p>
              <p>
                After intensive full-stack development training through Dev
                Academy Aotearoa, an R&amp;D internship with Aimer Farming and a
                technical support engineering role at COMS Systems Limited, I
                continued building through NeonTrade—taking a complex private
                project from product discovery and UX through data architecture,
                deployment and live operations.
              </p>
            </div>
          </div>
        </div>

        <div className="strength-grid">
          {strengths.map((strength, index) => (
            <article className="strength-card" key={strength.label}>
              <span className="card-index">0{index + 1}</span>
              <p>{strength.label}</p>
              <h3>{strength.value}</h3>
              <span>{strength.detail}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutMe
