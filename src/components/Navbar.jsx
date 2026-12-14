import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon, Search, ArrowUpRight } from "lucide-react"
import { contactInfo } from "../data/projects"

const links = [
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
    const onScroll = () => setScrolled(window.scrollY > 16)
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
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md border-rule"
          : "bg-paper border-rule/60"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-ink hover:opacity-85 transition-opacity"
        >
          AM<span className="text-signal">.</span>
          <span className="hidden sm:inline font-mono text-[11px] font-normal text-ink-faint ml-2.5">
            /dev
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {links.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`font-mono text-xs transition-colors ${
                  isActive ? "text-signal" : "text-ink-muted hover:text-ink"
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
            className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted hover:text-signal transition-colors"
          >
            Résumé
            <ArrowUpRight size={12} />
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-rule bg-paper-sunken/70 text-ink-muted hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
          >
            <Search size={13} />
            <span className="hidden sm:inline font-mono text-xs">Jump</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded-sm bg-paper border border-rule text-ink-faint">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center size-9 rounded-md border border-rule bg-paper-sunken/70 text-ink-muted hover:text-signal hover:border-rule-strong transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center size-9 rounded-md border border-rule bg-paper-sunken/70 text-ink hover:border-rule-strong transition-colors cursor-pointer"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-paper-raised border-b border-rule px-4 sm:px-6 py-4">
          <div className="flex flex-col divide-y divide-rule">
            {links.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-2.5 font-mono text-sm transition-colors ${
                    isActive ? "text-signal" : "text-ink-muted hover:text-ink"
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
              className="pt-3 inline-flex items-center gap-1.5 font-mono text-sm text-signal"
            >
              Open Résumé PDF
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
