import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon, Search, FileText, ArrowUpRight } from "lucide-react"
import { contactInfo } from "../data/projects"

const links = [
  { label: "Home", href: "#top" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Roles", href: "#roles" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("#top")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: "-38% 0px -54% 0px" }
    )
    for (const link of links) {
      const el = document.querySelector(link.href)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-rule"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-ink hover:opacity-90 transition-opacity"
        >
          AM<span className="text-signal">.</span>
        </a>

        {/* Floating pill dock on desktop */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 rounded-full p-1.5 border border-rule bg-paper-raised/85 backdrop-blur-xl shadow-sm"
        >
          {links.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-signal-soft text-signal"
                    : "text-ink-muted hover:text-ink hover:bg-paper-sunken/70"
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href={contactInfo.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium text-ink-muted hover:text-ink hover:bg-paper-sunken/70 transition-colors"
          >
            Résumé
            <ArrowUpRight size={12} />
          </a>
        </nav>

        {/* Right utilities: Command Palette + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 h-10 px-3.5 rounded-full border border-rule bg-paper-raised/80 text-ink-muted hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
          >
            <Search size={14} />
            <span className="hidden sm:inline text-xs">Search</span>
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-paper-sunken border border-rule text-ink-faint">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center size-10 rounded-full border border-rule bg-paper-raised/80 text-ink-muted hover:text-signal hover:border-rule-strong transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center size-10 rounded-full border border-rule bg-paper-raised/80 text-ink hover:border-rule-strong transition-colors cursor-pointer"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-paper-raised border-b border-rule px-4 sm:px-6 py-4">
          <div className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-signal-soft text-signal"
                      : "text-ink-muted hover:text-ink hover:bg-paper-sunken"
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href={contactInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-signal text-signal-ink text-sm font-semibold"
            >
              <FileText size={15} />
              View Résumé PDF
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
