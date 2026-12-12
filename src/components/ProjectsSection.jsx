import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Globe, Trophy } from "lucide-react"
import { selectedWork } from "../data/projects"

const folioItems = selectedWork.filter((p) => p.inFolio)
const archiveItems = selectedWork.filter((p) => !p.inFolio)

export default function ProjectsSection({ onOpenCaseStudy }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = folioItems[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + folioItems.length) % folioItems.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % folioItems.length)
  }

  return (
    <section id="work" aria-label="Selected work" className="py-24 sm:py-28 border-b border-rule">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Counter & Prev/Next controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-2">
              Featured builds
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-3">
              Selected work
            </h2>
            <p className="text-ink-muted max-w-xl leading-relaxed">
              Production platforms, startup builds, and hackathon winners. Flip through the folio or
              open any build for its full architecture case study.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-sm text-ink-faint tabular-nums mr-1">
              {String(activeIndex + 1).padStart(2, "0")} / {String(folioItems.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="size-11 inline-flex items-center justify-center rounded-full border border-rule-strong bg-paper-raised text-ink hover:border-signal hover:text-signal transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="size-11 inline-flex items-center justify-center rounded-full bg-signal text-signal-ink hover:opacity-90 transition-opacity cursor-pointer"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Stacked editorial folio card */}
        <div className="relative mb-7">
          {/* Subtle stacked deck layers */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-5 -bottom-3 h-8 rounded-b-3xl border border-rule bg-paper-sunken/80 -z-10"
          />

          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-rule-strong/60 bg-paper-raised overflow-hidden shadow-xl grid lg:grid-cols-[1.15fr_0.85fr]"
            >
              {/* Left visual panel: Browser-framed Screenshot OR Architectural Metric Blueprint */}
              <div className="relative bg-paper-sunken border-b lg:border-b-0 lg:border-r border-rule flex flex-col justify-center overflow-hidden">
                {current.screenshot ? (
                  <div className="relative p-4 sm:p-6 lg:p-7 flex flex-col justify-center h-full">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 halftone-signal opacity-[0.07]"
                    />
                    <div className="relative rounded-2xl overflow-hidden border border-rule-strong/60 bg-paper shadow-lg">
                      {/* Minimal dev browser chrome */}
                      <div className="flex items-center gap-2 px-3.5 py-2 border-b border-rule bg-paper-raised/95">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2.5 rounded-full bg-rule-strong" />
                          <span className="size-2.5 rounded-full bg-rule-strong" />
                          <span className="size-2.5 rounded-full bg-signal/70" />
                        </div>
                        <span className="ml-2 text-[11px] font-mono text-ink-faint truncate">
                          {current.liveUrl
                            ? current.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                            : current.title.toLowerCase()}
                        </span>
                      </div>
                      <div className="aspect-[16/9] w-full bg-paper-sunken overflow-hidden">
                        <img
                          src={current.screenshot}
                          alt={`${current.title} interface preview`}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex-1 p-7 sm:p-10 flex flex-col justify-between">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 halftone-signal opacity-[0.09]"
                    />
                    <div className="relative flex items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-wider text-signal">
                        {current.domain}
                      </span>
                      <span className="font-mono text-xs text-ink-faint">
                        {String(activeIndex + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative my-8">
                      <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
                        {current.title}
                      </p>
                      <p className="text-sm text-ink-muted max-w-md">{current.tagline}</p>
                    </div>

                    {current.metrics && (
                      <div className="relative grid grid-cols-3 gap-3">
                        {current.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl border border-rule bg-paper-raised/90 p-3.5"
                          >
                            <p className="font-display text-base sm:text-lg font-bold text-ink tabular-nums">
                              {m.value}
                            </p>
                            <p className="text-[10px] font-mono text-ink-faint mt-0.5">{m.label}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right narrative & action panel */}
              <div className="p-6 sm:p-8 lg:p-9 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-signal-soft text-signal border border-signal/25">
                    {current.category}
                  </span>
                  <span className="text-xs font-mono text-ink-faint">{current.context}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
                  {current.title}
                </h3>

                {current.award && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-signal mb-4">
                    <Trophy size={13} />
                    {current.award}
                  </p>
                )}

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
                  {current.summary}
                </p>

                <ul className="flex flex-wrap gap-1.5 mb-7">
                  {current.tech.slice(0, 6).map((t) => (
                    <li
                      key={t}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-paper-sunken text-ink-muted border border-rule"
                    >
                      {t}
                    </li>
                  ))}
                  {current.tech.length > 6 && (
                    <li className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-paper-sunken text-ink-faint border border-rule">
                      +{current.tech.length - 6}
                    </li>
                  )}
                </ul>

                <div className="flex flex-wrap items-center gap-3 mt-auto pt-5 border-t border-rule">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(current.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-signal text-signal-ink text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Open case study
                    <ArrowUpRight size={14} />
                  </button>

                  {current.liveUrl && (
                    <a
                      href={current.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-rule-strong bg-paper-sunken/70 text-ink text-xs font-medium hover:border-signal hover:text-signal transition-colors"
                    >
                      Live site
                      <ExternalLink size={13} />
                    </a>
                  )}

                  {current.githubUrl && (
                    <a
                      href={current.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${current.title} source repository`}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-ink-muted hover:text-signal transition-colors"
                    >
                      <Globe size={14} />
                      Repo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Selector strip */}
        <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Select project">
          {folioItems.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-signal-soft text-signal border-signal/40"
                    : "bg-paper-raised text-ink-muted border-rule hover:border-rule-strong hover:text-ink"
                }`}
              >
                {item.title}
              </button>
            )
          })}
        </div>

        {/* Additional shipped builds strip */}
        <div className="pt-8 border-t border-rule">
          <p className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-4">
            More shipped systems & team builds
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {archiveItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenCaseStudy(item.id)}
                className="group rounded-2xl border border-rule bg-paper-raised/80 hover:border-signal/40 p-4 text-left transition-colors cursor-pointer flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-mono text-signal">{item.category}</span>
                  <ArrowUpRight
                    size={14}
                    className="text-ink-faint group-hover:text-signal transition-colors"
                  />
                </div>
                <h4 className="font-display text-base font-bold text-ink group-hover:text-signal transition-colors mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                  {item.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
