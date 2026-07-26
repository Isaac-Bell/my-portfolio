import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBuilding,
  faCode,
  faGraduationCap,
  faHammer,
  faHeadset,
  faLaptopCode,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons'

const timelineData = [
  {
    date: '2025—Present',
    category: 'Independent product',
    title: 'Creator & Full-Stack Product Developer — NeonTrade',
    description:
      'Own the product roadmap, UX, architecture, implementation and operations of a private real-time market research and automation platform.',
    icon: faLayerGroup,
  },
  {
    date: '2017—Present',
    category: 'Construction',
    title: 'Building Contractor & Project Manager — I B Building Ltd',
    description:
      'Provide hands-on carpentry, contracting and project-management services across residential building work, coordinating scope, people, programme and quality.',
    icon: faBuilding,
  },
  {
    date: 'Apr—Jun 2025',
    category: 'Production software support',
    title: 'Technical Support Engineer — COMS Systems Limited',
    description:
      'Provided advanced technical support, troubleshot complex customer issues and helped identify and resolve software bugs to maintain a smooth user experience.',
    icon: faHeadset,
  },
  {
    date: 'Nov 2024—Feb 2025',
    category: 'Software R&D',
    title: 'R&D Software Developer Intern — Aimer Farming',
    description:
      'Worked with lead developers on agricultural software, contributing to product research and modern full-stack application workflows.',
    icon: faLaptopCode,
  },
  {
    date: '2020 & 2024',
    category: 'Technical training',
    title: 'Full-Stack Web Development — Dev Academy Aotearoa',
    description:
      'Completed intensive hands-on development training and later returned to refresh and deepen practical skills across JavaScript, React, Node.js and API integrations.',
    icon: faGraduationCap,
  },
  {
    date: '2016—2023',
    category: 'Construction leadership',
    title: 'Foreman, Contractor & Project Manager',
    description:
      'Progressed through site supervision, running a residential building company, government-funded developments and client-side project representation.',
    icon: faCode,
  },
  {
    date: '2013—2015',
    category: 'Trade foundation',
    title: 'Building & Construction Apprenticeship',
    description:
      'Completed a National Certificate in Carpentry (Level 4), becoming a qualified New Zealand carpenter with a residential construction foundation.',
    icon: faHammer,
  },
]

const CareerJourneyTimeline: React.FC = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container-wide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Experience</p>
            <h2>A career built by taking responsibility.</h2>
          </div>
          <p>
            The common thread is ownership: understand the problem, make a plan,
            coordinate the work and deliver something that holds up in reality.
          </p>
        </div>

        <div className="career-timeline">
          {timelineData.map((item, index) => (
            <article className="career-item" key={`${item.date}-${item.title}`}>
              <div className="career-rail" aria-hidden="true">
                <span>0{index + 1}</span>
                <div className="career-marker">
                  <FontAwesomeIcon icon={item.icon} />
                </div>
              </div>

              <div className="career-card">
                <div className="career-meta">
                  <span>{item.date}</span>
                  <span>{item.category}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CareerJourneyTimeline
