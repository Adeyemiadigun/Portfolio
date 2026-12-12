import { motion } from "framer-motion"
import { Award, ArrowUpRight, Building2, Rocket } from "lucide-react"
import { experience, certifications } from "../data/projects"

const companyMarks = {
  Sysbeams: { icon: Building2, initials: "SB" },
  "Self-Employed & Startups": { icon: Rocket, initials: "AM" },
}

export default function ExperienceSection() {
  return (
    <section id="roles" aria-label="Roles" className="py-24 sm:py-28 border-b border-rule">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-2">
            Experience
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-3">
            Roles
          </h2>
          <p className="text-ink-muted max-w-2xl leading-relaxed">
            Engineering positions building production APIs, payment integrations, and full-stack
            platforms for real organizations.
          </p>
        </motion.div>

        <div className="space-y-6">
          {experience.map((job, i) => {
            const mark = companyMarks[job.company] || { icon: Building2, initials: "CO" }
            const MarkIcon = mark.icon
            return (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-3xl border border-rule bg-paper-raised/90 p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5 pb-5 border-b border-rule">
                  <div className="flex items-center gap-3.5">
                    <div className="size-12 rounded-2xl bg-signal-soft border border-signal/30 flex items-center justify-center text-signal shrink-0">
                      <MarkIcon size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-ink">{job.company}</h3>
                      <p className="text-sm font-medium text-signal mt-0.5">{job.role}</p>
                    </div>
                  </div>
                  <div className="sm:text-right font-mono text-xs text-ink-faint">
                    <p className="text-ink-muted">{job.period}</p>
                    <p className="mt-0.5">{job.location}</p>
                  </div>
                </div>

              <ul className="space-y-3 mb-6">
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

              <div className="flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-paper-sunken text-ink-muted border border-rule"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              </motion.article>
            )
          })}
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <p className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-4">
            Certifications
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-paper-raised border border-rule hover:border-signal/40 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="w-14 h-10 rounded-lg object-cover border border-rule shrink-0"
                    />
                  ) : (
                    <Award size={20} className="text-signal shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-signal transition-colors truncate">
                      {cert.title}
                    </p>
                    <p className="text-xs font-mono text-ink-faint">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-ink-faint group-hover:text-signal shrink-0 transition-colors"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
