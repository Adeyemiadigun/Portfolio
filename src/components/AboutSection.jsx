import { motion } from "framer-motion"
import { Code2, Award, Building2, Users } from "lucide-react"

const stats = [
  { icon: Code2, label: "Projects Built", value: "6+" },
  { icon: Award, label: "Hackathon Placement", value: "3rd Place" },
  { icon: Building2, label: "Current Role", value: "Backend Dev @ Sysbeams" },
  { icon: Users, label: "Team Experience", value: "Teams of 7" },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-accent font-mono text-sm mb-2">/about</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-text-secondary leading-relaxed mb-4">
              Full-Stack Developer with expertise in building cloud-native, scalable applications
              using the <span className="text-text-primary font-medium">.NET ecosystem</span> (C#, ASP.NET Core)
              and <span className="text-text-primary font-medium">Node.js</span> on the backend, and{" "}
              <span className="text-text-primary font-medium">React</span>, Tailwind CSS,
              and modern JavaScript frameworks on the frontend.
            </p>
            <p className="text-text-secondary leading-relaxed mb-4">
              I translate complex requirements into secure, high-performing solutions — bridging clean
              UI design with robust backend architecture. I've worked in hackathon, freelance, and
              enterprise team environments.
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              I'm passionate about <span className="text-text-primary font-medium">Clean Architecture</span>,
              Domain-Driven Design, and building systems that are maintainable, testable, and scalable
              from day one.
            </p>
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-text-primary font-medium hover:border-accent hover:text-accent transition-all text-sm"
            >
              Have a project in mind? Let's talk →
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-bg-primary rounded-xl border border-border p-5"
              >
                <stat.icon className="text-accent mb-2" size={20} />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-text-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
