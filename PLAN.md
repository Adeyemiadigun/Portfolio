# Adeyemi Mubarak — Personal Portfolio Plan

## Overview
Single-page dark-themed developer portfolio showcasing a Full-Stack .NET + Node.js + React developer. Built with React 19 + Vite + Tailwind CSS v4 + Framer Motion.

**Live URLs to feature:**
- AgroGuardian AI: https://agroguardian-frontend.vercel.app/
- AjoCore: https://ajo-core-frontend.vercel.app/
- Arundel Learning Center: https://300arundellearningcenter.com.ng/

---

## 1. Design Direction (frontend-design + ui-styling)

### Color System
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0a0a0f` | Page background |
| `--bg-secondary` | `#12121a` | Card/section backgrounds |
| `--bg-tertiary` | `#1a1a2e` | Hover states, subtle highlights |
| `--accent` | `#22c55e` | Primary accent (green — ties to AgroGuardian climate theme) |
| `--accent-dim` | `#16a34a` | Darker accent for hover |
| `--accent-glow` | `rgba(34,197,94,0.15)` | Glow effects on hero |
| `--text-primary` | `#f1f7f5` | Main body text |
| `--text-secondary` | `#94a3b8` | Muted/less important text |
| `--border` | `#1e293b` | Subtle borders |

### Typography
- **Display/Headings:** `"Inter"` (tight tracking, heavy weights for impact)
- **Body:** `"Inter"` (clean, readable)
- **Monospace/Code:** `"JetBrains Mono"` for code snippets/skills
- **Scale:** 3xl/2xl/xl/lg/base/sm with deliberate leading

### Layout Concept
- Full-viewport hero with background gradient mesh + accent glow
- Sections separated by generous whitespace (py-24+)
- Projects as horizontal scroll-snap cards or staggered grid
- Sticky nav with scroll-progress indicator
- Mobile-first, smooth scroll between sections

### Signature Element
Hero features a subtle animated grid/mesh background with a green accent glow that follows the cursor, plus a terminal-style typewriter introducing the title. This gives a distinctive "builder/engineer" vibe without being gimmicky.

---

## 2. Content Strategy (copywriting)

### Hierarchy of Persuasion
1. **Hero** — Who you are + what you do (immediate clarity)
2. **Featured Projects** — Proof through work (social proof)
3. **About** — Why you + what drives you
4. **Skills** — What you know (technical proof)
5. **Experience** — Where you've done it (credibility)
6. **Contact** — Next step (CTA)

### Section Copy Plan

#### Hero
- **Headline (H1):** "I build full-stack applications that solve real problems"
- **Subheadline:** ".NET & Node.js backend · React frontend · Clean Architecture"
- **Stats row:** Hackathon 3rd Place · 6+ Projects · Sysbeams Backend Dev
- **CTAs:** "View Projects" + "Download CV"

#### Featured Projects (4 cards, AgroGuardian featured hero)
| Project | Tagline | Key Tech | Live Link |
|---------|---------|----------|-----------|
| AgroGuardian AI | Climate-smart agriculture platform — 3rd Place G-Spark Hackathon | Node.js, React, MongoDB, AI | agroguardian-frontend.vercel.app |
| AjoCore | Digital thrift & cooperative savings platform | .NET 10, CQRS, Hangfire, Nomba | ajo-core-frontend.vercel.app |
| School Management System | Full LMS with exams, grading & security | .NET 9, EF Core, PostgreSQL | *(internal)* |
| Arundel Learning Center | Learning management platform | Full-stack web app | 300arundellearningcenter.com.ng |

#### About
"Full-Stack Developer with expertise in building cloud-native, scalable applications using the .NET ecosystem (C#, ASP.NET Core) and Node.js on the backend, and React, Tailwind CSS, and modern JavaScript frameworks on the frontend. Skilled at bridging clean UI design with robust backend architecture."

#### Skills (grouped badges)
Languages → Frameworks → Frontend → Databases → Architecture → DevOps → Payments

#### Experience
- **Backend Developer – Sysbeams** (Jan 2025 – Present)
- Minaret Admission API, IDH Sustainable Trade, University Portal

#### Contact
- GitHub: github.com/Adeyemiadigun
- Email: adeyemiadigun12@gmail.com
- Phone: 07088201223

---

## 3. UI Component Architecture (ui-styling)

### Component Tree
```
App
├── Navbar (sticky, scroll-aware, mobile hamburger)
├── HeroSection
│   ├── AnimatedBackground (grid mesh + glow)
│   ├── TypewriterTitle
│   ├── StatsRow
│   └── CTAButtons
├── ProjectsSection
│   ├── SectionHeader
│   ├── ProjectCard (x4, staggered reveal)
│   │   ├── ProjectImage
│   │   ├── ProjectTags
│   │   ├── ProjectLinks
│   │   └── ProjectDescription
│   └── FeaturedProject (AgroGuardian — larger, hero placement)
├── AboutSection
│   ├── ProfileSummary
│   └── QuickStats
├── SkillsSection
│   ├── SkillCategory (x6, animated badges)
│   └── SkillBadge
├── ExperienceSection
│   ├── TimelineItem (x3)
│   └── CompanyLogo
├── ContactSection
│   ├── ContactLinks
│   └── Footer
└── ScrollToTop
```

### Responsive Strategy
- **Mobile (default):** Single column, full-width cards, hamburger nav
- **Tablet (md):** 2-column skill grid, larger cards
- **Desktop (lg+):** 3-column layouts, horizontal project showcase, floating nav

### Animations (Framer Motion)
- Scroll-triggered fade-up for sections
- Stagger children for project cards
- Hover scale + glow on project cards
- Smooth scroll between sections
- Typewriter effect on hero title
- Nav background fade on scroll

---

## 4. Progress Tracker

### Phase 1: Foundation
- [x] Scaffold Vite + React project
- [x] Install dependencies (Tailwind, Framer Motion, Lucide)
- [x] Configure Tailwind v4 with @tailwindcss/vite
- [x] Create this PLAN.md

### Phase 2: Layout Shell
- [x] Set up Tailwind theme tokens in index.css
- [x] Create global styles (dark bg, typography)
- [x] Build Navbar component (sticky, scroll-aware)
- [x] Build App shell with scroll sections

### Phase 3: Sections
- [x] HeroSection (animated bg, typewriter, CTAs)
- [x] ProjectsSection (4 cards + featured AgroGuardian)
- [x] AboutSection (summary + stats)
- [x] SkillsSection (categorized badges)
- [x] ExperienceSection (timeline)
- [x] ContactSection (links + footer)

### Phase 4: Polish & Deploy
- [x] Mobile responsive testing
- [x] Animation review (timing, easing)
- [x] Final copy review
- [x] Deploy to Vercel
- [x] Custom domain (optional)

---

## 5. File Structure
```
Portfolio/
├── index.html
├── vite.config.js
├── package.json
├── PLAN.md
├── src/
│   ├── main.jsx
│   ├── index.css          # Tailwind + theme tokens
│   ├── App.jsx            # Shell with sections
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   └── ContactSection.jsx
│   └── data/
│       └── projects.js    # Project data + metadata
```
