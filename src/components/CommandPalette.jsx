import { useState, useEffect, useRef } from "react"
import { Search, ArrowRight, Sun, Moon, Copy, Check, FileText, X, FolderGit2 } from "lucide-react"
import { selectedWork, contactInfo } from "../data/projects"

const sections = [
  { id: "sec-top", label: "Home", href: "#top", hint: "Section" },
  { id: "sec-skills", label: "Skills & Proof", href: "#skills", hint: "Section" },
  { id: "sec-work", label: "Selected Work", href: "#work", hint: "Section" },
  { id: "sec-hackathons", label: "Hackathons", href: "#hackathons", hint: "Section" },
  { id: "sec-roles", label: "Experience & Roles", href: "#roles", hint: "Section" },
  { id: "sec-about", label: "About", href: "#about", hint: "Section" },
  { id: "sec-contact", label: "Contact", href: "#contact", hint: "Section" },
]

export default function CommandPalette({ open, onClose, theme, onToggleTheme, onOpenCaseStudy }) {
  const [query, setQuery] = useState("")
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery("")
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const q = query.trim().toLowerCase()

  const filteredSections = sections.filter((s) => s.label.toLowerCase().includes(q))
  const filteredProjects = selectedWork.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
  )

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback ignored
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-rule-strong bg-paper-raised shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-rule">
          <Search size={16} className="text-ink-faint shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or action..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-lg text-ink-faint hover:text-ink hover:bg-paper-sunken cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-4">
          {/* Quick Actions */}
          {(!q || "toggle theme copy email resume cv".includes(q)) && (
            <div>
              <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                Actions
              </p>
              <button
                type="button"
                onClick={() => {
                  onToggleTheme()
                  onClose()
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-ink-muted hover:text-ink hover:bg-paper-sunken transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  {theme === "dark" ? <Sun size={15} className="text-signal" /> : <Moon size={15} className="text-signal" />}
                  Switch to {theme === "dark" ? "light" : "dark"} theme
                </span>
                <span className="font-mono text-[11px] text-ink-faint">Theme</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-ink-muted hover:text-ink hover:bg-paper-sunken transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  {copied ? <Check size={15} className="text-signal" /> : <Copy size={15} className="text-signal" />}
                  {copied ? "Copied email address!" : `Copy ${contactInfo.email}`}
                </span>
                <span className="font-mono text-[11px] text-ink-faint">Email</span>
              </button>

              <a
                href={contactInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-ink-muted hover:text-ink hover:bg-paper-sunken transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText size={15} className="text-signal" />
                  Open Résumé PDF
                </span>
                <span className="font-mono text-[11px] text-ink-faint">PDF</span>
              </a>
            </div>
          )}

          {/* Sections */}
          {filteredSections.length > 0 && (
            <div>
              <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                Sections
              </p>
              {filteredSections.map((sec) => (
                <a
                  key={sec.id}
                  href={sec.href}
                  onClick={onClose}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-sm text-ink-muted hover:text-ink hover:bg-paper-sunken transition-colors"
                >
                  <span>{sec.label}</span>
                  <ArrowRight size={13} className="text-ink-faint" />
                </a>
              ))}
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                Case Studies ({filteredProjects.length})
              </p>
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    onClose()
                    onOpenCaseStudy(project.id)
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm text-ink-muted hover:text-ink hover:bg-paper-sunken transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <FolderGit2 size={15} className="text-signal shrink-0" />
                    <span className="truncate font-medium text-ink">{project.title}</span>
                  </span>
                  <span className="font-mono text-[11px] text-ink-faint shrink-0 ml-2">
                    {project.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredSections.length === 0 && filteredProjects.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-ink-faint">
              No matching sections or projects for "{query}".
            </p>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-rule bg-paper-sunken/70 flex items-center justify-between text-[11px] font-mono text-ink-faint">
          <span>Navigate portfolio & case studies</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  )
}
