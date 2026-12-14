import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { hackathons } from "../data/projects"

export default function CollaborationsSection({ onOpenCaseStudy }) {
  return (
    <section
      id="hackathons"
      aria-label="Hackathons"
      className="py-20 sm:py-24 bg-paper-sunken/70 border-b border-rule"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-2">
              03 / Competition Record
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">Hackathons</h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            Five builds shipped under strict competition clocks with Team HackForge.
          </p>
        </motion.div>

        <ul className="divide-y divide-rule border-y border-rule">
          {hackathons.map((item, i) => (
            <motion.li
              key={item.projectId}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="py-7 grid lg:grid-cols-[190px_1fr_auto] gap-4 lg:gap-8 items-start hover:bg-paper-raised/40 transition-colors px-2 -mx-2"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-signal leading-none tabular-nums">
                  {item.placement}
                </p>
                <p className="font-mono text-xs text-ink-faint mt-2">{item.date}</p>
              </div>

              <div>
                <p className="font-mono text-xs text-ink-faint uppercase tracking-wider mb-1">
                  {item.event}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-ink mb-1">{item.title}</h3>
                <p className="font-mono text-xs text-ink-faint mb-3">{item.meta}</p>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                  {item.summary}
                </p>
              </div>

              <div className="lg:pt-1">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(item.projectId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-rule-strong font-mono text-xs uppercase tracking-wider text-ink hover:border-signal hover:text-signal transition-colors cursor-pointer whitespace-nowrap"
                >
                  Case Study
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
