import { useEffect, useState } from 'react'
import {
  AUTOMATION_FILTERS,
  AUTOMATION_PROJECTS,
} from '../data/automationProjects'

function AutomationModal({ project, initialTab, onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const images = project.images || []
  const currentImage = images[activeImageIdx] || null
  const formattedJson = project.workflowJson
    ? JSON.stringify(project.workflowJson, null, 2)
    : ''

  const handleCopyJson = async () => {
    if (!formattedJson) return
    try {
      await navigator.clipboard.writeText(formattedJson)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleDownloadJson = () => {
    if (!formattedJson) return
    const blob = new Blob([formattedJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = project.workflowFilename || `${project.id}-workflow.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length)
  }

  return (
    <div
      className="auto-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auto-modal-title"
      onClick={onClose}
    >
      <div className="auto-modal" onClick={(e) => e.stopPropagation()}>
        <div className="auto-modal-header">
          <div>
            <span className="auto-badge">{project.badge}</span>
            <h2 id="auto-modal-title" className="auto-modal-title">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            className="auto-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="auto-pipeline-box">
          <span className="auto-pipeline-label">Pipeline Architecture</span>
          <div className="auto-pipeline-flow">
            {project.pipeline.map((step, idx) => (
              <div className="auto-pipeline-step-wrap" key={step}>
                <span className="auto-pipeline-step">{step}</span>
                {idx < project.pipeline.length - 1 && (
                  <span className="auto-pipeline-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="auto-modal-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            className={`auto-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview &amp; Gallery ({images.length})
          </button>
          {project.workflowJson && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'json'}
              className={`auto-tab-btn ${activeTab === 'json' ? 'active' : ''}`}
              onClick={() => setActiveTab('json')}
            >
              Workflow JSON
            </button>
          )}
        </div>

        {activeTab === 'overview' ? (
          <div className="auto-modal-body">
            {images.length > 0 ? (
              <div className="auto-gallery">
                <div className="auto-gallery-stage">
                  <img
                    src={currentImage.src}
                    alt={currentImage.caption}
                    className="auto-gallery-img"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="auto-gallery-nav prev"
                        onClick={handlePrevImage}
                        aria-label="Previous screenshot"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        className="auto-gallery-nav next"
                        onClick={handleNextImage}
                        aria-label="Next screenshot"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                <div className="auto-gallery-caption">
                  <span>{currentImage.caption}</span>
                  <span className="auto-gallery-counter">
                    {activeImageIdx + 1} / {images.length}
                  </span>
                </div>

                {images.length > 1 && (
                  <div className="auto-thumbs">
                    {images.map((img, idx) => (
                      <button
                        type="button"
                        key={img.filename}
                        className={`auto-thumb-btn ${
                          idx === activeImageIdx ? 'active' : ''
                        }`}
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View screenshot ${idx + 1}: ${img.caption}`}
                      >
                        <img src={img.src} alt="" className="auto-thumb-img" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="auto-empty-media">
                No workflow screenshots available for this project.
              </div>
            )}

            <div className="auto-highlights-box">
              <h3>Key Engineering Notes</h3>
              <ul className="project-features">
                {project.highlights.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="auto-modal-body">
            <div className="auto-json-toolbar">
              <span className="auto-json-notice">
                Sanitized n8n export (tokens, chat IDs, credential IDs, and
                personal emails redacted)
              </span>
              <div className="auto-json-actions">
                <button
                  type="button"
                  className="project-link-btn"
                  onClick={handleCopyJson}
                >
                  {copied ? 'Copied!' : 'Copy JSON'}
                </button>
                <button
                  type="button"
                  className="project-link-btn auto-btn-accent"
                  onClick={handleDownloadJson}
                >
                  Download JSON
                </button>
              </div>
            </div>
            <pre className="auto-json-viewer">
              <code>{formattedJson}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

function AutomationProjects() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [modalState, setModalState] = useState(null)

  const filteredProjects =
    selectedFilter === 'All'
      ? AUTOMATION_PROJECTS
      : AUTOMATION_PROJECTS.filter((project) =>
          project.categories.includes(selectedFilter)
        )

  const openModal = (project, tab = 'overview') => {
    setModalState({ project, tab })
  }

  return (
    <section
      id="automation-projects"
      className="automation-section"
      aria-labelledby="automation-heading"
    >
      <div className="page-header">
        <span className="eyebrow-pill">Workflows &amp; AI</span>
        <h2 id="automation-heading" className="page-title">
          Automation Projects
        </h2>
        <p className="page-subtitle">
          End-to-end n8n workflows combining AI agents, scheduling, APIs, and
          messaging bots.
        </p>
      </div>

      <div className="auto-filter-row" role="group" aria-label="Filter automations">
        {AUTOMATION_FILTERS.map((filter) => (
          <button
            type="button"
            key={filter}
            className={`auto-filter-chip ${
              selectedFilter === filter ? 'active' : ''
            }`}
            onClick={() => setSelectedFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="automation-grid">
        {filteredProjects.map((project) => {
          const previewImage = project.images?.[0] || null
          return (
            <article
              className="auto-card"
              key={project.id}
              style={{ '--card-shadow': project.accentColor }}
            >
              <div className="auto-card-media">
                {previewImage ? (
                  <img
                    src={previewImage.src}
                    alt={`${project.title} workflow preview`}
                    className="auto-card-img"
                  />
                ) : (
                  <div className="auto-card-fallback">
                    <span>n8n Workflow Preview</span>
                  </div>
                )}
                {project.images.length > 0 && (
                  <span className="auto-media-count">
                    {project.images.length} screenshots
                  </span>
                )}
              </div>

              <div className="auto-card-content">
                <span className="auto-badge">{project.badge}</span>
                <h3 className="auto-card-title">{project.title}</h3>
                <p className="auto-card-summary">{project.summary}</p>

                <div className="tech-stack">
                  {project.tech.map((node) => (
                    <span className="tech-chip" key={node}>
                      {node}
                    </span>
                  ))}
                </div>

                <div className="auto-card-actions">
                  <button
                    type="button"
                    className="project-link-btn auto-btn-accent"
                    onClick={() => openModal(project, 'overview')}
                  >
                    Workflow Details
                  </button>
                  {project.workflowJson && (
                    <button
                      type="button"
                      className="project-link-btn"
                      onClick={() => openModal(project, 'json')}
                    >
                      View JSON
                    </button>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {modalState && (
        <AutomationModal
          key={`${modalState.project.id}-${modalState.tab}`}
          project={modalState.project}
          initialTab={modalState.tab}
          onClose={() => setModalState(null)}
        />
      )}
    </section>
  )
}

export default AutomationProjects
