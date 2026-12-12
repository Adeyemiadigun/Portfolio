import { motion } from "framer-motion"

const stats = [
  { value: "2+", label: "Years building" },
  { value: "12+", label: "Shipped builds" },
  { value: "04", label: "Hackathon awards" },
  { value: "Open", label: "Mon to Fri", accent: true },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About"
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
            Background
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink">About</h2>
        </motion.div>

        <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-8 lg:gap-12 items-start">
          {/* Left profile & stat card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-3xl border border-rule bg-paper-raised p-7"
          >
            <div className="flex items-center gap-4 pb-6 mb-6 border-b border-rule">
              <div className="size-14 rounded-2xl bg-signal-soft border border-signal/35 flex items-center justify-center font-display text-xl font-bold text-signal shrink-0">
                AM
              </div>
              <div>
                <p className="font-display text-lg font-bold text-ink">Adeyemi Mubarak</p>
                <p className="text-xs font-mono text-ink-faint mt-0.5">
                  Full-Stack Software Engineer · Nigeria
                </p>
                <p className="text-xs text-ink-muted mt-0.5">Backend Dev @ Sysbeams</p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-rule bg-paper-sunken/70 p-4"
                >
                  <dd
                    className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${
                      stat.accent ? "text-signal" : "text-ink"
                    }`}
                  >
                    {stat.accent ? `• ${stat.value}` : stat.value}
                  </dd>
                  <dt className="text-xs font-mono text-ink-faint mt-1">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right editorial narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="space-y-5 text-base sm:text-lg text-ink-muted leading-relaxed"
          >
            <p>
              I am a full-stack engineer focused on building cloud-native, reliable software with
              the <strong className="text-ink font-semibold">.NET ecosystem (C#, ASP.NET Core)</strong>{" "}
              and <strong className="text-ink font-semibold">Node.js</strong> on the backend, paired
              with <strong className="text-ink font-semibold">React, TypeScript, and Next.js</strong>{" "}
              on the frontend.
            </p>
            <p>
              Across <strong className="text-ink font-semibold">fintech</strong>,{" "}
              <strong className="text-ink font-semibold">healthtech</strong>,{" "}
              <strong className="text-ink font-semibold">agritech</strong>,{" "}
              <strong className="text-ink font-semibold">edtech</strong>, and{" "}
              <strong className="text-ink font-semibold">developer tools</strong>, I care about
              clear data models, deterministic verification, and systems that stay{" "}
              <span className="text-signal font-medium">
                easy for the next engineer to ship on
              </span>
              .
            </p>
            <p>
              From production school and university portals to 48-hour global hackathon builds with
              Team HackForge, I bridge clean architecture (CQRS, DDD, background workers, and
              hardened auth) with fast, intentional user interfaces.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
