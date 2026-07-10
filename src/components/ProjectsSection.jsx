import { motion } from "framer-motion"
import { ExternalLink, Globe } from "lucide-react"
import { projects } from "../data/projects"

const projectAlt = {
  agroguardian: "AgroGuardian AI dashboard showing crop diagnosis interface and climate risk assessment — 3rd Place G-Spark Hackathon",
  ajocore: "AjoCore savings platform dashboard with ROSCA cycle management and payout tracking",
  "school-management": "School Management System with class enrollment, exam delivery, and grade computation interface — powers 300 Arundel Learning Center",
}

export default function ProjectsSection() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm mb-2">/projects</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Featured Work
          </h2>
        </motion.div>

        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group mb-16"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 via-accent/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-bg-secondary rounded-xl border border-border overflow-hidden">
              {featured.screenshot && (
                <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <img
                    src={featured.screenshot}
                    alt={projectAlt[featured.id] || `${featured.title} screenshot`}
                    loading="lazy"
                    className="w-full aspect-[2/1] object-cover object-top border-b border-border"
                  />
                </a>
              )}
              <div className="p-6 sm:p-8 md:p-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-accent font-mono text-xs uppercase tracking-widest mb-1">
                      Featured Project
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold">{featured.title}</h3>
                    <p className="text-accent font-medium text-sm mt-1">{featured.tagline}</p>
                  </div>
                  <div className="flex gap-3">
                    {featured.liveUrl && (
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-bg-tertiary hover:bg-accent/20 text-text-secondary hover:text-accent transition-all"
                        aria-label={`View ${featured.title} live`}
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                    {featured.githubUrl && (
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-bg-tertiary hover:bg-accent/20 text-text-secondary hover:text-accent transition-all"
                        aria-label={`View ${featured.title} source`}
                      >
                        <Globe size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-text-secondary leading-relaxed mb-6 max-w-2xl">
                  {featured.description}
                </p>

                <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                  {featured.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="text-accent mt-1 shrink-0">▹</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-accent/10 text-accent border border-accent/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-accent/10 to-transparent rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full bg-bg-secondary rounded-xl border border-border overflow-hidden hover:border-accent/30 transition-all flex flex-col">
                {project.screenshot && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
                    <img
                      src={project.screenshot}
                      alt={projectAlt[project.id] || `${project.title} screenshot`}
                      loading="lazy"
                      className="w-full aspect-video object-cover object-top border-b border-border"
                    />
                  </a>
                )}
                <div className="p-6 flex flex-1 flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold">{project.title}</h3>
                    <div className="flex gap-2 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-secondary hover:text-accent transition-colors"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-secondary hover:text-accent transition-colors"
                        >
                          <Globe size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-accent text-xs font-medium mb-2">{project.tagline}</p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-bg-tertiary text-text-secondary"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-bg-tertiary text-text-secondary">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
