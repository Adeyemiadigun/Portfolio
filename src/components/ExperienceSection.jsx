import { motion } from "framer-motion"
import { experience, certifications } from "../data/projects"
import { Award } from "lucide-react"

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-accent font-mono text-sm mb-2">/experience</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Where I've Worked
          </h2>
        </motion.div>

        <div className="max-w-3xl">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative pl-8 border-l-2 border-border"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-bg-primary" />
              <div className="mb-2">
                <h3 className="text-lg font-bold">
                  {job.role}{" "}
                  <span className="text-accent">@ {job.company}</span>
                </h3>
                <p className="text-xs text-text-secondary font-mono">{job.period}</p>
              </div>
              <ul className="space-y-2 mb-8">
                {job.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
                    <span className="text-accent mt-1.5 shrink-0">▹</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 max-w-3xl"
        >
          <h3 className="text-sm font-mono text-accent uppercase tracking-widest mb-6">
            Certifications
          </h3>
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-bg-primary border border-border hover:border-accent/30 transition-all group"
            >
              {cert.image ? (
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="w-14 h-10 rounded object-cover border border-border shrink-0"
                />
              ) : (
                <Award size={20} className="text-accent shrink-0" />
              )}
              <div>
                <p className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                  {cert.title}
                </p>
                <p className="text-xs text-text-secondary">
                  {cert.issuer} — {cert.date}
                </p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
