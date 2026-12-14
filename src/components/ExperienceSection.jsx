import { motion } from "framer-motion"
import { Award, ArrowUpRight, Building2, Rocket } from "lucide-react"
import { experience, certifications } from "../data/projects"

const companyMarks = {
  Sysbeams: { icon: Building2, code: "SB" },
  "Self-Employed & Startups": { icon: Rocket, code: "FS" },
}

export default function ExperienceSection() {
  return (
    <section id="roles" aria-label="Roles" className="py-20 sm:py-24 border-b border-rule">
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
              04 / Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">Roles</h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            Production backend systems, payment APIs, and full-stack product delivery.
          </p>
        </motion.div>

        {/* Hairline experience ledger — no generic rounded-3xl boxes */}
        <div className="divide-y divide-rule border-y border-rule">
          {experience.map((job, i) => {
            const mark = companyMarks[job.company] || { icon: Building2, code: "CO" }
            const MarkIcon = mark.icon
            return (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="py-8 grid lg:grid-cols-[300px_1fr] gap-6 lg:gap-10 items-start"
              >
                <div className="flex items-start gap-3.5">
                  <div className="size-10 rounded-md bg-paper-sunken border border-rule flex items-center justify-center text-signal shrink-0 mt-0.5">
                    <MarkIcon size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-ink">{job.company}</h3>
                    <p className="text-sm font-medium text-signal mt-0.5">{job.role}</p>
                    <p className="font-mono text-xs text-ink-faint mt-2">{job.period}</p>
                    <p className="font-mono text-xs text-ink-faint">{job.location}</p>
                  </div>
                </div>

                <div>
                  <ul className="space-y-2.5 mb-5">
                    {job.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-ink-muted leading-relaxed"
                      >
                        <span className="text-signal mt-1 shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-mono text-xs text-ink-faint">{job.stack.join(" · ")}</p>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Certifications row */}
        <div className="mt-10 pt-2">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-4">
            Certifications
          </p>
          <div className="divide-y divide-rule border-y border-rule">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 hover:bg-paper-raised/40 px-2 -mx-2 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="w-12 h-9 rounded-sm object-cover border border-rule shrink-0"
                    />
                  ) : (
                    <Award size={18} className="text-signal shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-signal transition-colors truncate">
                      {cert.title}
                    </p>
                    <p className="font-mono text-xs text-ink-faint">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted group-hover:text-signal shrink-0">
                  Verify
                  <ArrowUpRight size={13} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
