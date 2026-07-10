import { motion } from "framer-motion"
import { experience } from "../data/projects"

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
      </div>
    </section>
  )
}
