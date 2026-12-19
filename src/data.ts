// Pure data module - no React or component dependencies.
// Icon identifiers are resolved at render time in CertificationsSection.

export const BLOG_URL = "https://blog.sahayasavari.dev";

export interface Article {
  title: string;
  excerpt: string;
  date: string;
  readingTime: number;
  image: string;
  url: string;
  category: string;
  content?: string;
  keyTakeaways?: string[];
}

export const ARTICLES: Article[] = [
  {
    title:
      "Demystifying Core Web Vitals & Technical SEO: Lessons from Production Audits at HodoLabs",
    excerpt:
      "Practical insights from conducting on-page SEO audits, optimizing Largest Contentful Paint (LCP) performance, and restructuring JSON-LD schemas across production web properties.",
    date: "August 2026",
    readingTime: 5,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    url: `${BLOG_URL}/blog/core-web-vitals-seo-hodolabs`,
    category: "Web Performance & SEO",
    keyTakeaways: [
      "Interaction gates (scroll, touch, keydown) prevent heavy hero video streaming from inflating W3C LCP times.",
      "Strict aspect-ratio sizing and layout reserve blocks drop Cumulative Layout Shift (CLS) to an absolute 0.00.",
      "Interlinked schema graphs (@graph with Person, WebSite, and TechArticle) maximize search engine entity discovery.",
    ],
    content: `During my tenure as a Digital Marketing Intern at HodoLabs, the single most common culprit behind poor Google PageSpeed scores was not server latency - it was unmeasured client-side layout thrashing and deferred media rendering.

Key optimizations implemented across audit projects:

1. Locking LCP Before Heavy Background Media
Chrome's Performance Observer measures the Largest Contentful Paint until the first qualifying user interaction. If a 10MB hero video begins buffering on mouse movement, the browser may keep LCP open for 15+ seconds. By preloading a tiny 7KB WebP poster and delaying video initialization until genuine interaction events occur, LCP immediately locks in under 2.0 seconds.

2. Deterministic Layout Reservations
Cumulative Layout Shift (CLS) often spikes because modern particle canvases or dynamic title wrappers lack hard-coded dimensions during font-swap. Enforcing aspect-ratio containers and setting min-height: 0 removes shifting entirely.

3. Entity-Driven Schema Graphs
Search engines prioritize structured identity. Linking author, credential, and organization nodes within an unified JSON-LD graph enables Google's Knowledge Graph to verify author authority effortlessly.`,
  },
  {
    title: "Offline-First Web Apps: Managing State and Persistence with React & IndexedDB",
    excerpt:
      "A deep dive into Daily Spark's engineering: constructing a zero-latency habit tracking platform with local-first IndexedDB persistence, zero telemetry scripts, and instant cold-boots.",
    date: "July 2026",
    readingTime: 4,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
    url: `${BLOG_URL}/blog/offline-first-indexeddb-react`,
    category: "Full Stack",
    keyTakeaways: [
      "Wrapping asynchronous IndexedDB operations in lightweight custom hooks prevents UI frame drops.",
      "Client-side state synchronization guarantees zero-latency interaction even under offline airplane mode.",
      "A privacy-first zero-tracking footprint eliminates cookie consent friction and improves consumer trust.",
    ],
    content: `Mental wellness and habit tracking apps frequently suffer from cloud bloat: tracking pixels, heavy database sync locks, and slow cold-start auth checks.

With Daily Spark, we took an intentionally contrarian engineering approach: 100% offline-first.

1. High-Performance IndexedDB Storage
LocalStorage caps storage at 5MB and runs synchronously on the main JavaScript thread, causing micro-stutters during heavy JSON serialization. By wrapping IndexedDB in an asynchronous transactional store, we achieved sub-5ms write latencies without blocking UI animations.

2. Hardware-Accelerated Micro-Interactions
Every habit completion triggers spring physics driven by CSS transforms rather than continuous JavaScript re-renders. The entire application bundle weighs under 90KB gzip, ensuring lightning-fast load times even on spotty 3G networks.`,
  },
];

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectTheme {
  bg: string;
  border: string;
  glow: string;
  tagBg: string;
  tagText: string;
  iconBg: string;
  iconColor: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  desc: string;
  stack: string;
  link: string;
  status: string;
  github: string;
  image?: string;
  longDesc: string;
  metrics: ProjectMetric[];
  features: string[];
  problem: string;
  architecture: string;
  techStack: string[];
  challenges: string;
  results: string;
  lessonsLearned: string;
  futureImprovements?: string;
  theme: ProjectTheme;
}

export const PROJECTS: Project[] = [
  {
    id: "nelsync-ai",
    title: "NelSync AI",
    tag: "AI & Agriculture",
    desc: "Overall Champion of the AIxcelerate 2026 AI Innovation Hackathon (66 teams). An AI layer for paddy procurement in Tamil Nadu with four stages: predict, optimize, schedule, and monitor.",
    stack: "Python · Machine Learning · Analytics",
    link: "https://lnkd.in/ghBUvf4P",
    status: "Hackathon Champion",
    github: "",
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1000&auto=format&fit=crop&q=80",
    longDesc:
      "NelSync AI is an AI layer for paddy procurement in Tamil Nadu structured across four operational stages: predict, optimize, schedule, and monitor. Built by a team of four led by Jeeva Loganathan, the project won Overall Champion out of 66 teams at the AIxcelerate 2026 Multidisciplinary AI Innovation Hackathon at Dhanalakshmi Srinivasan University. Stage 1 scored 95/100 (Rank 2); Stage 2 advanced to Top 48 to build the MVP; the Final reached Top 12 with a 3-minute pitch and live Q&A. Sahaya's contribution: built the first pitch deck, drove the research behind the final presentation, coordinated the team, and led Q&A prep.",
    metrics: [
      { label: "Award", value: "Overall Champion (66 Teams)" },
      { label: "Team", value: "Team of 4 (Led by Jeeva L.)" },
      { label: "My Contribution", value: "Pitch Deck, Research & Q&A Prep" },
    ],
    features: [
      "Predictive Volume Forecasting (Stage 1)",
      "Procurement Capacity Optimization (Stage 2)",
      "Dynamic Arrival Scheduling (Stage 3)",
      "Real-Time Center Flow Monitoring (Stage 4)",
    ],
    problem:
      "Paddy grain procurement in Tamil Nadu direct procurement centers experiences severe bottlenecking, unpredictable grain arrival volumes, and prolonged farmer wait times.",
    architecture:
      "Four-stage procurement optimization framework: Stage 1 (Predict regional arrivals), Stage 2 (Optimize center capacity), Stage 3 (Schedule delivery slots), and Stage 4 (Monitor center flow).",
    techStack: ["Python", "Machine Learning", "Data Analytics", "Logistics Optimization"],
    challenges:
      "Designing multi-variable scheduling models under realistic rural infrastructure constraints and defending the solution during rigorous hackathon Q&A rounds.",
    results:
      "Stage 1 score of 95/100 (Rank 2), Top 48 MVP development in Stage 2, and 1st Place Overall Championship victory following the Top 12 pitch at AIxcelerate 2026.",
    lessonsLearned:
      "Thorough problem-space research, crisp pitch deck storytelling, and disciplined Q&A preparation were decisive factors in translating technical models into championship wins.",
    futureImprovements:
      "Integrate live mandi price indexes and automated government procurement portal sync.",
    theme: {
      bg: "linear-gradient(180deg, rgba(5,150,105,0.4) 0%, rgba(15,23,42,0.8) 100%)",
      border: "rgba(52,211,153,0.3)",
      glow: "rgba(52,211,153,0.15)",
      tagBg: "rgba(52,211,153,0.2)",
      tagText: "#a7f3d0",
      iconBg: "rgba(52,211,153,0.15)",
      iconColor: "#a7f3d0",
    },
  },
  {
    id: "vibecraft-2026",
    title: "VibeCraft 2026 (NeuraGenZers)",
    tag: "Campus Web Suite",
    desc: "Top 5 Finalist (out of 110 teams, 440 participants) at VibeCraft 2026 (SRM IST Trichy, YUVA'26). Two campus web apps combined into one live deployment: Student Attendance Predictor & Planner and Free Class Locator & Smart Search Floor Manager.",
    stack: "Next.js 16 · React 19 · TypeScript · Tailwind CSS · Gemini API · Vercel",
    link: "https://neuragenzers.vercel.app/",
    status: "Top 5 Finalist (out of 110 teams)",
    github: "",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&auto=format&fit=crop&q=80",
    longDesc:
      "Built during VibeCraft 2026 at SRM IST Trichy (YUVA'26) by Team NeuraGenZers, securing Top 5 Finalist standing out of 110 teams (440 participants). Combines two campus utility applications into a single live deployment: Round 1 Attendance Predictor & Planner and Round 2 Free Class Locator & Smart Search Floor Manager.",
    metrics: [
      { label: "Award", value: "Top 5 Finalist (110 Teams)" },
      { label: "Dataset", value: "13 Sections, 120 Subjects" },
      { label: "My Role", value: "Web Dev & Deployment" },
    ],
    features: [
      "Subject-wise attendance tracking & projections (75% threshold / 90% target)",
      "Detention risk detection & health visualization charts",
      "On-duty (OD) and medical leave simulator with rule-based advisor chatbot",
      "Floor-wise room grid, filters, and AI natural-language room search",
      "Deterministic real-time availability checks",
    ],
    problem:
      "Students lack visibility into dynamic attendance projections to prevent detention, while faculty and students struggle to locate free classrooms across campus in real time.",
    architecture:
      "Built with Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, Recharts 3, and Gemini API. Scanned physical timetables were digitized into CSVs with OCR and verified against original records. Completed Round 1 and Round 2 Phase 1, skipping Phase 2 to ship one unified, stable deployment on Vercel.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS v4",
      "Recharts 3",
      "Gemini API",
      "Vercel",
    ],
    challenges:
      "Transforming noisy scanned timetable images into 120 verified structured subject records and delivering a unified dual-app production build under hackathon deadline constraints.",
    results:
      "Achieved Top 5 Finalist standing out of 110 participating teams (440 participants) at VibeCraft 2026 and shipped a responsive, live deployment on Vercel.",
    lessonsLearned:
      "Disciplined scope management - focusing on delivering a rock-solid Round 1 and Round 2 Phase 1 rather than overextending into unstable Phase 2 features - enabled shipping a complete, working product under competition time limits.",
    futureImprovements:
      "Incorporate automated timetable synchronization with the university portal.",
    theme: {
      bg: "linear-gradient(180deg, rgba(14,116,144,0.4) 0%, rgba(15,23,42,0.8) 100%)",
      border: "rgba(6,182,212,0.3)",
      glow: "rgba(6,182,212,0.15)",
      tagBg: "rgba(6,182,212,0.2)",
      tagText: "#67e8f9",
      iconBg: "rgba(6,182,212,0.15)",
      iconColor: "#67e8f9",
    },
  },
  {
    id: "daily-spark",
    title: "Daily Spark",
    tag: "Productivity App",
    desc: "A calm, offline-first habit and streak tracker built with React 19, TypeScript, Vite, Tailwind CSS v4, and TanStack Router, shipping as a PWA, Capacitor Android APK, and Tauri 2 desktop app.",
    stack: "React 19 · TypeScript · Capacitor · Tauri 2",
    link: "https://dailyspark.sahayasavari.dev/",
    status: "Live",
    github: "https://github.com/sahaya-savari/daily-spark",
    image: "/projects/daily-spark-og.png",
    longDesc:
      "Daily Spark is an offline-first, local-first habit and streak tracker built around calm consistency (no accounts, no ads, no analytics). Features a 6-month dither activity heatmap, 1-tap check-ins with procedural Web Audio micro-ticks and mobile haptics, sandbox-validated JSON/CSV/Markdown exports, configurable midnight rollover, and SHA-256 PIN/biometric lock.",
    metrics: [
      { label: "Quality", value: "452/452 Tests Passing" },
      { label: "Platforms", value: "Web PWA, Android & Desktop" },
      { label: "Architecture", value: "100% Offline-First" },
    ],
    features: [
      "1-Tap Habit Check-In, Swipe Gestures & Vacation Freeze",
      "6-Month Dither Heatmap & Calm Streak Milestones",
      "Sandbox-Validated JSON Backup, CSV & Markdown Export",
      "SHA-256 PIN Lock, Biometric Unlock & Procedural Web Audio",
    ],
    problem:
      "Traditional habit trackers require cloud accounts, clutter the UI with social feeds, and punish missed days with anxiety-inducing streak resets.",
    architecture:
      "Reactive local-storage store with normalized date keys (configurable midnight rollover), staging-validated backup sandbox, PWA service worker, Capacitor Android bridge, and Tauri 2 desktop packaging.",
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "TanStack Router",
      "Vite",
      "Capacitor",
      "Tauri 2",
    ],
    challenges:
      "Handling date-time streak calculation across different timezones entirely offline without a server.",
    results:
      "Shipped a working web app and Android build with IndexedDB persistence for offline habit tracking.",
    lessonsLearned:
      "Client-side storage management and IndexedDB performance optimization for mobile viewports.",
    futureImprovements: "Add local notification reminders and cross-device sync options.",
    theme: {
      bg: "linear-gradient(180deg, rgba(88,28,135,0.4) 0%, rgba(15,23,42,0.8) 100%)",
      border: "rgba(168,85,247,0.3)",
      glow: "rgba(168,85,247,0.15)",
      tagBg: "rgba(168,85,247,0.2)",
      tagText: "#d8b4fe",
      iconBg: "rgba(168,85,247,0.15)",
      iconColor: "#d8b4fe",
    },
  },
  {
    id: "prepmind-ai",
    title: "PrepMind AI",
    tag: "Exam Prep & AI Tutoring",
    desc: "Web-based exam prep and AI tutoring platform implementing RAG, contextual passage retrieval, source citations, authentication, and notes storage.",
    stack: "React · TypeScript · Node.js · Express.js · Supabase · PostgreSQL · RAG",
    link: "https://prep-weblearning.vercel.app/",
    status: "Live",
    github: "https://github.com/sahaya-savari/PrepMind",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80",
    longDesc:
      "PrepMind AI is a full-stack exam preparation platform implementing Retrieval-Augmented Generation (RAG) with contextual passage retrieval, Gemini embeddings, source citations, document-based AI tutoring (Google Gemini API, Groq API, and NVIDIA NIM integrations with fallback handling), Supabase/PostgreSQL authentication and session management, password reset, and database-backed notes storage.",
    metrics: [
      { label: "Status", value: "Live" },
      { label: "AI Stack", value: "RAG, Gemini, Groq, NVIDIA NIM" },
      { label: "Backend", value: "Node.js, Express, Supabase" },
    ],
    features: [
      "Retrieval-Augmented Generation (RAG) with contextual passage retrieval & citations",
      "Document-based AI tutoring (Gemini, Groq, NVIDIA NIM integrations & fallback)",
      "User authentication, registration, login, session management & password reset",
      "Database-backed notes storage with Supabase and PostgreSQL",
    ],
    problem:
      "Students preparing for technical topics require structured study tools and grounded AI tutoring that remains resilient during external AI service interruptions.",
    architecture:
      "React and TypeScript frontend paired with Node.js/Express.js API routes, Supabase/PostgreSQL storage, authentication flows, Gemini embeddings, RAG retrieval modules, and multi-provider LLM fallback logic.",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "RAG",
      "Gemini API",
      "Groq API",
      "NVIDIA NIM",
      "Vercel",
    ],
    challenges:
      "Coordinating document retrieval, multi-provider AI fallbacks, and authenticated session/notes workflows across frontend and server modules.",
    results:
      "Implemented full-stack RAG, tutoring, authentication, and notes modules in the public repository with a live deployment on Vercel.",
    lessonsLearned:
      "Separating retrieval, provider fallback, and persistence layers makes AI-assisted learning applications easier to maintain and degrade gracefully.",
    futureImprovements: "Add customizable practice quiz generation from student notes.",
    theme: {
      bg: "linear-gradient(180deg, rgba(6,78,59,0.4) 0%, rgba(15,23,42,0.8) 100%)",
      border: "rgba(16,185,129,0.3)",
      glow: "rgba(16,185,129,0.15)",
      tagBg: "rgba(16,185,129,0.2)",
      tagText: "#6ee7b7",
      iconBg: "rgba(16,185,129,0.15)",
      iconColor: "#6ee7b7",
    },
  },
  {
    id: "sli-vault",
    title: "SLI Vault",
    tag: "Cross-Platform App",
    desc: "A minimal, private, local-first library for links, Markdown notes, and images on Android, Windows, and Linux built with Flutter 3.47, Dart 3.13, and SQLite.",
    stack: "Flutter 3.47 · Dart 3.13 · SQLite",
    link: "https://sahaya-savari.github.io/sli-vault/",
    status: "Live",
    github: "https://github.com/sahaya-savari/sli-vault",
    image: "/projects/sli-vault-og.png",
    longDesc:
      "SLI Vault (v1.0.1) is a 100% offline cross-platform Flutter application for saving links, Markdown notes, and images into app-private SQLite storage with zero accounts, zero cloud sync, and zero telemetry. Includes OpenGraph link previews, dominant color palette extraction, portable SHA-256 verified ZIP v3 backups, signed Android/Windows/Linux releases, F-Droid recipe, and a live streaming Android browser demo.",
    metrics: [
      { label: "Platforms", value: "Android, Windows & Linux" },
      { label: "Storage", value: "100% Local SQLite" },
      { label: "Release", value: "v1.0.1 Signed FOSS (MIT)" },
    ],
    features: [
      "Links, Markdown Notes (JetBrains Mono) & Color Palette Extractor",
      "Tag Ribbon, Tag Cloud, Domain Filters & Reader Mode",
      "Portable ZIP v3 Backups (SHA-256) & Formula-Safe CSV Export",
      "Biometric Lock, 3 Visual Styles & OLED Black Theme",
    ],
    problem:
      "Bookmark managers and note apps typically lock personal links, screenshots, and notes behind cloud accounts, subscriptions, and analytics trackers.",
    architecture:
      "Built with Flutter 3.47 and Dart 3.13 using sqflite on Android and sqflite_common_ffi on Windows/Linux, paired with SHA-256 verified portable ZIP v3 backups, OpenGraph metadata extraction, and a companion Vite + TanStack Start showcase website.",
    techStack: ["Flutter", "Dart", "SQLite", "sqflite", "Android", "Windows", "Linux"],
    challenges:
      "Maintaining consistent SQLite persistence, portable backup/restore compatibility across archive versions, and responsive layouts across mobile and desktop targets.",
    results:
      "Shipped v1.0.1 signed releases across Android, Windows, and Linux, verified F-Droid packaging recipe, and launched an interactive browser APK demo.",
    lessonsLearned:
      "Designing strict local-first schemas and verifiable ZIP export formats gives users true data ownership without cloud infrastructure.",
    futureImprovements:
      "Complete F-Droid 90-day listing milestone and expand community translations.",
    theme: {
      bg: "linear-gradient(180deg, rgba(180,83,9,0.35) 0%, rgba(15,23,42,0.8) 100%)",
      border: "rgba(245,158,11,0.3)",
      glow: "rgba(245,158,11,0.15)",
      tagBg: "rgba(245,158,11,0.2)",
      tagText: "#fcd34d",
      iconBg: "rgba(245,158,11,0.15)",
      iconColor: "#fcd34d",
    },
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    tag: "Web Development",
    desc: "A modern AI Engineer portfolio website built with React, TypeScript, Vite, and Framer Motion featuring glassmorphism design, interactive AI assistant, and lazy-loaded sections.",
    stack: "React · TypeScript · Vite",
    link: "https://sahayasavari.dev",
    status: "Live",
    github: "https://github.com/sahaya-savari/portfolio",
    image: "/og-image.jpg",
    longDesc:
      "A masterclass in modern frontend development, this portfolio leverages Framer Motion for liquid-smooth animations and hardware-accelerated transitions. It features a custom glassmorphism design system, responsive grids, and an isolated state architecture for maximum performance.",
    metrics: [
      { label: "Core Tech", value: "React, Framer Motion" },
      { label: "Performance", value: "Sub-second Load" },
      { label: "Design", value: "Glassmorphism" },
    ],
    features: [
      "Custom UI Engine",
      "Hardware Accelerated Motion",
      "Responsive Layout Architecture",
      "Interactive AI Assistant",
    ],
    problem:
      "Standard portfolios fail to communicate the technical depth and design sensibility of a modern AI Engineer, Python Developer, and Full Stack Developer.",
    architecture:
      "Single Page Application built with React, Vite, and Tailwind CSS. Framer Motion drives all transitions. No traditional router - all sections are in-page with lazy intersection loading to preserve 'liquid' scroll state.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    challenges:
      "Achieving 60fps glassmorphism and spring animations without causing layout thrashing on mobile devices.",
    results:
      "Built with lazy section rendering, manual Vite chunk splitting, and IntersectionObserver-based loading. Implements accessible tab patterns following WCAG 1.3.1 guidelines. Deployed on Firebase Hosting.",
    lessonsLearned:
      "Using absolute DOM offset measurements instead of relying on offsetParent trees resolves critical layout bugs in complex tracks.",
    futureImprovements:
      "Add full offline-first capabilities using Service Workers, introduce a theme preference toggler (dark/light), and automate build performance testing in CI.",
    theme: {
      bg: "linear-gradient(180deg, rgba(30,58,138,0.4) 0%, rgba(15,23,42,0.8) 100%)",
      border: "rgba(59,130,246,0.3)",
      glow: "rgba(59,130,246,0.15)",
      tagBg: "rgba(59,130,246,0.2)",
      tagText: "#93c5fd",
      iconBg: "rgba(59,130,246,0.15)",
      iconColor: "#93c5fd",
    },
  },
];

export interface LanguageProficiency {
  language: string;
  proficiency: string;
}

export const TOP_SKILLS = ["PostgreSQL", "Node.js", "React.js"] as const;

export const LANGUAGES: LanguageProficiency[] = [
  { language: "Tamil", proficiency: "Native or Bilingual" },
  { language: "English", proficiency: "Limited Working" },
  { language: "Hindi", proficiency: "Elementary" },
];

export const CAREER_PROFILE = {
  headline:
    "M.Sc. Artificial Intelligence Student | Aspiring AI/ML Engineer and Full-Stack Developer | Python, React and TypeScript",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Engineering",
    "Full-Stack Development",
    "Backend Development",
    "Data Science",
  ],
  availability:
    "Open to internships, graduate opportunities, and entry-level roles (remote, hybrid, or relocation)",
} as const;

export const CONTACT_INFO = {
  name: "Sahaya Savari F",
  headline: CAREER_PROFILE.headline,
  location: "Madurai, Tamil Nadu, India",
  email: "contact@sahayasavari.dev",
  primaryEmail: "contact@sahayasavari.dev",
  phone: "+91 6385648514",
  phoneDisplay: "+91 6385648514",
  phoneRaw: "6385648514",
  linkedin: "https://www.linkedin.com/in/sahaya-savari",
  github: "https://github.com/sahaya-savari",
  gitlab: "https://gitlab.com/sahaya-savari",
  website: "https://sahayasavari.dev",
};

export interface FeaturedCredential {
  prefix?: string;
  rank?: string;
  title: string;
  issuer: string;
  issueDate?: string;
  credentialId?: string;
  verifyUrl?: string;
  linkedinUrl?: string;
  pdfPath?: string;
  score?: string;
  credits?: string | number;
  skills?: string[];
  desc?: string;
  image?: string;
}

export const FEATURED_CREDENTIALS: FeaturedCredential[] = [
  {
    rank: "01",
    title: "IBM Data Analyst Professional Certificate",
    issuer: "IBM (Coursera)",
    issueDate: "28 August 2024",
    credentialId: "DDWFE1NB25DZ",
    verifyUrl: "https://coursera.org/verify/professional-cert/DDWFE1NB25DZ",
    image: "/certificates/ibm-data-analyst-cert.jpg?v=hd3",
    skills: [
      "Python",
      "SQL",
      "Microsoft Excel",
      "Data Analysis",
      "Data Visualization",
      "Dashboard Creation",
      "Data Storytelling",
      "IBM Cognos Analytics",
      "Data Wrangling",
      "Exploratory Data Analysis",
    ],
    desc: "Completed the IBM Data Analyst Professional Certificate covering Excel, SQL, Python, Data Visualization, Dashboards, Data Analysis, Relational Databases, Jupyter Notebooks, and IBM Cognos Analytics through hands-on projects and real-world datasets.",
  },
  {
    rank: "02",
    title: "Yuva AI for All (Tamil)",
    issuer: "National Institute of Electronics and Information Technology (NIELIT) / Skill India",
    issueDate: "16 March 2026",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    image: "/certificates/nielit-ai-cert-redacted-40f88e7e.jpg",
    skills: ["Prompt Engineering", "Accurate Prompting", "Generative AI", "Responsible AI"],
    desc: "Completed the 4 Hours 30 Minutes Skill India initiative course issued by NIELIT (recognised by NCVET) covering Generative AI fundamentals, prompt engineering, and responsible AI practices.",
  },
  {
    rank: "03",
    title: "Introduction to Machine Learning (Tamil)",
    issuer: "NPTEL / IIT Madras",
    issueDate: "March 2026",
    credentialId: "NPTEL26CS73S470101904",
    verifyUrl: "https://nptel.ac.in/noc/E_Certificate/NOC26CS73S47010190403177914",
    image: "/certificates/nptel-ml-cert.jpg?v=hd3",
    score: "53%",
    credits: 3,
    skills: [
      "Machine Learning",
      "Artificial Intelligence",
      "Classification",
      "Regression",
      "Model Evaluation",
      "Data Analysis",
    ],
    desc: "Completed NPTEL IIT Madras certification in Introduction to Machine Learning (Tamil), covering machine learning fundamentals, classification, regression, model evaluation, and practical AI concepts.",
  },
  {
    rank: "04",
    title: "Web Development and Software Engineering",
    issuer: "HodoLabs Technologies",
    issueDate: "18 June 2026",
    credentialId: "HL/TRN/SJCT/2026/822",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    image: "/certificates/hodolabs-training-cert-redacted-9ac4c530.webp",
    skills: [
      "Web Development",
      "Software Engineering",
      "React.js",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "Git & GitHub",
      "Responsive UI",
    ],
    desc: "Completed software engineering and web development training covering modern web architecture, responsive frontend design, REST API integration, and Git version control workflows.",
  },
];

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  type: string;
  highlights: string[];
  skills: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    company: "HodoLabs Technologies Pvt. Ltd.",
    location: "Remote",
    role: "Digital Marketing Intern",
    period: "June 2026 - Present",
    type: "Internship",
    highlights: [
      "Conduct technical SEO audits, website performance analysis, and keyword research across 5 client websites.",
      "Analyze metadata, technical issues, and website improvement recommendations using Ubersuggest and Google PageSpeed Insights.",
      "Support Google Business Profile optimization and maintain structured reporting in Google Sheets.",
    ],
    skills: [
      "Digital Marketing",
      "Technical SEO",
      "Keyword Research",
      "Google PageSpeed Insights",
      "Ubersuggest",
      "Google Business Profile",
      "Google Sheets",
      "Metadata Analysis",
    ],
  },
  {
    company: "HodoLabs Technologies",
    location: "Remote",
    role: "Web Development and Software Engineering Trainee",
    period: "15 May 2026 - 14 June 2026",
    type: "Training",
    highlights: [
      "Completed a 1-month training program covering web development and software engineering fundamentals.",
      "Practiced responsive frontend development with React.js, backend fundamentals with Node.js and PostgreSQL, and REST APIs.",
      "Applied Git & GitHub version control workflows through project-based assignments.",
    ],
    skills: [
      "Web Development",
      "Software Engineering",
      "React.js",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "Git & GitHub",
    ],
  },
];

export interface HonorMedia {
  url: string;
  caption: string;
  type?: "photo" | "certificate" | "poster" | "trophy";
}

export interface HonorAward {
  title: string;
  event: string;
  organizer: string;
  date: string;
  badge: string;
  category?: string;
  badgeVariant?: "gold" | "silver" | "cyan" | "purple";
  desc: string;
  summary?: string;
  linkedinUrl?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  image?: string;
  coverImage?: string;
  images?: HonorMedia[];
  tags?: string[];
  projectTitle?: string;
  projectDescription?: string;
  teamName?: string;
  teamMembers?: string[];
  role?: string;
  highlights?: string[];
}

export const HONORS_AND_AWARDS: HonorAward[] = [
  {
    title: "Overall Champion - AIxcelerate 2026 Hackathon",
    event: "AIxcelerate 2026 (Multidisciplinary AI Innovation Hackathon)",
    organizer: "Dhanalakshmi Srinivasan University, Tiruchirappalli (with DefineInfoTech)",
    date: "September 2026",
    badge: "Overall Champion",
    category: "Competition",
    badgeVariant: "gold",
    desc: "Team NelSync AI (Team DIT-029, team of 4 led by Jeeva Loganathan) won Overall Champion out of 66 competing teams at AIxcelerate 2026, earning an INR 8,000 cash prize, championship shield, and certificates. Stage 1 scored 95/100 (Rank 2), Stage 2 reached Top 48, and the Final reached Top 12. My contributions: initial pitch deck preparation, problem statement research, technical presentation preparation, final presentation research, team coordination, and Q&A preparation.",
    summary:
      "Team NelSync AI (DIT-029, led by Jeeva Loganathan) won Overall Champion out of 66 teams at AIxcelerate 2026 (INR 8,000 cash prize, championship shield, and certificates). Contributed pitch deck preparation, problem statement research, technical presentation preparation, team coordination, and Q&A preparation.",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    caseStudyUrl: "/projects/nelsync-ai",
    image: "/achievements/aixcelerate-presentation.jpg?v=hd3",
    coverImage: "/achievements/aixcelerate-presentation.jpg?v=hd3",
    teamName: "NelSync AI (Team DIT-029)",
    teamMembers: [
      "Jeeva Loganathan (Team Leader)",
      "Sahaya Savari F (Pitch Deck, Research, Coordination & Q&A Prep)",
      "Nandakumaaran N I",
      "Chris Matthew",
    ],
    role: "Pitch Deck, Research, Team Coordination & Q&A Preparation",
    projectTitle: "NelSync AI - Smart Paddy Procurement Optimization",
    projectDescription:
      "A four-stage agricultural logistics concept for Direct Purchase Centres (DPCs) covering prediction, optimization, scheduling, and monitoring to reduce paddy procurement bottlenecks.",
    highlights: [
      "Team NelSync AI (DIT-029) won Overall Champion out of 66 competing teams",
      "Stage 1: 95/100 (Rank 2) | Stage 2: Top 48 | Final: Top 12",
      "Awarded INR 8,000 cash prize, championship shield, and certificates",
      "Individual contribution: initial pitch deck, problem statement research, technical presentation preparation, team coordination, and Q&A preparation",
    ],
    tags: ["Artificial Intelligence", "Agricultural Logistics", "Research", "Presentation"],
    images: [
      {
        url: "/achievements/aixcelerate-presentation.jpg?v=hd3",
        caption: "Sahaya Savari F presenting NelSync AI during the AIxcelerate 2026 hackathon",
        type: "photo",
      },
      {
        url: "/achievements/aixcelerate-stage.jpg?v=hd3",
        caption:
          "Stage presentation ceremony receiving the Overall Champion shield, cheque, and certificates at Dhanalakshmi Srinivasan University",
        type: "photo",
      },
      {
        url: "/achievements/aixcelerate-cert.jpg?v=hd3",
        caption:
          "Official Certificate of Achievement awarded to Sahaya Savari F as Overall Champion of AIxcelerate 2026",
        type: "certificate",
      },
      {
        url: "/achievements/aixcelerate-poster.jpg?v=hd3",
        caption:
          "Official Winners Announcement poster featuring DIT-029 NelSync AI (St. Joseph's College) as Overall Champion",
        type: "poster",
      },
    ],
  },
  {
    title: "First Prize (Quiz) & Second Prize (CTF) - BOOTFEST 2K26",
    event: "BOOTFEST 2K26 (Intercollegiate Technical Symposium)",
    organizer: "Bishop Heber College, Tiruchirappalli",
    date: "March 12, 2026",
    badge: "Dual Podium Finish",
    category: "Intercollegiate Symposium",
    badgeVariant: "gold",
    desc: "Earned First Prize in Quiz and Second Prize in Capture the Flag at BOOTFEST 2K26, contributing to St. Joseph's College winning the Overall Runner-up Trophy.",
    summary:
      "Won First Prize in Quiz and Second Prize in Capture the Flag, and contributed to St. Joseph's College winning the Overall Runner-up Trophy.",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    image: "/achievements/bootfest-trophy.jpg?v=hd3",
    coverImage: "/achievements/bootfest-trophy.jpg?v=hd3",
    teamName: "St. Joseph's College Delegation",
    teamMembers: ["Sahaya Savari F", "St. Joseph's College Delegation"],
    role: "Participant (Quiz & CTF)",
    highlights: [
      "Personal achievement: First Prize in Quiz",
      "Personal achievement: Second Prize in Capture the Flag (CTF)",
      "Team contribution: Contributed to St. Joseph's College winning the Overall Runner-up Trophy",
    ],
    tags: ["Quiz", "Capture the Flag (CTF)", "Cybersecurity", "Intercollegiate Symposium"],
    images: [
      {
        url: "/achievements/bootfest-trophy.jpg?v=hd3",
        caption: "BOOTFEST 2K26 Overall Runner-up Trophy won by St. Joseph's College",
        type: "trophy",
      },
      {
        url: "/achievements/bootfest-team.jpg?v=hd3",
        caption:
          "St. Joseph's College delegation on stage with the Overall Runner-up Trophy at Bishop Heber College",
        type: "photo",
      },
      {
        url: "/achievements/bootfest-stage.jpg?v=hd3",
        caption: "Stage certificate and medal presentation ceremony",
        type: "photo",
      },
      {
        url: "/achievements/bootfest-quiz-cert.jpg?v=hd3",
        caption: "Official Winner Certificate (First Prize) in Quiz awarded to Sahaya Savari F",
        type: "certificate",
      },
      {
        url: "/achievements/bootfest-ctf-cert.jpg?v=hd3",
        caption:
          "Official Runner-up Certificate (Second Prize) in Capture the Flag awarded to Sahaya Savari F",
        type: "certificate",
      },
    ],
  },
  {
    title: "5th Place - VibeCraft Season 2026",
    event: "VibeCraft Season 2026 (YUVA 2026)",
    organizer: "Neuro Tech Titans, SRM IST Tiruchirappalli",
    date: "September 2026",
    badge: "5th Place",
    category: "Hackathon",
    badgeVariant: "cyan",
    desc: "Team NeuraGenZers placed 5th out of 110 teams (440 participants) at VibeCraft Season 2026 (SRM IST Tiruchirappalli, YUVA 2026), building Attendance Predictor and Planner and Free Class Locator and Smart Timetable Search.",
    summary:
      "Team NeuraGenZers placed 5th out of 110 teams (440 participants) at VibeCraft Season 2026, SRM IST Tiruchirappalli.",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    image: "/achievements/vibecraft-team.jpg?v=hd3",
    coverImage: "/achievements/vibecraft-team.jpg?v=hd3",
    teamName: "NeuraGenZers",
    teamMembers: ["Sahaya Savari F", "NeuraGenZers Team"],
    role: "Team Member (Web Development & Deployment)",
    highlights: [
      "5th Place out of 110 competing teams (440 participants)",
      "Built Attendance Predictor and Planner and Free Class Locator and Smart Timetable Search",
      "Certificate of Achievement awarded to Team NeuraGenZers",
    ],
    tags: ["Hackathon", "YUVA 2026", "Next.js", "Campus Web Apps"],
    images: [
      {
        url: "/achievements/vibecraft-team.jpg?v=hd3",
        caption: "Team NeuraGenZers at VibeCraft Season 2026, SRM IST Tiruchirappalli",
        type: "photo",
      },
      {
        url: "/achievements/vibecraft-cert.jpg?v=hd3",
        caption: "Certificate of Achievement awarded to Sahaya Savari F for 5th Place",
        type: "certificate",
      },
      {
        url: "/achievements/vibecraft-poster.jpg?v=hd3",
        caption: "Official Winners Announcement featuring Team NeuraGenZers in 5th Place",
        type: "poster",
      },
    ],
  },
  {
    title: "Interdepartmental Contest Winner - Achievers Day 2026",
    event: "Achievers Day 2026",
    organizer: "St. Joseph's College (Autonomous), Tiruchirappalli",
    date: "March 2026",
    badge: "Certificate of Merit",
    category: "Academic Merit",
    badgeVariant: "purple",
    desc: "Awarded Certificate of Merit as Interdepartmental Contest Winner at Achievers Day 2026, St. Joseph's College (Autonomous), Tiruchirappalli.",
    summary:
      "Awarded Certificate of Merit as Interdepartmental Contest Winner during Achievers Day 2026 at St. Joseph's College.",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    image: "/achievements/achievers-day-portrait.jpg?v=hd3",
    coverImage: "/achievements/achievers-day-portrait.jpg?v=hd3",
    teamName: "St. Joseph's College",
    teamMembers: ["Sahaya Savari F"],
    role: "Interdepartmental Contest Winner",
    highlights: [
      "Certificate of Merit awarded at Achievers Day 2026",
      "Recognized as Interdepartmental Contest Winner",
    ],
    tags: ["St. Joseph's College", "Achievers Day 2026", "Certificate of Merit"],
    images: [
      {
        url: "/achievements/achievers-day-portrait.jpg?v=hd3",
        caption:
          "Sahaya Savari F holding the Certificate of Merit at St. Joseph's College during Achievers Day 2026",
        type: "photo",
      },
      {
        url: "/achievements/achievers-day-cert.jpg?v=hd3",
        caption: "Official Certificate of Merit awarded for Interdepartmental Contest Winner",
        type: "certificate",
      },
    ],
  },
  {
    title: "Event In-Charge (Treasure Titans) - AION 2K26",
    event: "AION 2K26 (State-Level Technical Symposium)",
    organizer: "Department of Artificial Intelligence, St. Joseph's College (Autonomous)",
    date: "February 2026",
    badge: "Event In-Charge",
    category: "Leadership",
    badgeVariant: "cyan",
    desc: "Served as Event In-Charge for Treasure Titans at AION 2K26, organized by the Department of Artificial Intelligence, St. Joseph's College (Autonomous).",
    summary: "Served as Event In-Charge for Treasure Titans at AION 2K26 (February 2026).",
    linkedinUrl: "https://www.linkedin.com/in/sahaya-savari",
    image: "/achievements/aion-event-incharge-cert.jpg?v=hd3",
    coverImage: "/achievements/aion-event-incharge-cert.jpg?v=hd3",
    role: "Event In-Charge",
    teamName: "St. Joseph's College (I - M.Sc. AI)",
    highlights: [
      "Served as Event In-Charge for Treasure Titans at AION 2K26",
      "Awarded Certificate of Appreciation by the Department of Artificial Intelligence",
    ],
    tags: ["Leadership", "AION 2K26", "Dept of AI", "St. Joseph's College"],
    images: [
      {
        url: "/achievements/aion-event-incharge-cert.jpg?v=hd3",
        caption:
          "Official Certificate of Appreciation awarded to Sahaya Savari F for serving as Event In-Charge (Treasure Titans) at AION 2K26",
        type: "certificate",
      },
    ],
  },
];

export const LEADERSHIP_AND_ACTIVITIES = [
  {
    role: "Event In-Charge (Treasure Titans)",
    organization: "AION 2K26, Department of Artificial Intelligence, St. Joseph's College",
    period: "February 2026",
    type: "Symposium Leadership",
  },
  {
    role: "Class Representative (First-year B.Sc. Data Science)",
    organization: "Thiagarajar College, Madurai",
    period: "June 2022 - July 2023",
    type: "Student Leadership",
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  focus: string;
}

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    degree: "M.Sc. Artificial Intelligence",
    institution: "St. Joseph's College (Autonomous), Tiruchirappalli",
    period: "2025 - 2027",
    grade: "Pursuing",
    focus:
      "Artificial Intelligence, Machine Learning Architectures, Python Applications & Natural Language Processing.",
  },
  {
    degree: "B.Sc. Data Science",
    institution: "Thiagarajar College, Madurai",
    period: "2022 - 2025",
    focus:
      "Data Science, Statistics, Probability, Linear Algebra, Machine Learning Fundamentals & SQL Database Systems.",
  },
  {
    degree: "Class XII (HSC, Bio-Maths)",
    institution: "St. Mary's Higher Secondary School, Madurai",
    period: "2022",
    grade: "470/600 (78.33%)",
    focus: "Mathematics, Physics, Chemistry & Biology foundational STEM curriculum.",
  },
  {
    degree: "Class X (SSLC)",
    institution: "St. Mary's Higher Secondary School, Madurai",
    period: "2020",
    grade: "425/500 (85.00%)",
    focus: "Foundational secondary education curriculum.",
  },
];

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export const STATS: StatItem[] = [
  {
    value: "1st",
    label: "AI Hackathon Champion",
    description: "NelSync AI · AIxcelerate 2026 Grand Champion",
  },
  {
    value: "5",
    label: "Honors & Awards",
    description: "AIxcelerate, VibeCraft, BOOTFEST, Achievers Day & AION",
  },
  {
    value: "2",
    label: "Hackathons",
    description: "AIxcelerate '26 (1st of 66) & VibeCraft '26 (Top 5 of 110)",
  },
  {
    value: "4",
    label: "Verified Credentials",
    description: "IBM, NIELIT, NPTEL IIT Madras & HodoLabs",
  },
];

export interface CertificationCategory {
  icon: string;
  title: string;
  subtitle: string;
  desc: string;
  items: {
    name: string;
    tag?: string;
  }[];
}

export const CERTIFICATIONS: CertificationCategory[] = [
  {
    icon: "database",
    title: "Data Analytics",
    subtitle: "IBM Professional Certificate",
    desc: "Exploratory data analysis, SQL querying, Python analytics pipelines, and dynamic dashboard creation.",
    items: [
      { name: "IBM Data Analyst Professional Certificate", tag: "Professional Cert" },
      { name: "Python for Data Science, AI & Development", tag: "Core Python" },
      { name: "Relational Databases, SQL & PostgreSQL", tag: "Databases" },
    ],
  },
];

export const HACKATHON_ACHIEVEMENTS = HONORS_AND_AWARDS;
export type HackathonAchievement = HonorAward;
export type HackathonMedia = HonorMedia;
