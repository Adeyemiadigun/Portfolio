import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import SkillsSection from "./components/SkillsSection"
import ProjectsSection from "./components/ProjectsSection"
import CollaborationsSection from "./components/CollaborationsSection"
import ExperienceSection from "./components/ExperienceSection"
import AboutSection from "./components/AboutSection"
import ContactSection from "./components/ContactSection"
import CommandPalette from "./components/CommandPalette"
import CaseStudyModal from "./components/CaseStudyModal"

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("am-theme")
      return saved === "light" || saved === "dark" ? saved : "dark"
    } catch {
      return "dark"
    }
  })

  const [paletteOpen, setPaletteOpen] = useState(false)
  const [activeCaseStudy, setActiveCaseStudy] = useState(null)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.classList.toggle("light", theme === "light")
    root.setAttribute("data-theme", theme)
    try {
      localStorage.setItem("am-theme", theme)
    } catch {
      // Ignore storage failures
    }
  }, [theme])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"))

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-signal focus:text-signal-ink focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <HeroSection onOpenCaseStudy={setActiveCaseStudy} />
        <SkillsSection />
        <ProjectsSection onOpenCaseStudy={setActiveCaseStudy} />
        <CollaborationsSection onOpenCaseStudy={setActiveCaseStudy} />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCaseStudy={setActiveCaseStudy}
      />

      <CaseStudyModal
        projectId={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onSelectProject={setActiveCaseStudy}
      />
    </div>
  )
}
