import { useEffect } from "react"
import { X, ArrowLeft, ArrowRight, ExternalLink, Globe, Trophy } from "lucide-react"
import { selectedWork } from "../data/projects"

export default function CaseStudyModal({ projectId, onClose, onSelectProject }) {
  const index = selectedWork.findIndex((p) => p.id === projectId)
  const project = index >= 0 ? selectedWork[index] : null

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") {
        const prev = selectedWork[(index - 1 + selectedWork.length) % selectedWork.length]
        onSelectProject(prev.id)
      }
      if (e.key === "ArrowRight") {
        const next = selectedWork[(index + 1) % selectedWork.length]
        onSelectProject(next.id)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [project, index, onClose, onSelectProject])

  if (!project) return null

  const handlePrev = () => {
    const prev = selectedWork[(index - 1 + selectedWork.length) % selectedWork.length]
    onSelectProject(prev.id)
  }

  const handleNext = () => {
    const next = selectedWork[(index + 1) % selectedWork.length]
    onSelectProject(next.id)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl border border-rule-strong bg-paper-raised shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-rule bg-paper-sunken/60">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-signal-soft text-signal border border-signal/25 shrink-0">
              {project.category}
            </span>
            <span className="text-xs font-mono text-ink-faint truncate">{project.context}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case study"
              className="size-8 inline-flex items-center justify-center rounded-full border border-rule text-ink-muted hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
            </button>
            <span className="font-mono text-[11px] text-ink-faint px-1 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(selectedWork.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case study"
              className="size-8 inline-flex items-center justify-center rounded-full border border-rule text-ink-muted hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
            >
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ml-1 size-8 inline-flex items-center justify-center rounded-full border border-rule text-ink-muted hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          <div>
            {project.award && (
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-signal mb-2">
                <Trophy size={13} />
                {project.award}
              </div>
            )}
            <h2 id="case-study-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1.5">{project.tagline}</p>
          </div>

          {project.screenshot && (
            <div className="rounded-2xl overflow-hidden border border-rule-strong/60 bg-paper-sunken">
              <div className="flex items-center gap-2 px-3.5 py-2 border-b border-rule bg-paper-raised/95">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-rule-strong" />
                  <span className="size-2.5 rounded-full bg-rule-strong" />
                  <span className="size-2.5 rounded-full bg-signal/70" />
                </div>
                <span className="ml-2 text-[11px] font-mono text-ink-faint truncate">
                  {project.liveUrl
                    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                    : project.title.toLowerCase()}
                </span>
              </div>
              <div className="aspect-[16/9] w-full bg-paper-sunken overflow-hidden">
                <img
                  src={project.screenshot}
                  alt={`${project.title} interface preview`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          )}

          {/* Metrics strip */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-rule bg-paper-sunken/70 p-4"
                >
                  <p className="font-display text-lg sm:text-xl font-bold text-ink tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-[11px] font-mono text-ink-faint mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Overview */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-signal">01 · Overview</p>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">{project.summary}</p>
          </div>

          {/* Architecture */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-signal">
              02 · System Architecture
            </p>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {project.architecture}
            </p>
          </div>

          {/* Engineering highlights */}
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-signal">
              03 · Key Engineering Highlights
            </p>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-muted leading-relaxed"
                >
                  <span className="text-signal mt-1 shrink-0">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-signal">04 · Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-paper-sunken text-ink-muted border border-rule"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="px-6 py-4 border-t border-rule bg-paper-sunken/60 flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-signal text-signal-ink text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Live site
              <ExternalLink size={13} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rule-strong bg-paper-raised text-ink text-xs font-medium hover:border-signal hover:text-signal transition-colors"
            >
              <Globe size={13} />
              Source repository
            </a>
          )}
          {project.extraLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rule bg-paper-raised text-ink-muted text-xs font-medium hover:text-signal hover:border-signal/40 transition-colors"
            >
              {link.label}
              <ExternalLink size={12} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
