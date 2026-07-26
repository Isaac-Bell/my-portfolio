import React from 'react'
import SkillCard from './SkillCard'

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: 'fa-code',
      description: 'Accessible, responsive product interfaces.',
      skills: ['TypeScript', 'React', 'Next.js', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      title: 'Backend & Data',
      icon: 'fa-server',
      description: 'Services and data flows that support live products.',
      skills: [
        'Node.js',
        'Express',
        'REST APIs',
        'PostgreSQL',
        'SQL',
        'WebSockets',
      ],
    },
    {
      title: 'Delivery & Operations',
      icon: 'fa-screwdriver-wrench',
      description: 'From local development to reliable running systems.',
      skills: ['Git', 'Linux', 'PM2', 'Docker', 'Vercel', 'Database migrations'],
    },
    {
      title: 'Product & Leadership',
      icon: 'fa-compass-drafting',
      description: 'Turning ambiguous requirements into workable plans.',
      skills: [
        'Product discovery',
        'Roadmapping',
        'Requirements',
        'Project management',
        'Stakeholders',
        'Problem solving',
      ],
    },
  ]

  return (
    <section id="skills" className="section skills-section">
      <div className="container-wide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Working toolkit</p>
            <h2>Technical depth with delivery discipline.</h2>
          </div>
          <p>
            I&apos;m most effective across the boundaries between product,
            engineering, operations and the people using the system.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.title}
              index={index + 1}
              title={category.title}
              icon={category.icon}
              description={category.description}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
