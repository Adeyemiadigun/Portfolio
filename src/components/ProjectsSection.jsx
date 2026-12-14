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
    <section id="work" aria-label="Selected work" className="py-20 sm:py-24 border-b border-rule">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-2">
              02 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
              Shipped Systems
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-xl">
              Production platforms, startup architectures, and hackathon builds. Open any build for
              its full engineering breakdown.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs text-ink-faint tabular-nums mr-2">
              {String(activeIndex + 1).padStart(2, "0")} / {String(folioItems.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="size-10 inline-flex items-center justify-center rounded-md border border-rule-strong bg-paper-raised text-ink hover:border-signal hover:text-signal transition-colors cursor-pointer"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="size-10 inline-flex items-center justify-center rounded-md bg-signal text-signal-ink hover:opacity-90 transition-opacity cursor-pointer"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Sharp architectural folio showcase */}
        <div className="mb-6">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-md border border-rule-strong/70 bg-paper-raised overflow-hidden grid lg:grid-cols-[1.18fr_0.82fr]"
            >
              {/* Left: Browser-framed 16:9 zero-crop preview */}
              <div className="relative bg-paper-sunken border-b lg:border-b-0 lg:border-r border-rule flex flex-col justify-center overflow-hidden">
                {current.screenshot ? (
                  <div className="relative p-4 sm:p-6 flex flex-col justify-center h-full">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 halftone-signal opacity-[0.06]"
                    />
                    <div className="relative rounded-md overflow-hidden border border-rule-strong/70 bg-paper">
                      <div className="flex items-center gap-2 px-3 py-2 border-b border-rule bg-paper-raised">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-rule-strong" />
                          <span className="size-2 rounded-full bg-rule-strong" />
                          <span className="size-2 rounded-full bg-signal/80" />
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
                      className="pointer-events-none absolute inset-0 halftone-signal opacity-[0.08]"
                    />
                    <div className="relative flex items-center justify-between gap-3 font-mono text-xs">
                      <span className="text-signal">{current.domain}</span>
                      <span className="text-ink-faint">
                        {String(activeIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="relative my-8">
                      <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
                        {current.title}
                      </p>
                      <p className="text-sm text-ink-muted max-w-md">{current.tagline}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Clean spec sheet */}
              <div className="p-6 sm:p-8 flex flex-col">
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-rule font-mono text-xs">
                  <span className="text-signal uppercase">{current.category}</span>
                  <span className="text-ink-faint truncate">{current.context}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
                  {current.title}
                </h3>

                {current.award && (
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-signal mb-4">
                    <Trophy size={13} />
                    {current.award}
                  </p>
                )}

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
                  {current.summary}
                </p>

                <p className="font-mono text-xs text-ink-faint leading-relaxed mb-7">
                  {current.tech.join(" · ")}
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-auto pt-5 border-t border-rule">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(current.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-signal text-signal-ink font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    Case Study
                    <ArrowUpRight size={14} />
                  </button>

                  {current.liveUrl && (
                    <a
                      href={current.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-rule-strong text-ink font-mono text-xs uppercase tracking-wider hover:border-signal hover:text-signal transition-colors whitespace-nowrap"
                    >
                      Live
                      <ExternalLink size={12} />
                    </a>
                  )}

                  {current.githubUrl && (
                    <a
                      href={current.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${current.title} source repository`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-2.5 font-mono text-xs text-ink-muted hover:text-signal transition-colors"
                    >
                      <Globe size={13} />
                      Repo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Selector strip */}
        <div
          className="flex flex-wrap gap-1.5 mb-14"
          role="tablist"
          aria-label="Select project"
        >
          {folioItems.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-signal-soft text-signal border-signal/50"
                    : "bg-transparent text-ink-muted border-rule hover:border-rule-strong hover:text-ink"
                }`}
              >
                {String(idx + 1).padStart(2, "0")} {item.title}
              </button>
            )
          })}
        </div>

        {/* Hairline archive index — no generic cards */}
        <div className="border-t border-rule pt-8">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-5">
            Archive / Additional Systems
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-6">
            {archiveItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenCaseStudy(item.id)}
                className="group py-4 sm:py-0 sm:border-t sm:border-rule sm:pt-4 text-left transition-colors cursor-pointer flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[11px] uppercase text-signal">
                    {item.category}
                  </span>
                  <ArrowUpRight
                    size={13}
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
