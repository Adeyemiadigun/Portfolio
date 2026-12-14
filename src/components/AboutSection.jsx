import { motion } from "framer-motion"

const specs = [
  { label: "ENGINEER", value: "Adeyemi Mubarak" },
  { label: "BASE", value: "Abeokuta, Nigeria · Remote" },
  { label: "CURRENT", value: "Backend Developer @ Sysbeams" },
  { label: "CORE STACK", value: "C# / .NET 10 · Node.js · TypeScript · React" },
  { label: "SHIPPED", value: "12+ Production, Startup & Hackathon Systems" },
  { label: "STATUS", value: "Open to Backend & Full-Stack Roles", highlight: true },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About"
      className="py-20 sm:py-24 bg-paper-sunken/70 border-b border-rule"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-2">
            05 / Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">About</h2>
        </motion.div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
          {/* Hairline technical spec table — zero nested cards */}
          <dl className="divide-y divide-rule border-y border-rule">
            {specs.map((row) => (
              <div
                key={row.label}
                className="py-3.5 grid grid-cols-[110px_1fr] gap-4 items-baseline"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  {row.label}
                </dt>
                <dd
                  className={`text-sm font-medium ${
                    row.highlight ? "font-mono text-signal" : "text-ink"
                  }`}
                >
                  {row.highlight ? `● ${row.value}` : row.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Editorial engineering narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="space-y-5 text-base sm:text-lg text-ink-muted leading-relaxed"
          >
            <p>
              I build cloud-native, verifiable software with the{" "}
              <strong className="text-ink font-semibold">.NET ecosystem (C#, ASP.NET Core)</strong>{" "}
              and <strong className="text-ink font-semibold">Node.js</strong> on the backend, paired
              with <strong className="text-ink font-semibold">React, TypeScript, and Next.js</strong>{" "}
              on the frontend.
            </p>
            <p>
              Across <strong className="text-ink font-semibold">fintech</strong>,{" "}
              <strong className="text-ink font-semibold">healthtech</strong>,{" "}
              <strong className="text-ink font-semibold">agritech</strong>,{" "}
              <strong className="text-ink font-semibold">edtech</strong>, and{" "}
              <strong className="text-ink font-semibold">developer tools</strong>, I prioritize
              clear relational schemas, deterministic verification, and systems that stay{" "}
              <span className="text-signal font-medium">
                easy for the next engineer to ship on
              </span>
              .
            </p>
            <p>
              From production school and university portals to 48-hour global hackathon builds with
              Team HackForge, I bridge clean architecture (CQRS, DDD, background workers, and
              hardened auth) with sharp, fast interfaces.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
