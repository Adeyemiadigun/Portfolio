export const projects = [
  {
    id: "agroguardian",
    title: "AgroGuardian AI",
    tagline: "Climate-Smart Agriculture Platform",
    description:
      "AI-powered platform for precision agriculture featuring crop diagnosis, livestock management, carbon credit calculation, and climate risk assessment. Won 3rd Place at the G-Spark Hackathon.",
    tech: ["Node.js", "React", "MongoDB", "Redis", "BullMQ", "Google AI", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://agroguardian-frontend.vercel.app/",
    githubUrl: "https://github.com/Adeyemiadigun",
    screenshot: "/agroguardian-hero.webp",
    featured: true,
    highlights: [
      "BullMQ/Redis queue workers for async AI processing",
      "Carbon credit engine with AI vision verification",
      "5-factor climate risk model (Drought, Flood, Heat, Pest, Disease)",
      "Species-specialized AI diagnosis for livestock",
    ],
  },
  {
    id: "ajocore",
    title: "AjoCore",
    tagline: "Digital Thrift & Cooperative Savings Platform",
    description:
      "The technical challenge: build a savings platform that handles ROSCA, ASCA, and Personal savings cycles while automating payouts. Clean Architecture with CQRS keeps the domain logic decoupled and testable, Hangfire schedules recurring sweeps, and Nomba's API handles virtual accounts and webhooks.",
    tech: ["C#", "ASP.NET Core", "CQRS", "MediatR", "PostgreSQL", "Hangfire", "Nomba", "React", "Clean Architecture"],
    liveUrl: "https://ajo-core-frontend-eta.vercel.app/",
    githubUrl: "https://github.com/Adeyemiadigun",
    screenshot: "/ajocore-hero.webp",
    featured: false,
    highlights: [
      "5-layer Clean Architecture with CQRS",
      "Automated payout sweeps via Hangfire recurring jobs",
      "ROSCA, ASCA, and Personal savings cycles",
      "Nomba API for virtual accounts and webhooks",
    ],
  },
  {
    id: "school-management",
    title: "School Management System",
    tagline: "Full LMS — Powers 300 Arundel Learning Center Live",
    description:
      "Freelance project delivered with a team of 3. A production-grade platform managing the complete school lifecycle for 300+ students — enrollment, class management, CBT exam delivery, auto/theory grading, result computation, report cards, and promotions. Built with .NET 9 Clean Architecture and 25+ API controllers.",
    tech: [".NET 9", "ASP.NET Core", "EF Core", "PostgreSQL", "JWT", "SignalR", "Hangfire", "React"],
    liveUrl: "https://300arundellearningcenter.com.ng/",
    githubUrl: "https://github.com/Adeyemiadigun",
    screenshot: "/arundel-full.webp",
    featured: false,
    highlights: [
      "25+ API endpoints — exams, classes, students, grades, report cards, promotions",
      "JWT with refresh token rotation, account lockout & CSRF protection",
      "Real-time notifications via SignalR + Hangfire background jobs",
      "Multi-level school support (Primary, Junior, Senior Secondary)",
      "Powers 300 Arundel Learning Center live in production",
    ],
  },
  {
    id: "coding-assessment",
    title: "Coding Assessment Web App",
    tagline: "Full-Stack Assessment Platform with AI-Powered Question Generation",
    description:
      "A comprehensive coding assessment platform supporting Admin, Instructor, and Student roles. Features AI-powered question generation via OpenRouter, multi-language code execution through Judge0 API, and a Monaco code editor. Clean Architecture with .NET 9 backend, PostgreSQL, Hangfire for background jobs, and a vanilla JS + Alpine.js frontend.",
    tech: [".NET 9", "ASP.NET Core", "EF Core", "PostgreSQL", "JWT", "Judge0", "Monaco Editor", "Alpine.js", "Tailwind CSS", "Hangfire", "OpenRouter AI", "FluentValidation", "Chart.js"],
    liveUrl: null,
    githubUrl: "https://github.com/Adeyemiadigun/FinalProject.git",
    screenshot: null,
    featured: false,
    highlights: [
      "AI question generation via OpenRouter with multiple model support",
      "Multi-language code execution via Judge0 API with Monaco Editor",
      "MCQ, Objective, and Code Challenge assessment types with dedicated grading strategies",
      "Three-role system: Admin, Instructor, Student with distinct dashboards",
      "Grading strategy pattern — MCQ, Objective, and Code Challenge grading engines",
    ],
  },
]

export const skills = [
  {
    category: "Languages",
    items: ["C#", "JavaScript", "Node.js", "TypeScript"],
  },
  {
    category: "Frameworks",
    items: [".NET", "ASP.NET Core", "EF Core", "Express.js", "React", "MediatR"],
  },
  {
    category: "Frontend",
    items: ["React", "Tailwind CSS", "Framer Motion", "Zustand", "React Query", "Alpine.js", "HTML/CSS"],
  },
  {
    category: "Databases",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    category: "Architecture",
    items: ["Clean Architecture", "CQRS", "DDD", "Microservices", "Repository Pattern", "SOLID"],
  },
  {
    category: "AI & LLMs",
    items: ["OpenRouter", "Google AI", "Prompt Engineering", "AI Integration"],
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "Git/GitHub", "CI/CD", "Vercel", "Render", "AWS S3", "Cloudinary"],
  },
]

export const experience = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    period: "Jun 2024 – Present",
    items: [
      "Delivered School Management System for Arundel Learning Center with a team of 3 — full LMS with exams, grading, and reporting",
      "Built AjoCore digital thrift platform with automated payout sweeps and Nomba payment integration",
      "Developed coding assessment platform with AI question generation and multi-language code execution",
    ],
  },
  {
    role: "Backend Developer",
    company: "Sysbeams",
    period: "Jan 2025 – Present",
    items: [
      "Built an automated university application portal implementing CQRS and Domain-Driven Design for 7-person team",
      "Co-developed Minaret Admission API handling full lifecycle — applications, Paystack fees, AWS S3 docs, PDF offers, hostel allocation",
      "Worked on IDH Sustainable Trade Initiative — backend service integration and internal API development",
    ],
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
