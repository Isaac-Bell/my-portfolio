import React from 'react'
import ProjectCard from './ProjectCard'

const projects = [
  {
    eyebrow: 'Independent product / 2025—Present',
    title: 'NeonTrade',
    description:
      'A private, non-commercial research and automation platform for observing synthetic markets, testing signal ideas and operating configurable paper/live trading bots.',
    highlights: [
      'Real-time monitoring across 30+ markets',
      'Configurable signals, regimes and bot lifecycle controls',
      'High-volume PostgreSQL data and research workflows',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'WebSockets',
      'Linux',
    ],
    videoUrl: '/videos/neonTrade_version_0.33.mp4',
    status: 'Private R&D project',
  },
  {
    eyebrow: 'R&D internship / Nov 2024—Feb 2025',
    title: 'Aimer Farming',
    description:
      'Agricultural software supporting pasture planning and farm workflows. I contributed within the R&D team to full-stack product work across internal and client-facing experiences.',
    highlights: [
      'Worked alongside lead developers in a product team',
      'Contributed to modern web application workflows',
      'Built experience in agricultural technology R&D',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'APIs', 'Product R&D'],
    screenshotUrl: '/AimerAppLogin.png',
    videoUrl: '/videos/Aimer-App-demo.mp4',
    status: 'Professional experience',
  },
]

const Projects: React.FC = () => {
  return (
    <section id="work" className="section projects-section">
      <div className="container-wide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Products built around real operational problems.</h2>
          </div>
          <p>
            My strongest work sits where interfaces, backend systems, data and
            product decisions all meet.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
