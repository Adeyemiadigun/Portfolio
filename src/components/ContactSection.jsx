import { useState } from "react"
import { motion } from "framer-motion"
import { Copy, Check, Globe, Mail, Phone, Send } from "lucide-react"
import { contactInfo } from "../data/projects"

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", details: "" })
  const [status, setStatus] = useState("")

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setStatus("Could not copy automatically — please use the email link.")
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name || "Portfolio Visitor"}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nProject Details:\n${form.details}`
    )
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
    setStatus("Opening your email client with your project brief pre-filled.")
  }

  return (
    <>
      <section id="contact" aria-label="Let's work together" className="py-24 sm:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-2">
              Contact
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-3">
              Let’s work together
            </h2>
            <p className="text-ink-muted max-w-xl leading-relaxed">
              Open to full-time backend and full-stack roles, contracts, and product builds. Reach
              out directly or send a short brief below.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
            {/* Left column: Direct & Social */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-4">
                  Direct
                </h3>
                <dl className="space-y-4">
                  <div className="rounded-2xl border border-rule bg-paper-raised p-4">
                    <dt className="text-[11px] font-mono text-ink-faint mb-1">Email</dt>
                    <dd className="flex items-center justify-between gap-3">
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-sm sm:text-base font-medium text-ink hover:text-signal transition-colors truncate"
                      >
                        {contactInfo.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rule bg-paper-sunken text-xs font-mono text-ink-muted hover:text-signal hover:border-signal/40 transition-colors cursor-pointer shrink-0"
                      >
                        {copied ? <Check size={12} className="text-signal" /> : <Copy size={12} />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </dd>
                  </div>

                  <div className="rounded-2xl border border-rule bg-paper-raised p-4">
                    <dt className="text-[11px] font-mono text-ink-faint mb-1">Phone / WhatsApp</dt>
                    <dd className="flex items-center justify-between gap-3">
                      <a
                        href={contactInfo.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base font-medium text-ink hover:text-signal transition-colors"
                      >
                        {contactInfo.phoneDisplay}
                      </a>
                      <a
                        href={contactInfo.phoneHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rule bg-paper-sunken text-xs font-mono text-ink-muted hover:text-signal hover:border-signal/40 transition-colors"
                      >
                        <Phone size={12} />
                        Call
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-3">
                  Social
                </h3>
                <div className="flex items-center gap-2.5">
                  <a
                    href={contactInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rule bg-paper-raised text-sm text-ink-muted hover:text-signal hover:border-signal/40 transition-colors"
                  >
                    <Globe size={15} />
                    GitHub
                  </a>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    aria-label="Send email"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rule bg-paper-raised text-sm text-ink-muted hover:text-signal hover:border-signal/40 transition-colors"
                  >
                    <Mail size={15} />
                    Email
                  </a>
                </div>
                <p className="text-xs font-mono text-ink-faint mt-5">{contactInfo.location}</p>
              </div>
            </div>

            {/* Right column: Project brief form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-rule bg-paper-raised p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-ink-muted mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-xl border border-rule bg-paper-sunken text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-ink-muted mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-rule bg-paper-sunken text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-xs font-mono text-ink-muted mb-2"
                >
                  Project details
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  required
                  value={form.details}
                  onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                  placeholder="Tell me what you are building, your role, or timeline"
                  className="w-full p-3.5 rounded-xl border border-rule bg-paper-sunken text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-signal text-signal-ink text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Send message
                  <Send size={14} />
                </button>
                {status && (
                  <p role="status" className="text-xs font-mono text-signal">
                    {status}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Architectural Footer */}
      <footer className="border-t border-rule bg-paper-sunken/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <a href="#top" className="font-display text-xl font-bold text-ink">
                AM<span className="text-signal">.</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-sm text-ink-muted hover:text-signal transition-colors"
              >
                {contactInfo.email}
              </a>
            </div>

            <nav aria-label="Social profiles" className="flex items-center gap-3">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-ink-muted hover:text-signal transition-colors"
              >
                GitHub
              </a>
              <span className="text-rule-strong">·</span>
              <a
                href={contactInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-ink-muted hover:text-signal transition-colors"
              >
                Résumé
              </a>
              <span className="text-rule-strong">·</span>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-xs font-mono text-ink-muted hover:text-signal transition-colors"
              >
                Email
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-ink-faint">
            <p>© {new Date().getFullYear()} Adeyemi Mubarak</p>
            <p>{contactInfo.location}</p>
          </div>
        </div>
      </footer>
    </>
  )
}
