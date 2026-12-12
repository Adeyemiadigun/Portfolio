import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight, Pause, Play, Trophy, Terminal, Layers } from "lucide-react"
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
      {/* Subtle halftone + radial signal backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 halftone-signal opacity-[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-[520px] rounded-full bg-signal/10 blur-[110px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-[1.18fr_0.82fr] gap-12 lg:gap-10 items-center">
          {/* Left column: Editorial Hero */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-rule bg-paper-raised/85 text-xs font-mono text-ink-muted mb-7"
            >
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-signal" />
              </span>
              Available for backend and full-stack roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display font-bold tracking-[-0.03em] leading-[1.03] text-ink text-[clamp(3rem,8vw,5.6rem)] mb-5"
            >
              Adeyemi
              <br />
              Mubarak<span className="text-signal">.</span>
            </motion.h1>

            {/* Rotating role + pause toggle */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="flex items-center gap-3 mb-6"
            >
              <p className="text-lg sm:text-xl font-medium text-signal min-h-[1.75rem]">
                {heroRoles[roleIndex]}
              </p>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume role rotation" : "Pause role rotation"}
                className="size-7 inline-flex items-center justify-center rounded-full border border-rule bg-paper-raised text-ink-faint hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
              >
                {paused ? <Play size={11} /> : <Pause size={11} />}
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl mb-9"
            >
              I build reliable web platforms, payment APIs, and applied AI tools in{" "}
              <strong className="text-ink font-semibold">C# / .NET</strong>,{" "}
              <strong className="text-ink font-semibold">Node.js</strong>,{" "}
              <strong className="text-ink font-semibold">TypeScript</strong>, and{" "}
              <strong className="text-ink font-semibold">React</strong>. Strong on clean
              architecture, PostgreSQL, and shipping software that holds up in production.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-signal text-signal-ink font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                View work
                <ArrowDownRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-rule-strong bg-paper-raised/90 text-ink font-medium text-sm hover:border-signal hover:text-signal transition-colors"
              >
                Get in touch
              </a>
              <a
                href={contactInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-ink-muted hover:text-signal transition-colors"
              >
                Résumé
                <ArrowUpRight size={15} />
              </a>
            </motion.div>
          </div>

          {/* Right column: Editorial Engineering Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="rounded-3xl border border-rule-strong/60 bg-paper-raised/90 backdrop-blur-md p-6 sm:p-7 shadow-xl"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-rule">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-faint">
                <Terminal size={14} className="text-signal" />
                <span>engineer.profile</span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-signal-soft text-signal">
                Nigeria · Remote
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="rounded-2xl border border-rule bg-paper-sunken/80 p-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
                  12+
                </p>
                <p className="text-xs font-mono text-ink-faint mt-1">Shipped builds</p>
              </div>
              <div className="rounded-2xl border border-rule bg-paper-sunken/80 p-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-signal tabular-nums">
                  4×
                </p>
                <p className="text-xs font-mono text-ink-faint mt-1">Hackathon honoree</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <p className="text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                Recent competition highlights
              </p>
              <button
                type="button"
                onClick={() => onOpenCaseStudy("medloop")}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-rule bg-paper-sunken/50 hover:border-signal/40 transition-colors text-left cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Trophy size={14} className="text-signal shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-signal transition-colors truncate">
                      MedLoop AI
                    </p>
                    <p className="text-xs text-ink-faint truncate">10Alytics Global Hackathon</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-signal shrink-0">6th / 394</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCaseStudy("farmhand")}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-rule bg-paper-sunken/50 hover:border-signal/40 transition-colors text-left cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Trophy size={14} className="text-signal shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-signal transition-colors truncate">
                      FarmHand
                    </p>
                    <p className="text-xs text-ink-faint truncate">DevFest Abeokuta Buildathon</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-signal shrink-0">3rd Place</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCaseStudy("patchsignal")}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-rule bg-paper-sunken/50 hover:border-signal/40 transition-colors text-left cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Layers size={14} className="text-signal shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-signal transition-colors truncate">
                      PatchSignal
                    </p>
                    <p className="text-xs text-ink-faint truncate">Hacktoberfest Hack Day · MLH</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-signal shrink-0">Winner</span>
              </button>
            </div>

            <div className="pt-4 border-t border-rule flex items-center justify-between text-xs font-mono text-ink-faint">
              <span>Backend Dev @ Sysbeams</span>
              <span className="text-ink-muted">Clean Arch · CQRS</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
