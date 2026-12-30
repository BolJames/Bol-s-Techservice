import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

export default function PortfolioCard({ project }) {
  const [expanded, setExpanded] = useState(false)
  const [activeMedia, setActiveMedia] = useState(0)
  const [mediaPaused, setMediaPaused] = useState(false)
  const media = project.media ?? []

  useEffect(() => {
    setActiveMedia(0)
  }, [project.id])

  useEffect(() => {
    if (media.length < 2 || mediaPaused) return undefined

    const interval = window.setInterval(() => {
      setActiveMedia((current) => (current + 1) % media.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [media.length, mediaPaused])

  const showPreviousMedia = () => {
    setActiveMedia((current) => (current - 1 + media.length) % media.length)
  }

  const showNextMedia = () => {
    setActiveMedia((current) => (current + 1) % media.length)
  }

  return (
    <article className="portfolio-card">
      <div
        className="portfolio-image-wrap"
        onMouseEnter={() => setMediaPaused(true)}
        onMouseLeave={() => setMediaPaused(false)}
        onFocus={() => setMediaPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMediaPaused(false)
        }}
      >
        {media.length > 0 ? (
          <div className="portfolio-media-carousel" aria-label={`${project.title} media carousel`}>
            {media.map((item, index) => (
              <div
                key={`${item.type}-${item.src}`}
                className={`portfolio-media-slide ${index === activeMedia ? 'active' : ''}`}
                aria-hidden={index !== activeMedia}
              >
                {item.type === 'video' ? (
                  <video src={item.src} muted loop playsInline autoPlay controls preload="metadata" aria-label={item.label} />
                ) : (
                  <img src={item.src} alt={item.label} />
                )}
              </div>
            ))}
            {media.length > 1 && (
              <>
                <button className="portfolio-media-arrow portfolio-media-arrow-left" type="button" onClick={showPreviousMedia} aria-label={`Previous ${project.title} media`}>‹</button>
                <button className="portfolio-media-arrow portfolio-media-arrow-right" type="button" onClick={showNextMedia} aria-label={`Next ${project.title} media`}>›</button>
                <div className="portfolio-media-dots" aria-label={`Choose ${project.title} media`}>
                  {media.map((item, index) => (
                    <button key={`${item.label}-${index}`} className={index === activeMedia ? 'active' : ''} type="button" onClick={() => setActiveMedia(index)} aria-label={`Show ${item.label}`} aria-current={index === activeMedia ? 'true' : undefined} />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="portfolio-visual" style={{ '--project-accent': project.accent }}>
            <span className="portfolio-visual-kicker">{project.type}</span>
            <strong aria-hidden="true">{project.monogram}</strong>
            <span className="portfolio-visual-title">{project.title}</span>
          </div>
        )}
        <span className="portfolio-category">{project.category}</span>
        <button className="portfolio-arrow" type="button" onClick={() => setExpanded(!expanded)} aria-label={`${expanded ? 'Hide' : 'View'} ${project.title} details`} aria-expanded={expanded}><ArrowUpRight size={18} /></button>
      </div>
      <div className="portfolio-card-copy">
        <div className="portfolio-card-main">
          <h3>{project.title}</h3>
          <span className="project-status">{project.status}</span>
          <p>{project.description}</p>
          <div className="project-tech-list" aria-label="Technologies and tools">
            {project.technologies.length
              ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
              : <span>Tools not specified</span>}
          </div>
        </div>
      </div>
      <div className="portfolio-actions">
        {project.liveUrl
          ? <a className="button button-secondary" href={project.liveUrl} target="_blank" rel="noreferrer">View project <ArrowUpRight size={14} /></a>
          : <button className="button button-secondary" type="button" disabled title="No live project link was supplied">View project <ArrowUpRight size={14} /></button>}
        <button className="portfolio-view" type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? 'Hide details' : 'View details'} <ChevronDown size={13} />
        </button>
      </div>
      {expanded && (
        <div className="portfolio-detail">
          <span>{project.type.toUpperCase()} · {project.status.toUpperCase()}</span>
          <p>{project.details}</p>
          {project.plannedTechnologies?.length > 0 && (
            <p><strong>Planned backend integration:</strong> {project.plannedTechnologies.join(', ')}</p>
          )}
        </div>
      )}
    </article>
  )
}
