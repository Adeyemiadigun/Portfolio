import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { skillMarqueeRow1, skillMarqueeRow2 } from "../data/projects"

const allSkills = [...skillMarqueeRow1, ...skillMarqueeRow2]

function SkillLogo({ skill, size = "md" }) {
  const [failed, setFailed] = useState(false)
  const boxClass = size === "lg" ? "size-11 rounded-xl" : "size-9 rounded-xl"
  const imgClass = size === "lg" ? "size-6" : "size-5"

  return (
    <div
      className={`${boxClass} shrink-0 flex items-center justify-center bg-paper-sunken border border-rule overflow-hidden`}
    >
      {skill.logo && !failed ? (
        <img
          src={skill.logo}
          alt={`${skill.name} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`${imgClass} object-contain ${skill.invertOnDark ? "dark:invert" : ""}`}
        />
      ) : (
        <span className="font-mono text-xs font-bold text-signal">
          {skill.name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  )
}

function SkillChip({ skill, isSelected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(skill.id)}
      className={`shrink-0 flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border transition-all text-left cursor-pointer ${
        isSelected
          ? "bg-paper-tint border-signal text-ink shadow-sm"
          : "bg-paper-raised border-rule text-ink hover:border-rule-strong"
      }`}
    >
      <SkillLogo skill={skill} />
      <div className="pr-1">
        <p className="text-sm font-semibold leading-tight text-ink whitespace-nowrap">
          {skill.name}
        </p>
        <p className="text-[11px] font-mono text-ink-faint whitespace-nowrap mt-0.5">
          {skill.subtitle}
        </p>
      </div>
    </button>
  )
}

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState("dotnet")
  const activeSkill = allSkills.find((s) => s.id === selectedId) || skillMarqueeRow1[0]

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="py-24 sm:py-28 bg-paper-sunken/70 border-b border-rule overflow-hidden"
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
            Core toolkit
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-3">
            Skills
          </h2>
          <p className="text-ink-muted max-w-xl leading-relaxed">
            Tap any logo to inspect where I have shipped it in production, startups, or hackathons.
          </p>
        </motion.div>
      </div>

      {/* Dual-row opposing marquee */}
      <div className="marquee-track marquee-mask space-y-3.5 mb-10">
        <div className="flex gap-3.5 w-max animate-marquee-left">
          {[...skillMarqueeRow1, ...skillMarqueeRow1].map((skill, idx) => (
            <SkillChip
              key={`r1-${skill.id}-${idx}`}
              skill={skill}
              isSelected={selectedId === skill.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>

        <div className="flex gap-3.5 w-max animate-marquee-right">
          {[...skillMarqueeRow2, ...skillMarqueeRow2].map((skill, idx) => (
            <SkillChip
              key={`r2-${skill.id}-${idx}`}
              skill={skill}
              isSelected={selectedId === skill.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </div>

      {/* Live proof panel */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-rule-strong/60 bg-paper-raised p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <SkillLogo skill={activeSkill} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="text-xl sm:text-2xl font-bold text-ink">
                  Shipped with <span className="text-signal">{activeSkill.name}</span>
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-paper-sunken text-ink-faint border border-rule">
                  {activeSkill.subtitle}
                </span>
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {activeSkill.proof}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
            {activeSkill.usedIn.map((proj) => (
              <span
                key={proj}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-signal-soft text-signal border border-signal/25"
              >
                <CheckCircle2 size={12} />
                {proj}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
