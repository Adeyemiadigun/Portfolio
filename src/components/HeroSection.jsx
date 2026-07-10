import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowDown, FileText, ExternalLink } from "lucide-react"

export default function HeroSection() {
  const [text, setText] = useState("")
  const fullText = "Full-Stack Developer"
  const [showCursor, setShowCursor] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (rect) {
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
  }

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1))
      i++
      if (i >= fullText.length) clearInterval(interval)
    }, 80)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const cursor = setInterval(() => setShowCursor((c) => !c), 530)
    return () => clearInterval(cursor)
  }, [])

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(34,197,94,0.05)_0%,_transparent_50%)]" />

      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(34,197,94,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,1) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {mousePosition && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 197, 94, 0.08), transparent 70%)`,
          }}
        />
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full pt-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-accent font-mono text-sm mb-4"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-4"
          >
            Adeyemi
            <span className="text-accent"> Mubarak</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-text-secondary mb-6 h-10"
          >
            {text}
            <span className={`inline-block w-[3px] h-8 ml-1 bg-accent ${showCursor ? "opacity-100" : "opacity-0"} transition-opacity`} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-text-secondary text-lg max-w-xl leading-relaxed mb-8"
          >
            I architect .NET backends that scale, pair them with React frontends that feel fast, and ship clean code that teams can actually maintain.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-medium hover:bg-accent-dim transition-all hover:shadow-lg hover:shadow-accent/25"
            >
              View Projects
              <ExternalLink size={16} />
            </a>
            <a
              href="/Adeyemi-Mubarak-Full-Stack-CV.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-text-primary font-medium hover:border-accent hover:text-accent transition-all"
            >
              <FileText size={16} />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-16 flex items-center gap-2 text-text-secondary text-sm"
          >
            <div className="w-8 h-px bg-border" />
            <span>3rd Place — G-Spark Hackathon</span>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-secondary hover:text-accent transition-colors"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  )
}
