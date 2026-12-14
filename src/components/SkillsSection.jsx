import { useState } from "react"
import { motion } from "framer-motion"
import { skillMarqueeRow1, skillMarqueeRow2 } from "../data/projects"

const allSkills = [...skillMarqueeRow1, ...skillMarqueeRow2]

function SkillLogo({ skill, size = "md" }) {
  const [failed, setFailed] = useState(false)
  const boxClass = size === "lg" ? "size-11 rounded-md" : "size-8 rounded-sm"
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
        <span className="font-mono text-[11px] font-bold text-signal">
          {skill.name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  )
}

function SkillTile({ skill, isSelected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(skill.id)}
      className={`shrink-0 flex items-center gap-3 px-3.5 py-2.5 rounded-md border transition-colors text-left cursor-pointer ${
        isSelected
          ? "bg-paper-tint border-signal text-ink"
          : "bg-paper-raised border-rule text-ink hover:border-rule-strong"
      }`}
    >
      <SkillLogo skill={skill} />
      <div className="pr-1">
        <p className="font-mono text-xs font-semibold leading-tight text-ink whitespace-nowrap">
          {skill.name}
        </p>
        <p className="font-mono text-[10px] text-ink-faint whitespace-nowrap mt-0.5">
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
      className="py-20 sm:py-24 bg-paper-sunken/70 border-b border-rule overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-2">
              01 / Core Toolkit
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Production Stack
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            Select any technology logo below to inspect the exact systems where it shipped.
          </p>
        </motion.div>
      </div>

      {/* Dual-row opposing marquee with real tech logos */}
      <div className="marquee-track marquee-mask space-y-3 mb-10">
        <div className="flex gap-3 w-max animate-marquee-left">
          {[...skillMarqueeRow1, ...skillMarqueeRow1].map((skill, idx) => (
            <SkillTile
              key={`r1-${skill.id}-${idx}`}
              skill={skill}
              isSelected={selectedId === skill.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>

        <div className="flex gap-3 w-max animate-marquee-right">
          {[...skillMarqueeRow2, ...skillMarqueeRow2].map((skill, idx) => (
            <SkillTile
              key={`r2-${skill.id}-${idx}`}
              skill={skill}
              isSelected={selectedId === skill.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </div>

      {/* Flat architectural spec bar — no generic rounded-3xl box */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-y border-rule py-6 grid lg:grid-cols-[1.25fr_0.75fr] gap-6 items-start">
          <div className="flex items-start gap-4">
            <SkillLogo skill={activeSkill} size="lg" />
            <div>
              <div className="flex flex-wrap items-baseline gap-3 mb-1.5">
                <h3 className="text-lg sm:text-xl font-bold text-ink">
                  Shipped with <span className="text-signal">{activeSkill.name}</span>
                </h3>
                <span className="font-mono text-xs text-ink-faint">
                  // {activeSkill.subtitle}
                </span>
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                {activeSkill.proof}
              </p>
            </div>
          </div>

          <div className="lg:border-l lg:border-rule lg:pl-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-2.5">
              Verified in
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-signal">
              {activeSkill.usedIn.map((proj) => (
                <span key={proj}>→ {proj}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
