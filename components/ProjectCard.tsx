import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { createPortal } from 'react-dom'

interface ProjectCardProps {
  eyebrow: string
  title: string
  description: string
  highlights: string[]
  screenshotUrl?: string
  technologies: string[]
  videoUrl?: string
  status: string
  featured?: boolean
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  eyebrow,
  title,
  description,
  highlights,
  screenshotUrl,
  technologies,
  videoUrl,
  status,
  featured = false,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const triggerButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isModalOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsModalOpen(false)
    }
    const triggerButton = triggerButtonRef.current

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
      triggerButton?.focus()
    }
  }, [isModalOpen])

  return (
    <article className={`project-card ${featured ? 'project-card-featured' : ''}`}>
      <div className="project-media">
        {videoUrl ? (
          <video
            src={videoUrl}
            aria-label={`${title} product demo`}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <Image
            src={screenshotUrl || '/default-image.png'}
            alt={`${title} interface`}
            fill
            sizes="(max-width: 840px) 100vw, 50vw"
          />
        )}
        <span className="project-status">{status}</span>
      </div>

      <div className="project-content">
        <p className="project-eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>

        <ul className="project-highlights">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="technology-list" aria-label={`${title} technologies`}>
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {videoUrl && (
          <button
            ref={triggerButtonRef}
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="project-demo-button"
          >
            Watch product demo <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>

      {isModalOpen &&
        createPortal(
          <div
            className="media-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} product demo`}
            onMouseDown={(event) => {
              if (event.currentTarget === event.target) setIsModalOpen(false)
            }}
          >
            <div className="media-modal-panel">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="modal-close"
                aria-label="Close product demo"
              >
                <span aria-hidden="true">×</span>
              </button>
              <video
                src={videoUrl}
                controls
                autoPlay
                playsInline
              />
            </div>
          </div>,
          document.body
        )}
    </article>
  )
}

export default ProjectCard
