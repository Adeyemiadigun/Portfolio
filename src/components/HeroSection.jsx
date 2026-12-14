import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight, Pause, Play } from "lucide-react"
import { heroRoles, contactInfo } from "../data/projects"

export default function HeroSection({ onOpenCaseStudy }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section
      id="top"
      aria-label="Adeyemi Mubarak"
      className="relative overflow-hidden border-b border-rule"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 halftone-signal opacity-[0.06]"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-14 sm:pb-16">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 font-mono text-xs text-ink-muted mb-8"
          >
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-signal" />
            </span>
            <span>AVAILABLE FOR BACKEND &amp; FULL-STACK ROLES</span>
            <span className="hidden sm:inline text-rule-strong">·</span>
            <span className="hidden sm:inline text-ink-faint">ABEOKUTA, NG / REMOTE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-ink text-[clamp(2.85rem,7.5vw,5.4rem)] mb-6"
          >
            ADEYEMI MUBARAK<span className="text-signal">.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex items-center gap-3 mb-7"
          >
            <p className="font-mono text-base sm:text-lg text-signal">
              <span className="text-ink-faint mr-2">&gt;</span>
              {heroRoles[roleIndex]}
            </p>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume role rotation" : "Pause role rotation"}
              className="size-6 inline-flex items-center justify-center rounded-sm border border-rule text-ink-faint hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
            >
              {paused ? <Play size={10} /> : <Pause size={10} />}
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl mb-10"
          >
            I architect production backends, payment APIs, and applied AI tools in{" "}
            <strong className="text-ink font-semibold">C# / .NET</strong>,{" "}
            <strong className="text-ink font-semibold">Node.js</strong>,{" "}
            <strong className="text-ink font-semibold">TypeScript</strong>, and{" "}
            <strong className="text-ink font-semibold">React</strong> — built on clean
            architecture, PostgreSQL, and verifiable systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-signal text-signal-ink font-mono font-semibold text-xs uppercase tracking-wider hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              View Work
              <ArrowDownRight size={15} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-rule-strong text-ink font-mono font-medium text-xs uppercase tracking-wider hover:border-signal hover:text-signal active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Get in Touch
            </a>
            <a
              href={contactInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-3 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-signal transition-colors whitespace-nowrap"
            >
              Résumé
              <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </div>

        {/* Hairline architectural telemetry strip — zero nested boxes */}
        <div className="mt-16 pt-8 border-t border-rule grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 lg:divide-x divide-rule">
          <div className="lg:pr-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
              01 / Shipped
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
              12+ Systems
            </p>
            <p className="text-xs text-ink-muted mt-1">Production, startup &amp; hackathon</p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCaseStudy("medloop")}
            className="text-left lg:px-6 group cursor-pointer"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
              02 / 10Alytics Global
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-signal tabular-nums group-hover:underline">
              6th / 394
            </p>
            <p className="text-xs text-ink-muted mt-1">MedLoop AI · Top 11 Finalist</p>
          </button>

          <button
            type="button"
            onClick={() => onOpenCaseStudy("farmhand")}
            className="text-left lg:px-6 group cursor-pointer"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
              03 / Competition Wins
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums group-hover:text-signal transition-colors">
              4× Honoree
            </p>
            <p className="text-xs text-ink-muted mt-1">DevFest · MLH · G-SPARK</p>
          </button>

          <div className="lg:pl-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
              04 / Current Role
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink">Sysbeams</p>
            <p className="text-xs text-ink-muted mt-1">Backend Engineer · .NET / CQRS</p>
          </div>
        </div>
      </div>
    </section>
  )
}
