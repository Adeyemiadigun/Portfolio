import { useState } from "react"
import { motion } from "framer-motion"
import { Copy, Check, ArrowUpRight, Send } from "lucide-react"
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
      <section id="contact" aria-label="Contact" className="py-20 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-2">
              06 / Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
              Get in Touch
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-xl">
              Open to full-time backend and full-stack roles, contracts, and product builds. Reach
              out directly or send a brief below.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
            {/* Hairline direct contact rows */}
            <dl className="divide-y divide-rule border-y border-rule">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
                    Email
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm sm:text-base font-medium text-ink hover:text-signal transition-colors truncate block"
                    >
                      {contactInfo.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-rule font-mono text-xs text-ink-muted hover:text-signal hover:border-signal/50 transition-colors cursor-pointer shrink-0"
                >
                  {copied ? <Check size={12} className="text-signal" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
                    Phone / WhatsApp
                  </dt>
                  <dd>
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-medium text-ink hover:text-signal transition-colors"
                    >
                      {contactInfo.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <a
                  href={contactInfo.phoneHref}
                  className="font-mono text-xs text-ink-muted hover:text-signal transition-colors"
                >
                  Call ↗
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
                    GitHub
                  </dt>
                  <dd>
                    <a
                      href={contactInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-medium text-ink hover:text-signal transition-colors"
                    >
                      {contactInfo.githubLabel}
                    </a>
                  </dd>
                </div>
                <ArrowUpRight size={15} className="text-ink-faint" />
              </div>

              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint mb-1">
                  Availability
                </dt>
                <dd className="font-mono text-xs text-ink-muted">{contactInfo.location}</dd>
              </div>
            </dl>

            {/* Clean flat-bordered form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-md border border-rule bg-paper-raised p-6 sm:p-7 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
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
                    className="w-full h-11 px-3.5 rounded-md border border-rule bg-paper-sunken text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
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
                    className="w-full h-11 px-3.5 rounded-md border border-rule bg-paper-sunken text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-details"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  required
                  value={form.details}
                  onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                  placeholder="Tell me what you are building, your role, or timeline"
                  className="w-full p-3.5 rounded-md border border-rule bg-paper-sunken text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-signal text-signal-ink font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Send Message
                  <Send size={13} />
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

      <footer className="border-t border-rule bg-paper-sunken/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-ink-faint">
          <div className="flex flex-wrap items-center gap-4">
            <a href="#top" className="font-display text-base font-extrabold text-ink">
              AM<span className="text-signal">.</span>
            </a>
            <span>© {new Date().getFullYear()} Adeyemi Mubarak</span>
          </div>

          <nav aria-label="Footer links" className="flex items-center gap-4">
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-signal transition-colors"
            >
              GitHub
            </a>
            <a
              href={contactInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-signal transition-colors"
            >
              Résumé
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-ink-muted hover:text-signal transition-colors"
            >
              Email
            </a>
          </nav>
        </div>
      </footer>
    </>
  )
}
