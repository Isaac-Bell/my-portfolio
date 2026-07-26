import React from 'react'

interface SkillCardProps {
  index: number
  title: string
  icon: string
  description: string
  skills: string[]
}

const SkillCard: React.FC<SkillCardProps> = ({
  index,
  title,
  icon,
  description,
  skills,
}) => {
  return (
    <article className="skill-card">
      <div className="skill-card-heading">
        <span>0{index}</span>
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="skill-tags">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  )
}

export default SkillCard
