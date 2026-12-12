import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { hackathons } from "../data/projects"

export default function CollaborationsSection({ onOpenCaseStudy }) {
  return (
    <section
      id="hackathons"
      aria-label="Hackathons"
      className="py-24 sm:py-28 bg-paper-sunken/70 border-b border-rule"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-2">
            Competition record
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-3">
            Hackathons
          </h2>
          <p className="text-ink-muted max-w-2xl leading-relaxed">
            Five builds shipped under tight competition clocks — from global finalists to category
            wins and podium finishes with Team HackForge.
          </p>
        </motion.div>

        <ul className="divide-y divide-rule border-t border-b border-rule">
          {hackathons.map((item, i) => (
            <motion.li
              key={item.projectId}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="py-8 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-2xl hover:bg-paper-raised/60 transition-colors grid lg:grid-cols-[200px_1fr_auto] gap-5 lg:gap-8 items-start"
            >
              {/* Left rank & date column */}
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-signal leading-none tabular-nums">
                  {item.placement}
                </p>
                <p className="font-mono text-xs text-ink-faint mt-2">{item.date}</p>
              </div>

              {/* Center editorial details */}
              <div>
                <p className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-paper-raised border border-rule text-ink-muted mb-2.5">
                  {item.event}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-ink mb-1">{item.title}</h3>
                <p className="text-xs font-mono text-ink-faint mb-3">{item.meta}</p>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                  {item.summary}
                </p>
              </div>

              {/* Right CTA */}
              <div className="lg:pt-1">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(item.projectId)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rule-strong bg-paper-raised text-xs font-medium text-ink hover:border-signal hover:text-signal transition-colors cursor-pointer whitespace-nowrap"
                >
                  Read case study
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
