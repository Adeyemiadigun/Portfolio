export const heroRoles = [
  "Full-Stack Software Engineer",
  "Backend Systems Engineer",
  "C# / .NET & Node.js Developer",
  "Applied AI Builder",
]

export const skillMarqueeRow1 = [
  {
    id: "csharp",
    name: "C#",
    subtitle: "Primary language",
    proof: "Core language across 8+ production, startup, and hackathon backends using Clean Architecture, DDD, and strongly typed domain models.",
    usedIn: ["AjoCore", "MedLoop AI", "FarmHand", "Rent-Bridge", "School LMS", "InstaSafe"],
  },
  {
    id: "dotnet",
    name: ".NET 10",
    subtitle: "ASP.NET Core & CQRS",
    proof: "Minimal APIs, MediatR CQRS, FluentValidation, Hangfire recurring jobs, SignalR, and WebSockets powering production fintech and health platforms.",
    usedIn: ["MedLoop AI", "AjoCore", "FarmHand", "Levvy", "Rent-Bridge", "InstaSafe"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    subtitle: "Full-stack safety",
    proof: "End-to-end type safety across Express 5 APIs, Next.js App Router, Zod-validated AI pipelines, and React frontends.",
    usedIn: ["AgroGuardian AI", "PatchSignal", "Rent-Bridge", "CultureSync"],
  },
  {
    id: "react",
    name: "React 19",
    subtitle: "Interactive UI",
    proof: "Component-driven interfaces with TanStack Query, Zustand, Framer Motion, and accessible design systems.",
    usedIn: ["AgroGuardian AI", "AjoCore", "MedLoop AI", "FarmHand", "Levvy", "Rent-Bridge"],
  },
  {
    id: "nextjs",
    name: "Next.js 16",
    subtitle: "App Router & BFF",
    proof: "Same-origin BFF authentication with HttpOnly cookies, server-rendered dashboards, and WCAG-audited web applications.",
    usedIn: ["MedLoop AI", "FarmHand", "Levvy", "PatchSignal"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    subtitle: "Relational & ACID",
    proof: "Transactional ledgers, EF Core migrations, Prisma schemas, durable job queues, and Supabase/Vultr managed databases.",
    usedIn: ["MedLoop AI", "AjoCore", "FarmHand", "PatchSignal", "Rent-Bridge", "School LMS"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    subtitle: "APIs & workers",
    proof: "Async BullMQ workers, multi-LLM orchestration, Express 5 REST services, and on-chain FEVM matching agents.",
    usedIn: ["AgroGuardian AI", "FEVM Lost & Found", "PatchSignal"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    subtitle: "v4 design systems",
    proof: "Token-driven responsive interfaces, dark/light themes, and high-contrast editorial layouts.",
    usedIn: ["AgroGuardian AI", "AjoCore", "MedLoop AI", "FarmHand", "Levvy", "Rent-Bridge"],
  },
]

export const skillMarqueeRow2 = [
  {
    id: "mongodb",
    name: "MongoDB",
    subtitle: "Document store",
    proof: "Flexible agronomy records, diagnostic threads, and carbon MRV ledgers backed by Mongoose schemas.",
    usedIn: ["AgroGuardian AI"],
  },
  {
    id: "redis",
    name: "Redis & BullMQ",
    subtitle: "Queues & caching",
    proof: "Background cron workers for AI vision diagnostics, livestock lifecycle reminders, and carbon credit accrual.",
    usedIn: ["AgroGuardian AI"],
  },
  {
    id: "hangfire",
    name: "Hangfire",
    subtitle: "Background jobs",
    proof: "Scheduled payout sweeps, failed transfer reconciliation, automated email reminders, and post-lecture study pack generation.",
    usedIn: ["AjoCore", "Levvy", "Rent-Bridge", "School LMS", "Coding Assessment"],
  },
  {
    id: "docker",
    name: "Docker",
    subtitle: "Containers & sandboxes",
    proof: "Multi-stage production images, Docker Compose stacks behind Caddy TLS, and network-isolated disposable test runners.",
    usedIn: ["PatchSignal", "FarmHand", "Rent-Bridge", "AjoCore", "InstaSafe"],
  },
  {
    id: "gemini",
    name: "Gemini & Gemma 4",
    subtitle: "Multimodal AI",
    proof: "Structured vision diagnostics, Zod-validated evidence extraction, multilingual triage, and semantic on-chain matching.",
    usedIn: ["AgroGuardian AI", "MedLoop AI", "FarmHand", "PatchSignal", "FEVM Lost & Found"],
  },
  {
    id: "payments",
    name: "Paystack / Nomba",
    subtitle: "Fintech & webhooks",
    proof: "HMAC-verified webhooks, virtual accounts, escrow state machines, Flutterwave verification, and automated payouts.",
    usedIn: ["AjoCore", "InstaSafe", "FarmHand", "Minaret Admission API"],
  },
  {
    id: "signalr",
    name: "SignalR & WS",
    subtitle: "Real-time pipes",
    proof: "Live notification hubs, low-latency binary lecture audio streaming, and single-use scoped WebSocket tickets.",
    usedIn: ["Levvy", "School LMS"],
  },
  {
    id: "cloud",
    name: "Azure / AWS S3",
    subtitle: "Cloud & storage",
    proof: "Azure App Service deployments, S3-compatible byte-range audio streaming, and document storage pipelines.",
    usedIn: ["InstaSafe", "Levvy", "Minaret Admission API"],
  },
]

export const selectedWork = [
  {
    id: "medloop",
    title: "MedLoop AI",
    category: "Hackathon",
    context: "10Alytics Global Hackathon 2026",
    award: "Top 11 Finalist · 6th / 394 Teams",
    domain: "AI · HealthTech · Circular Supply Chain",
    tagline: "Predictive Pharmaceutical Expiry & Circular Redistribution Platform",
    summary:
      "Predicts hospital medicine expiry risk with 93.8% accuracy (0.984 ROC-AUC) and runs geospatial FEFO redistribution across 24 geolocated Nigerian health facilities before stock goes to waste.",
    architecture:
      "Clean Architecture on .NET 10 with strict MediatR CQRS, EF Core 10 on Supabase PostgreSQL, a Python ML classifier calibrated on 10,324 real USAID SCMS shipments, Next.js 16 dashboard, and 12-command Telegram & WhatsApp rural clinic relays.",
    metrics: [
      { label: "Ranking", value: "6th / 394" },
      { label: "ML Accuracy", value: "93.8%" },
      { label: "ROC-AUC", value: "0.984" },
    ],
    highlights: [
      "Geospatial FEFO optimizer enforcing cold-chain compatibility and a strict NAFDAC ≥45-day remaining shelf-life gate",
      "Pure JWT RBAC with single-use refresh rotation, replay-attack revocation, and SHA-256 hash-chained audit trail",
      "Data-grounded Gemini/OpenAI Supply Copilot paired with Telegram & WhatsApp last-mile delivery confirmation",
    ],
    tech: [".NET 10", "EF Core 10", "PostgreSQL", "MediatR / CQRS", "Python ML", "Next.js 16", "React 19", "Gemini / OpenAI", "Telegram Bot"],
    screenshot: "/medloop-hero.png",
    liveUrl: "https://medloop-ai-web.vercel.app",
    githubUrl: "https://github.com/Oriolowo-Mustapha/MedLoop-AI",
    extraLinks: [],
    inFolio: true,
  },
  {
    id: "agroguardian",
    title: "AgroGuardian AI",
    category: "Hackathon",
    context: "G-SPARK Summit 1.0 · FUNAAB",
    award: "2nd Runner-Up · ₦200k Prize",
    domain: "AI · AgriTech · Carbon MRV",
    tagline: "Climate-Smart Agriculture, Risk Modeling & Carbon MRV Platform",
    summary:
      "Multi-LLM precision agriculture platform combining Gemini + GPT-4o vision diagnostics, soil-aware 5-factor climate risk modeling, and EXIF-verified carbon credit accrual.",
    architecture:
      "Node.js + TypeScript + Express 5 API backed by MongoDB, Redis, and BullMQ background workers, paired with a React 19 + Vite + TanStack Query + Tailwind v4 web application.",
    metrics: [
      { label: "Placement", value: "3rd Place" },
      { label: "Risk Engine", value: "5-Factor" },
      { label: "Soil Modes", value: "8 Types" },
    ],
    highlights: [
      "Multi-LLM vision diagnostics (Gemini + GPT-4o) with Zod schema enforcement, JSON-repair parser, and automatic fallback",
      "Soil-aware 5-factor climate risk model (drought, flood, heat, pest, disease) conditioned on 8 soil & 5 irrigation types",
      "EXIF GPS + timestamp verified carbon credit MRV ledger with cron-driven BullMQ livestock lifecycle workers",
    ],
    tech: ["Node.js", "TypeScript", "Express 5", "React 19", "MongoDB", "Redis", "BullMQ", "Gemini / GPT-4o", "Tailwind CSS"],
    screenshot: "/agroguardian-hero.webp",
    liveUrl: "https://agroguardian-frontend.vercel.app/",
    githubUrl: "https://github.com/Adeyemiadigun/AgroGuardian_AI",
    extraLinks: [
      { label: "Frontend Repo", url: "https://github.com/Oriolowo-Mustapha/Agroguardian---Frontend" },
    ],
    inFolio: true,
  },
  {
    id: "ajocore",
    title: "AjoCore",
    category: "Fintech",
    context: "Cooperative Savings Platform",
    award: "Deployed Production API",
    domain: "Fintech · Cooperative Savings",
    tagline: "Digital Thrift & Cooperative Savings Platform (Ajo / Esusu / Adashe)",
    summary:
      "Digitizes traditional Nigerian cooperative savings cycles (ROSCA, ASCA, Personal) with Nomba virtual accounts, HMAC-verified webhooks, dedicated audit ledgers, and automated Hangfire payouts.",
    architecture:
      "5-layer Clean (Onion) Architecture on .NET 10 with MediatR CQRS, FluentValidation, PostgreSQL, Hangfire recurring sweep jobs, Nomba API integration, and a React 19 + TanStack Query frontend.",
    metrics: [
      { label: "Architecture", value: "5-Layer" },
      { label: "Ledgers", value: "3 Audit" },
      { label: "Cycles", value: "ROSCA/ASCA" },
    ],
    highlights: [
      "Dynamic Nomba virtual accounts with HMAC signature & timestamp verified webhook contribution recording",
      "Automated liquidation sweeps, reversal processing, and Brevo email reminders via Hangfire background jobs",
      "Separate Contribution, Payout, and Reversal ledgers with BVN-backed KYC and role-based cooperative admin controls",
    ],
    tech: [".NET 10", "C#", "ASP.NET Core", "CQRS", "MediatR", "PostgreSQL", "Hangfire", "Nomba API", "React 19"],
    screenshot: "/ajocore-hero.webp",
    liveUrl: "https://ajo-core-frontend-eta.vercel.app/",
    githubUrl: "https://github.com/Adeyemiadigun/AjoCore--Frontend",
    extraLinks: [
      { label: "Backend Repo", url: "https://github.com/Oriolowo-Mustapha/AjoCore---Backend" },
    ],
    inFolio: true,
  },
  {
    id: "school-management",
    title: "School Management System",
    category: "Client Production",
    context: "300 Arundel Learning Center",
    award: "Live in Production",
    domain: "EdTech · Full LMS",
    tagline: "Full School Lifecycle LMS Powering 300+ Students Live",
    summary:
      "Production-grade school management platform delivered with a team of 3 — handling enrollment, CBT exams, auto/theory grading, report cards, promotions, and real-time notifications.",
    architecture:
      ".NET 9 Clean Architecture backend with 25+ API controllers, EF Core, PostgreSQL, SignalR real-time notifications, Hangfire jobs, and a responsive React frontend.",
    metrics: [
      { label: "Students", value: "300+ Live" },
      { label: "API Surface", value: "25+ Ctrl" },
      { label: "Team Size", value: "3 Eng" },
    ],
    highlights: [
      "Complete academic lifecycle across Primary, Junior, and Senior Secondary levels",
      "JWT authentication with refresh token rotation, account lockout protection, and CSRF safeguards",
      "Real-time announcements via SignalR paired with Hangfire background grading and report card jobs",
    ],
    tech: [".NET 9", "ASP.NET Core", "EF Core", "PostgreSQL", "JWT", "SignalR", "Hangfire", "React"],
    screenshot: "/arundel-full.webp",
    liveUrl: "https://300arundellearningcenter.com.ng/",
    githubUrl: "https://github.com/Adeyemiadigun",
    extraLinks: [],
    inFolio: true,
  },
  {
    id: "farmhand",
    title: "FarmHand",
    category: "Hackathon",
    context: "DevFest Abeokuta 2026 Buildathon",
    award: "3rd Place · Team HackForge",
    domain: "AI · AgriTech · Livestock Health",
    tagline: "AI-Assisted Livestock Health Reporting & Veterinary Coordination",
    summary:
      "Multilingual livestock & poultry health platform where farmers report once via text, photo, or voice and carry structured context straight into verified veterinary consultations.",
    architecture:
      ".NET 10 LTS + PostgreSQL 18 backend with AES-256-GCM field encryption, paired with a Next.js 16 same-origin BFF PWA, Gemini/Groq triage, Spitch STT/TTS, and Flutterwave verification.",
    metrics: [
      { label: "Placement", value: "3rd Place" },
      { label: "Tests", value: "99 Passing" },
      { label: "Languages", value: "5 Local" },
    ],
    highlights: [
      "Source-labelled multilingual triage (English, Yoruba, Hausa, Igbo, Pidgin) where overrides can only raise urgency, never lower it",
      "Atomic vet request acceptance, server-verified Flutterwave payments, and AES-256-GCM encrypted payout details",
      "Offline-capable IndexedDB PWA verified with 99 automated tests (xUnit, PostgreSQL integration, Playwright E2E) and k6 load drills",
    ],
    tech: [".NET 10", "EF Core 10", "PostgreSQL 18", "Next.js 16", "Gemini / Groq", "Spitch STT/TTS", "Flutterwave", "AES-256-GCM", "PWA"],
    screenshot: "/farmhand-hero.png",
    liveUrl: "https://team-hack-forge.vercel.app",
    githubUrl: "https://github.com/Oriolowo-Mustapha/Team-HackForge",
    extraLinks: [],
    inFolio: true,
  },
  {
    id: "patchsignal",
    title: "PatchSignal",
    category: "Hackathon",
    context: "Hacktoberfest Hack Day · MLH",
    award: "Best Open-Source AI Project",
    domain: "AI · DevTools · Verification",
    tagline: "From Vague Bug Reports to Reproducible Execution Evidence",
    summary:
      "7-stage bug investigation pipeline: Gemma 4 extracts structured evidence, generates a Vitest reproduction test, and a disposable Docker sandbox executes and classifies the verdict deterministically.",
    architecture:
      "Next.js 15 App Router API + Prisma + PostgreSQL 18 durable CAS job queue (no Redis), Gemma 4 via Gemini API, Octokit read-only GitHub inspection, and a separate token-authenticated Docker runner.",
    metrics: [
      { label: "Award", value: "Winner" },
      { label: "Pipeline", value: "7 Stages" },
      { label: "Sandbox", value: "No-Net Docker" },
    ],
    highlights: [
      "Deterministic verdict classifier (Reproduced / Not reproduced / Inconclusive) — unit-tested rules decide, never the LLM",
      "Disposable Docker runner with no network, non-root UID, CPU/memory/PID caps, 120s kill timeout, and zero secrets",
      "From-scratch Postgres durable job queue with compare-and-swap leases and stale-worker overwrite protection",
    ],
    tech: ["TypeScript", "Next.js 15", "Prisma", "PostgreSQL", "Gemma 4", "Gemini API", "Docker Sandbox", "Vitest", "Octokit"],
    screenshot: "/patchsignal-hero.png",
    liveUrl: "https://patchsignal-o.vercel.app/login",
    githubUrl: "https://github.com/Oriolowo-Mustapha/PatchSignal----Backend",
    extraLinks: [
      { label: "Live API", url: "https://patchsignal-backend.onrender.com" },
    ],
    inFolio: true,
  },
  {
    id: "rent-bridge",
    title: "Rent-Bridge",
    category: "Startup",
    context: "Startup Rental Marketplace",
    award: "Startup Build",
    domain: "PropTech · Rental Marketplace",
    tagline: "Full-Stack Rental Marketplace Connecting Tenants, Landlords & Lawyers",
    summary:
      "PropTech startup platform managing property listings, landlord inspections, Dojah & Smile ID KYC verification, lawyer-approved QuestPDF lease agreements, and rent payments.",
    architecture:
      "4-layer .NET 10 Clean Architecture backend (EF Core 10, PostgreSQL, MediatR CQRS, Hangfire, QuestPDF, Docker) paired with a React 18 + TypeScript + Tailwind CSS frontend with Playwright E2E coverage.",
    metrics: [
      { label: "Backend", value: ".NET 10" },
      { label: "Controllers", value: "13 Modules" },
      { label: "KYC", value: "Dojah + Smile" },
    ],
    highlights: [
      "Built and hardened the landlord inspection lifecycle (acceptance list, accept/decline endpoints, decoupled lawyer assignment)",
      "Integrated Dojah & Smile ID KYC webhooks, QuestPDF lease generation, and payment/payout account workflows",
      "Secured production API surface with JWT/BCrypt auth, API versioning, and server security hardening",
    ],
    tech: [".NET 10", "C#", "EF Core 10", "PostgreSQL", "MediatR / CQRS", "Hangfire", "QuestPDF", "React 18", "TypeScript", "Docker"],
    screenshot: "/rentbridge-hero.png",
    liveUrl: "https://rent-bridge-d9w4.onrender.com",
    githubUrl: "https://github.com/Adeyemiadigun/RentBridge",
    extraLinks: [
      { label: "Frontend Repo", url: "https://github.com/Saeedrido/Rent-Bridge" },
    ],
    inFolio: true,
  },
  {
    id: "levvy",
    title: "Levvy",
    category: "Hackathon",
    context: "HackGlobal 2026",
    award: "Live Accessibility Platform",
    domain: "AI · Accessibility · EdTech",
    tagline: "Live Lectures, in Every Language, with Playable [mm:ss] Receipts",
    summary:
      "Real-time lecture accessibility companion with sub-3s live captions, multilingual translation, Deepgram Aura-2 TTS playback, strictly timestamp-grounded Q&A, and post-class study packs.",
    architecture:
      ".NET 10 Clean Architecture with WebSocket hot audio pipe (Deepgram Nova-3 + Groq Whisper failover), Vultr PostgreSQL & S3 HTTP 206 streaming, Hangfire jobs, and Next.js 16 frontend.",
    metrics: [
      { label: "Backend Tests", value: "69 xUnit" },
      { label: "E2E & A11y", value: "WCAG 2.2 AA" },
      { label: "Audio", value: "HTTP 206" },
    ],
    highlights: [
      "Hardened auth, single-use 30s WebSocket tickets, rate limiting, request timeouts, and idempotency across the API",
      "Rebuilt persistence on Npgsql with EF Core migrations, Vultr S3 byte-range audio streaming, and Google Meet integration",
      "Deterministic GroundingVerifier ensures every cited answer maps to a playable transcript timestamp or returns not_covered",
    ],
    tech: [".NET 10", "WebSockets", "Deepgram Nova-3 / Aura-2", "Groq", "Hangfire", "Vultr PG & S3", "Next.js 16", "React 19"],
    screenshot: "/levvy-hero.png",
    liveUrl: "https://levvy.tech",
    githubUrl: "https://github.com/Oriolowo-Mustapha/Levvy",
    extraLinks: [],
    inFolio: true,
  },
  {
    id: "instasafe",
    title: "InstaSafe",
    category: "Fintech",
    context: "Production Escrow Platform",
    award: "Live Production API · 222 Tests",
    domain: "Fintech · Social Commerce Escrow",
    tagline: "Escrow API & AI WhatsApp Ordering Bot for Social Commerce",
    summary:
      "Holds buyer payments in Paystack escrow and releases funds only after WhatsApp-only OTP delivery verification, backed by an OpenWA + Groq conversational ordering bot and automated release workers.",
    architecture:
      ".NET 10 Clean Architecture with EF Core 9 + PostgreSQL, MediatR CQRS, Paystack webhooks/transfers, self-hosted OpenWA on Azure VM, Serilog + Application Insights, and 222 xUnit tests.",
    metrics: [
      { label: "Test Suite", value: "222 xUnit" },
      { label: "Precision", value: "Kobo Ints" },
      { label: "Cloud", value: "Azure" },
    ],
    highlights: [
      "Kobo-denominated escrow state machine with dual release paths (rider OTP vs. self-delivery) and 24h backstop workers",
      "Three audience-specific DTO shapes enforced by reflection tests to guarantee zero PII leaks on public tracking pages",
      "Conversational vendor bot where Groq only proposes fields and deterministic validators own every financial transition",
    ],
    tech: [".NET 10", "EF Core 9", "PostgreSQL", "MediatR / CQRS", "Paystack", "OpenWA", "Groq", "Brevo", "Azure"],
    screenshot: "/instasafe-hero.png",
    liveUrl: "https://instasafe-six.vercel.app",
    githubUrl: "https://github.com/Oriolowo-Mustapha/Insta-Safe----Backend",
    extraLinks: [
      { label: "Live API", url: "https://instasafe-atfzfsb6c7csbvek.westus3-01.azurewebsites.net" },
    ],
    inFolio: false,
  },
  {
    id: "coding-assessment",
    title: "Coding Assessment Web App",
    category: "Full-Stack",
    context: "Assessment & Code Execution Platform",
    award: "Multi-Role LMS",
    domain: "EdTech · DevTools",
    tagline: "AI-Powered Coding Assessment Platform with Judge0 & Monaco Editor",
    summary:
      "Multi-role assessment platform (Admin, Instructor, Student) featuring OpenRouter AI question generation, multi-language sandboxed execution via Judge0, and Strategy-pattern grading engines.",
    architecture:
      ".NET 9 Clean Architecture with EF Core, PostgreSQL, Hangfire, FluentValidation, Judge0 API, OpenRouter AI, Monaco Editor, and an Alpine.js + Tailwind CSS frontend.",
    metrics: [
      { label: "Roles", value: "3 Portals" },
      { label: "Grading", value: "3 Engines" },
      { label: "Editor", value: "Monaco" },
    ],
    highlights: [
      "AI question generation via OpenRouter with multi-model support",
      "Multi-language code execution through Judge0 API integrated with Monaco Editor",
      "Strategy-pattern grading engines covering MCQ, Objective, and Code Challenge assessments",
    ],
    tech: [".NET 9", "ASP.NET Core", "EF Core", "PostgreSQL", "Judge0", "Monaco Editor", "Alpine.js", "Hangfire", "OpenRouter AI"],
    screenshot: null,
    liveUrl: null,
    githubUrl: "https://github.com/Adeyemiadigun/FinalProject.git",
    extraLinks: [],
    inFolio: false,
  },
  {
    id: "dl-f",
    title: "FEVM Lost & Found (Dl-F)",
    category: "Web3 / AI",
    context: "Decentralized AI Matching Engine",
    award: "Filecoin EVM Agent",
    domain: "Blockchain · AI · Filecoin EVM",
    tagline: "Autonomous Off-Chain Gemini Matching Agent for Filecoin EVM",
    summary:
      "Monitors on-chain lost and found item reports on Filecoin EVM, evaluates visual & semantic alignment with Gemini 2.5 Flash, and commits 95%+ high-confidence matches on-chain.",
    architecture:
      "Node.js + Express agent using Ethers.js against a Solidity FEVM contract, Pinata IPFS media pinning, and strict JSON-schema Gemini 2.5 Flash matching.",
    metrics: [
      { label: "Chain", value: "FEVM" },
      { label: "Gate", value: "95%+ Conf" },
      { label: "Media", value: "IPFS" },
    ],
    highlights: [
      "Listens for ItemReported contract events and polls unmatched LOST/FOUND records with IPFS-pinned image CIDs",
      "Enforces a 95%+ high-confidence Gemini 2.5 Flash schema gate before signing recordMatch() transactions on FEVM",
    ],
    tech: ["Node.js", "Express", "Solidity", "Filecoin EVM", "Ethers.js", "Gemini 2.5 Flash", "IPFS / Pinata"],
    screenshot: null,
    liveUrl: null,
    githubUrl: "https://github.com/Oriolowo-Mustapha/Dl-F",
    extraLinks: [],
    inFolio: false,
  },
  {
    id: "culturesync",
    title: "CultureSync",
    category: "Team Build",
    context: "The Builder's Circle",
    award: "Community Frontend",
    domain: "Community · Frontend",
    tagline: "Multi-Step Onboarding & Navigation Architecture for a Community Platform",
    summary:
      "Built the multi-step onboarding flow, hero & navbar registration routing, and branch cleanup audit for a shared community platform codebase.",
    architecture: "TypeScript + React modular frontend developed alongside a multi-engineer team.",
    metrics: [
      { label: "Focus", value: "Onboarding" },
      { label: "Stack", value: "TS / React" },
      { label: "Org", value: "Team Build" },
    ],
    highlights: [
      "Built the multi-step user onboarding flow",
      "Routed registration links through the hero CTA and primary navigation",
      "Audited and cleaned up dead-end routes across the feature branch",
    ],
    tech: ["TypeScript", "React", "Tailwind CSS"],
    screenshot: null,
    liveUrl: null,
    githubUrl: "https://github.com/The-Builder-s-Circle/culturesync-frontend",
    extraLinks: [],
    inFolio: false,
  },
]

export const hackathons = [
  {
    projectId: "medloop",
    placement: "6th of 394",
    date: "Dec 2026",
    event: "10Alytics Global Hackathon 2026",
    title: "MedLoop AI",
    meta: "Top 11 Finalist · UN SDG 12 Health Track · Global, Virtual",
    summary:
      "Finished 6th overall with a 70% finale score with Team HackForge. Built a predictive pharmaceutical expiry and geospatial FEFO redistribution system calibrated on 10,324 USAID SCMS shipments across 24 Nigerian health facilities.",
  },
  {
    projectId: "farmhand",
    placement: "3rd Place",
    date: "Nov 2026",
    event: "DevFest Abeokuta 2026 Buildathon",
    title: "FarmHand",
    meta: "Build. Secure. Scale. · Team HackForge · Abeokuta",
    summary:
      "Podium finish for a livestock and poultry health platform combining multilingual voice/photo intake (5 Nigerian languages), vet coordination, AES-256-GCM payout encryption, and server-verified Flutterwave payments.",
  },
  {
    projectId: "patchsignal",
    placement: "Winner",
    date: "Oct 2026",
    event: "Hacktoberfest Hack Day Abeokuta",
    title: "PatchSignal",
    meta: "Best Open-Source AI Project · Build54 Africa × MLH · FUNAAB",
    summary:
      "Category winner for turning vague bug reports into executed Vitest reproductions inside network-isolated Docker sandboxes with Gemma 4 extraction and deterministic verdict classification.",
  },
  {
    projectId: "agroguardian",
    placement: "2nd Runner-Up",
    date: "May 2026",
    event: "G-SPARK Summit 1.0 Hackathon",
    title: "AgroGuardian AI",
    meta: "₦200,000 Prize · FUNAAB, Abeokuta",
    summary:
      "Top-three finish at the agritech and AI summit for a climate-smart farming platform with multi-LLM vision diagnostics, soil-aware 5-factor climate risk modeling, and EXIF-verified carbon credit MRV.",
  },
  {
    projectId: "levvy",
    placement: "Final Build",
    date: "2026",
    event: "HackGlobal 2026",
    title: "Levvy",
    meta: "AI Accessibility & EdTech · Polaris School of Technology",
    summary:
      "Real-time lecture captioning, multilingual translation, and timestamp-grounded study packs with playable [mm:ss] audio receipts, verified by 69 xUnit tests and WCAG 2.2 AA Playwright scans.",
  },
]

export const experience = [
  {
    role: "Backend Developer",
    company: "Sysbeams",
    period: "Jan 2025 – Present",
    location: "Abeokuta, Nigeria",
    items: [
      "Built an automated university application portal implementing CQRS and Domain-Driven Design within a 7-person engineering team.",
      "Co-developed the Minaret Admission API handling the full student lifecycle — applications, Paystack fees, AWS S3 documents, PDF admission offers, and hostel allocation.",
      "Engineered backend service integrations and internal APIs for the IDH Sustainable Trade Initiative.",
    ],
    stack: ["C#", ".NET", "ASP.NET Core", "CQRS", "DDD", "PostgreSQL", "Paystack", "AWS S3"],
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed & Startups",
    period: "Jun 2024 – Present",
    location: "Nigeria · Remote",
    items: [
      "Delivered the School Management System powering 300 Arundel Learning Center live in production with a team of 3 — full LMS with CBT exams, grading, and report cards.",
      "Engineered the .NET 10 Clean Architecture backend and inspection/KYC workflows for Rent-Bridge, a PropTech rental marketplace startup.",
      "Built AjoCore cooperative savings platform (Nomba virtual accounts & Hangfire sweeps) and an AI-powered coding assessment platform with Judge0.",
    ],
    stack: [".NET 10", "Node.js", "React", "TypeScript", "PostgreSQL", "Hangfire", "Docker"],
  },
]

export const certifications = [
  {
    title: "Software Development Program",
    issuer: "3MTT Nigeria",
    date: "December 2025",
    credentialUrl: "https://app.3mtt.training/verify?id=FE/23/96007466",
    image: "/3mtt-certificate.webp",
  },
]

export const contactInfo = {
  email: "adeyemiadigun12@gmail.com",
  phoneDisplay: "+234 708 820 1223",
  phoneHref: "tel:+2347088201223",
  whatsappHref: "https://wa.me/2347088201223",
  github: "https://github.com/Adeyemiadigun",
  githubLabel: "github.com/Adeyemiadigun",
  location: "Abeokuta, Nigeria · Remote · Mon to Fri",
  cvPath: "/Adeyemi-Mubarak-Full-Stack-CV.pdf",
}
