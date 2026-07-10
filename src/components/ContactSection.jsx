import { motion } from "framer-motion"
import { Mail, Phone, Globe, MapPin } from "lucide-react"

const contact = [
  { icon: Mail, label: "Email", value: "adeyemiadigun12@gmail.com", href: "mailto:adeyemiadigun12@gmail.com" },
  { icon: Phone, label: "Phone", value: "07088201223", href: "tel:+2347088201223" },
  { icon: Globe, label: "GitHub", value: "github.com/Adeyemiadigun", href: "https://github.com/Adeyemiadigun" },
  { icon: MapPin, label: "Location", value: "Abeokuta, Nigeria" },
]

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto text-center mb-12"
        >
          <p className="text-accent font-mono text-sm mb-2">/contact</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Get In Touch
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            I'm always open to new opportunities, interesting projects, and connecting
            with fellow developers. Feel free to reach out.
          </p>
          <p className="text-text-secondary leading-relaxed mb-4">
            Open to full-time backend and full-stack roles — particularly where .NET, Node.js,
            and React intersect with real-world impact.
          </p>
          <p className="text-text-secondary text-sm">
            3rd Place G-Spark Hackathon · 6+ Projects · Backend Dev @ Sysbeams
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-lg mx-auto space-y-4"
        >
          {contact.map((item) => (
            <a
              key={item.label}
              href={item.href || "#"}
              {...(item.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-4 p-4 rounded-xl bg-bg-secondary border border-border hover:border-accent/30 hover:bg-bg-tertiary transition-all group"
            >
              <item.icon size={20} className="text-accent shrink-0" />
              <div>
                <p className="text-xs text-text-secondary">{item.label}</p>
                <p className="text-sm text-text-primary group-hover:text-accent transition-colors">
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16 pt-8 border-t border-border"
        >
          <p className="text-xs text-text-secondary font-mono">
            Designed & Built by Adeyemi Mubarak © {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
