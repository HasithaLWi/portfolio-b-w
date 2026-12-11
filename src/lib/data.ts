// ============================================================================
// src/lib/data.ts — SINGLE SOURCE OF TRUTH FOR THE ENTIRE PORTFOLIO
// Update personal info, roles, capabilities, projects, media placeholders,
// skills, experience, navigation, and contact details from this one file.
// ============================================================================

export type ProjectCategory =
  | "Web"
  | "Mobile"
  | "Desktop"
  | "AI & Data"
  | "Game";

export type PlaceholderVariant =
  | "mobile"
  | "commerce"
  | "dashboard"
  | "analytics"
  | "terminal"
  | "extension";

export type CapabilityIconKey =
  | "globe"
  | "smartphone"
  | "monitor"
  | "barChart"
  | "database"
  | "layers";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface RepoLink {
  label: string;
  url: string;
}

export interface MediaAsset {
  title: string;
  caption: string;
  /** Optional real image path inside /public (e.g. "/images/projects/etec-1.png"). Leave undefined to render the built-in placeholder frame. */
  imagePath?: string;
  placeholderVariant: PlaceholderVariant;
  highlights: string[];
}

export interface VideoAsset {
  title: string;
  caption: string;
  /** Local .mp4/.webm path inside /public/videos/ or a YouTube URL. Leave undefined to show the ready-to-add video placeholder theater. */
  url?: string;
  duration: string;
}

export interface ProjectCaseStudy {
  overview: string;
  challenge: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  outcomes: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  projectType: "Full-Stack System" | "Mobile App" | "Desktop Software" | "AI & Data Science" | "Mobile Game" | "Browser Extension" | "Systems Software";
  year: string;
  role: string;
  shortDescription: string;
  techStack: string[];
  contributions: string[];
  repoLinks: RepoLink[];
  liveLink?: string;
  featured: boolean;
  published: boolean;
  isPlaceholderStub?: boolean;
  thumbnail: MediaAsset;
  screenshots: MediaAsset[];
  videos: VideoAsset[];
  caseStudy: ProjectCaseStudy;
}

export interface CapabilityItem {
  title: string;
  description: string;
  stackPreview: string[];
  icon: CapabilityIconKey;
}

export interface TimelineEntry {
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
}

export interface Skill {
  name: string;
  category: "languages" | "web-mobile" | "backend-data" | "desktop-ai" | "tools-3d";
  isShowProjectCount?: boolean;
}

export interface SkillCategory {
  id: Skill["category"];
  title: string;
}

// ── 1. Site Navigation & Global Metadata ──────────────────────────────────────
export const siteConfig = {
  monogram: "HW",
  wordmark: "HASITHA WIJESINGHE",
  siteTitle: "Hasitha Wijesinghe — Software Engineer Intern & Full-Stack Builder",
  siteDescription:
    "Software engineer building production web platforms, React Native mobile apps, desktop systems, and applied AI & data workflows.",
  siteUrl: "https://hasithalwi.vercel.app",
  faviconPath: "/DP.png",
  ogImagePath: "/images/profile4.png",
  copyrightStartYear: 2025,
  headerLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Resume", href: "/#resume" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLinkItem[],
  headerCta: {
    label: "Let's talk",
    href: "/contact",
  },
  footerExploreLinks: [
    { label: "Home", href: "/" },
    { label: "About & Capabilities", href: "/#about" },
    { label: "Experience & Education", href: "/#resume" },
    { label: "Skills Matrix", href: "/#skills" },
  ] satisfies NavLinkItem[],
  footerWorkLinks: [
    { label: "All Projects (12)", href: "/projects" },
    { label: "Scanqivo Mobile App", href: "/projects/scanqivo" },
    { label: "AureviLux Platform", href: "/projects/aurevilux" },
    { label: "ETec Manager", href: "/projects/etec-manager" },
    { label: "Contact & Inquiries", href: "/contact" },
  ] satisfies NavLinkItem[],
} as const;

// ── 2. Personal Profile & Hero Configuration ──────────────────────────────────
export const developer = {
  name: "Hasitha Wijesinghe",
  firstName: "Hasitha",
  lastName: "Wijesinghe",
  role: "Software Engineer Intern",
  roles: [
    "Software Engineer Intern",
    "Full-Stack Web Engineer",
    "Mobile App Developer (React Native)",
    "Desktop & Systems Architect",
  ],
  statusText: "Available for work",
  availabilityDetail: "Open to full-stack roles, freelance builds, and engineering collaborations.",
  location: "Sri Lanka · Remote Worldwide",
  responseSla: "Typically responds within 24 hours",
  tagline: "Building production web apps, React Native mobile tools, desktop software, and AI-assisted systems.",
  bio: "I design and engineer end-to-end digital products — from responsive React & Next.js platforms and mobile inventory companions to native JavaFX/Rust desktop applications and applied data science pipelines.",
  secondaryBio:
    "Whether shipping a cross-platform Expo mobile workflow, an offline retail POS system, or a containerized Spring Boot API — I focus on clean architecture, sharp UI craft, and code that stays reliable in production.",
  portraitImage: "/images/profile4.png",
  avatarImage: "/DP.png",
  email: "hasithawijesinghe2020@gmail.com",
  github: "https://github.com/HasithaLWi",
  githubHandle: "@HasithaLWi",
  linkedin: "https://www.linkedin.com/in/hasitha-wijesinghe-964768415/",
  /** Place your PDF inside /public/cv/Hasitha-Wijesinghe-CV.pdf and set hasResumePdf: true */
  hasResumePdf: false,
  resumeUrl: "/cv/Hasitha-Wijesinghe-CV.pdf",
  showSkillProjectCount: true,
} as const;

export const heroConfig = {
  frameCode: "HW // 01",
  frameLabel: "SOFTWARE ENGINEER INTERN · SRI LANKA",
  hoverHint: "Move cursor across hero to reveal engineering blueprint",
  roleSwitchIntervalMs: 3200,
  primaryCta: { label: "Explore Work", href: "/#projects" },
  secondaryCta: { label: "Get in Touch", href: "/contact" },
  /** Subtle non-neon Emerald accent used for WebGL reveal rim */
  webglAccentHex: "#10B981",
} as const;

// ── 3. Section Copy (Centralized Text Blocks) ─────────────────────────────────
export const sectionContent = {
  about: {
    eyebrow: "ABOUT & CAPABILITIES",
    heading: "I build software people actually rely on.",
    summaryTitle: "Engineering Focus",
    highlights: [
      "Full-stack web platforms with React, Next.js, Express, and Spring Boot.",
      "Cross-platform mobile apps & Skia games using React Native and Expo.",
      "High-reliability desktop & systems tools in JavaFX, Electron, Python, and Rust.",
      "Applied data science, predictive modeling, and LLM document/media automation.",
    ],
  },
  resume: {
    eyebrow: "RESUME & CREDENTIALS",
    heading: "Experience & Education",
    description:
      "Hands-on delivery across freelance full-stack systems, desktop operations software, mobile development, and formal Software Engineering studies.",
  },
  projects: {
    eyebrow: "SELECTED WORK",
    heading: "Projects built from idea to deployment.",
    description:
      "Every card outlines the architecture, tech stack, and my direct engineering contribution. Placeholder frames are ready for upcoming screenshots and demo clips.",
    viewAllLabel: "View All 12 Projects",
  },
  skills: {
    eyebrow: "TECHNICAL TOOLKIT",
    heading: "Skills & Engineering Stack",
    description:
      "Languages, frameworks, databases, and creative tooling grouped by discipline and linked live to project contributions.",
  },
  finalCta: {
    eyebrow: "START A CONVERSATION",
    heading: "Have a project, role, or idea worth building?",
    description:
      "Let's discuss full-stack web applications, mobile apps, custom desktop tools, or engineering opportunities.",
    primaryCta: { label: "Open Contact Page", href: "/contact" },
    secondaryCta: { label: "Email Directly", href: `mailto:${developer.email}` },
  },
  contact: {
    eyebrow: "GET IN TOUCH",
    heading: "Let's build something reliable.",
    description:
      "Share details about your software project, role opening, or technical collaboration — or reach out directly via email, GitHub, or LinkedIn.",
    inquiryTypes: [
      "Full-Stack Web Project",
      "Mobile App Development (React Native)",
      "Desktop / POS Software System",
      "AI Automation & Data Analysis",
      "Job / Internship Opportunity",
      "General Inquiry",
    ],
  },
} as const;

// ── 4. Core Capabilities (6 Disciplines incl. Mobile, Desktop, AI & Data) ─────
export const capabilities: CapabilityItem[] = [
  {
    icon: "globe",
    title: "Web & Full-Stack Engineering",
    description:
      "Modern SPAs, e-commerce storefronts, and RESTful backends built for speed, security, and responsive clarity.",
    stackPreview: ["Next.js", "React", "Express 5", "Spring Boot"],
  },
  {
    icon: "smartphone",
    title: "Mobile App Development",
    description:
      "Cross-platform Android and iOS apps with hardware camera scanning, LAN POS bridges, and 60fps Skia gameplay.",
    stackPreview: ["React Native", "Expo Router", "Skia", "Firebase"],
  },
  {
    icon: "monitor",
    title: "Desktop & Systems Software",
    description:
      "Offline-capable inventory suites, thermal/retail POS software, and high-performance native media utilities.",
    stackPreview: ["JavaFX", "Electron", "Python GUI", "Rust"],
  },
  {
    icon: "barChart",
    title: "AI, Automation & Data Science",
    description:
      "Clinical risk modeling pipelines, OCR-assisted study generators, and multi-provider LLM workflow integrations.",
    stackPreview: ["Python", "Jupyter", "Gemini API", "Pandas"],
  },
  {
    icon: "database",
    title: "Databases & Cloud Storage",
    description:
      "Relational schema design, Hibernate ORM transaction safety, real-time Firestore sync, and private asset storage.",
    stackPreview: ["MySQL", "PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    icon: "layers",
    title: "UI/UX, Interactive 3D & Media",
    description:
      "Component design systems in Figma, interactive WebGL2/GLSL shaders, GSAP choreography, and FFmpeg pipelines.",
    stackPreview: ["Figma", "WebGL2", "GSAP", "FFmpeg"],
  },
];

// ── 5. Work Experience & Education ────────────────────────────────────────────
export const experiences: TimelineEntry[] = [
  {
    title: "Freelance Full-Stack & Mobile Developer",
    organization: "Remote / Self-Employed",
    period: "2025 – Present",
    description:
      "Designed, engineered, and deployed web storefronts, Express/Spring Boot REST APIs, and cross-platform React Native (Expo) mobile applications with real-time cloud synchronization.",
    tags: ["React", "Next.js", "React Native", "TypeScript", "Node.js", "Spring Boot"],
  },
  {
    title: "Desktop & Business Systems Developer",
    organization: "Remote / Local Client Delivery",
    period: "2025 – Present",
    description:
      "Built structured native desktop applications in JavaFX, Hibernate ORM, Python, Electron, and Rust — replacing fragmented spreadsheets with transactional billing, stock control, and automated document tooling.",
    tags: ["JavaFX", "Hibernate", "MySQL", "Electron", "Python", "Rust"],
  },
];

export const education: TimelineEntry[] = [
  {
    title: "B.Sc. (Hons) in Software Engineering",
    organization: "Institute of Software Engineering (IJSE)",
    period: "2025 – Present",
    description:
      "Specializing in Object-Oriented Programming, Layered & ORM Architecture, Relational Databases, Enterprise Web Services, Mobile Application Development, and Python for Data Science & AI.",
    tags: ["Software Architecture", "DBMS", "Mobile Dev", "Data Science & AI"],
  },
];

// ── 6. Projects (All 14 GitHub Repositories Unified into 12 Case Studies) ────
export const projects: Project[] = [
  {
    id: "p-scanqivo",
    slug: "scanqivo",
    title: "Scanqivo",
    category: "Mobile",
    categoryLabel: "Mobile Inventory & POS Companion",
    projectType: "Mobile App",
    year: "2026",
    role: "Mobile & Cloud Architect",
    shortDescription:
      "React Native (Expo) mobile stock manager featuring cloud inventory sync, a standalone QR & Barcode Studio, and a Wi-Fi External POS Scanner for desktop systems.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
      "Supabase",
      "Expo Router",
    ],
    contributions: [
      "React Native & Expo Router Architecture",
      "Firebase Firestore User-Isolated Sync",
      "Wi-Fi LAN POS Bridge (:47830)",
      "QR & Barcode Studio + Gallery Export",
    ],
    repoLinks: [
      { label: "Mobile App Repo", url: "https://github.com/HasithaLWi/scanqivo" },
      { label: "Web Companion Repo", url: "https://github.com/HasithaLWi/scanqivo-web" },
    ],
    liveLink: "https://scanqivo.vercel.app",
    featured: true,
    published: true,
    thumbnail: {
      title: "Scanqivo Mobile Inventory Hub",
      caption: "Three focused workspaces: Cloud Stock Manager, QR Studio, and Wireless POS Scanner.",
      placeholderVariant: "mobile",
      highlights: ["Expo SDK 58", "Wi-Fi POS Bridge", "Firestore + Supabase"],
    },
    screenshots: [
      {
        title: "Startup Workspace Hub & Continuous Scanner",
        caption: "Switch seamlessly between stock control, standalone code generation, and live POS scanning.",
        placeholderVariant: "mobile",
        highlights: ["Continuous Camera Scan", "Auto-Open Preference"],
      },
      {
        title: "QR & Barcode Studio",
        caption: "Generate, customize, save to gallery, and share printable barcodes offline.",
        placeholderVariant: "mobile",
        highlights: ["PNG Export", "On-Device Share"],
      },
    ],
    videos: [
      {
        title: "Scanqivo Mobile & Wi-Fi POS Scanner Demo",
        caption: "Drop a local .mp4/.webm demo into /public/videos/ or link a YouTube walkthrough in src/lib/data.ts.",
        duration: "02:30",
      },
    ],
    caseStudy: {
      overview:
        "Scanqivo unites three operational mobile workflows under one Expo app: Firebase-backed inventory tracking with O(1) barcode uniqueness lookups, an offline QR & Barcode Studio, and a local Wi-Fi HTTP companion that turns any phone into a wireless barcode gun for desktop POS software.",
      challenge:
        "Retailers often rely on dedicated hardware scanners or struggle to keep stock adjustments synchronized cleanly across mobile devices without exposing private product images publicly.",
      solution:
        "Built strict per-user Firestore security rules paired with signed private Supabase Storage URLs, SecureStore-encrypted LAN pairing credentials, and an offline stocktake queue for uninterrupted floor audits.",
      architecture:
        "Expo Router file-based navigation backed by three specialized contexts (AuthContext, InventoryContext, PosCompanionContext) communicating cleanly with Firebase Auth/Firestore, Supabase Storage, and the shop LAN HTTP bridge.",
      keyFeatures: [
        "Real-time cloud stock ledger with 50-item capped scan history & movement audit logs",
        "Standalone QR & Barcode Studio supporting direct PNG export and device gallery saving",
        "Wireless External POS Scanner pairing over local Wi-Fi (:47830) with offline draft resilience",
        "Atomic barcodeIndex duplicate protection during transactional product creation",
      ],
      outcomes: [
        "Unified three standalone store utilities into a single cohesive React Native codebase",
        "Eliminated wired barcode scanner dependency for desktop POS counters",
        "Paired with a Next.js web companion portal deployed live on Vercel",
      ],
    },
  },
  {
    id: "p-aurevilux",
    slug: "aurevilux",
    title: "AureviLux",
    category: "Web",
    categoryLabel: "Haute Couture Marketplace & Atelier",
    projectType: "Full-Stack System",
    year: "2026",
    role: "Full-Stack Engineer",
    shortDescription:
      "Ultra-luxury digital fashion marketplace and back-office atelier workspace powered by React 19, Vite, GSAP, Express 5, MongoDB Atlas, and dual-provider AI.",
    techStack: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Node.js",
      "Express",
      "MongoDB",
      "Supabase",
    ],
    contributions: [
      "React 19 + GSAP Storefront UI",
      "Express 5 + TypeScript REST API",
      "MongoDB Atlas & Supabase Storage",
      "Gemini & Groq Dual-AI Concierge",
    ],
    repoLinks: [
      { label: "Frontend Repo", url: "https://github.com/HasithaLWi/aurevilux-react-vite-frontend" },
      { label: "Backend API Repo", url: "https://github.com/HasithaLWi/aurevilux-express.js-backend" },
    ],
    liveLink: "https://aurevilux.vercel.app",
    featured: true,
    published: true,
    thumbnail: {
      title: "AureviLux Storefront & Atelier Suite",
      caption: "Editorial luxury storefront paired with a full-stack Express 5 & MongoDB API.",
      placeholderVariant: "commerce",
      highlights: ["Live on Vercel", "GSAP Motion", "Express 5 + Gemini AI"],
    },
    screenshots: [
      {
        title: "Collection Lookbook & Storefront",
        caption: "Editorial runway showcase with GSAP scroll choreography and instant filtering.",
        placeholderVariant: "commerce",
        highlights: ["GSAP Animations", "Variant Filtering"],
      },
      {
        title: "Atelier Back-Office Console",
        caption: "Order workflows, media uploads via Supabase Storage, and AI styling support.",
        placeholderVariant: "dashboard",
        highlights: ["Admin Atelier", "Dual AI Failover"],
      },
    ],
    videos: [
      {
        title: "AureviLux Storefront & Back-Office Walkthrough",
        caption: "Add a local walkthrough video or YouTube demo link in src/lib/data.ts.",
        duration: "02:45",
      },
    ],
    caseStudy: {
      overview:
        "AureviLux is a full-stack luxury fashion marketplace and atelier management suite pairing an editorial React 19 + Vite frontend with an enterprise Express 5 TypeScript backend deployed on Render and Vercel.",
      challenge:
        "Balancing heavy editorial visuals and smooth GSAP motion with sub-second catalog browsing, reliable AI concierge responses, and secure media management.",
      solution:
        "Engineered a clean REST v1 backend integrating MongoDB Atlas for catalog/order persistence, Supabase Storage for high-resolution imagery, and Google Gemini + Groq dual-provider AI fallback.",
      architecture:
        "Decoupled SPA (React 19, Vite 8, Tailwind CSS v4, GSAP) communicating over typed REST contracts to a modular Express 5 + TypeScript API server.",
      keyFeatures: [
        "High-contrast editorial storefront with collection lookbooks and smooth GSAP transitions",
        "Dedicated back-office atelier dashboard for catalog, orders, and bespoke workflows",
        "Dual-provider Generative AI integration (Google Gemini + Groq) for resilient assistance",
        "Separated TypeScript frontend and backend codebases deployed cleanly to production",
      ],
      outcomes: [
        "Shipped live production storefront on Vercel backed by live Express API on Render",
        "Delivered responsive editorial motion without sacrificing catalog usability",
      ],
    },
  },
  {
    id: "p-etec-manager",
    slug: "etec-manager",
    title: "ETec Manager",
    category: "Desktop",
    categoryLabel: "Desktop Inventory & Repair Suite",
    projectType: "Desktop Software",
    year: "2025",
    role: "Lead Desktop & Database Developer",
    shortDescription:
      "Native JavaFX desktop application for inventory control, counter billing, and computer repair job tracking backed by Hibernate ORM and MySQL.",
    techStack: ["Java", "JavaFX", "Hibernate ORM", "MySQL"],
    contributions: [
      "JavaFX FXML Desktop Interface",
      "Hibernate ORM Entity Mapping",
      "Transactional Stock Mutation Logic",
      "Repair Job & Customer Tracking",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/ETec-Management-System" },
    ],
    featured: true,
    published: true,
    thumbnail: {
      title: "ETec Manager Desktop Workspace",
      caption: "Real production interface for inventory, sales invoicing, and repair logging.",
      imagePath: "/images/projects/etec-1.png",
      placeholderVariant: "dashboard",
      highlights: ["JavaFX Native UI", "Hibernate ORM", "40% Faster Admin"],
    },
    screenshots: [
      {
        title: "Operations & Dashboard Overview",
        caption: "Centralized control view for stock alerts, repairs, and daily turnover.",
        imagePath: "/images/projects/etec-1.png",
        placeholderVariant: "dashboard",
        highlights: ["Real-Time Stock", "Daily KPIs"],
      },
      {
        title: "Inventory & Product Catalog",
        caption: "Fast item lookup, category filtering, and stock threshold management.",
        imagePath: "/images/projects/etec-2.png",
        placeholderVariant: "dashboard",
        highlights: ["Barcode Ready", "Stock Ledger"],
      },
      {
        title: "Sales & Billing Terminal",
        caption: "Streamlined counter invoicing with automatic stock deduction.",
        imagePath: "/images/projects/etec-3.png",
        placeholderVariant: "terminal",
        highlights: ["Invoice Generation", "Returns Handling"],
      },
      {
        title: "Repair Ticket & Service Log",
        caption: "Structured customer hardware intake, diagnostics, and status tracking.",
        imagePath: "/images/projects/etec-4.png",
        placeholderVariant: "dashboard",
        highlights: ["Repair Lifecycle", "Customer History"],
      },
    ],
    videos: [
      {
        title: "ETec Manager Application Walkthrough",
        caption: "Upload etec-demo.mp4 to /public/videos/ and update url in src/lib/data.ts when ready.",
        duration: "02:15",
      },
    ],
    caseStudy: {
      overview:
        "ETec Manager is a full-featured desktop application built for a computer retail and repair business, replacing fragile spreadsheets with a cohesive JavaFX interface connected to MySQL via Hibernate ORM.",
      challenge:
        "Manual spreadsheets caused stock discrepancies during sales/returns and made tracking ongoing customer repair tickets slow and error-prone.",
      solution:
        "Architected a transactional Hibernate data layer handling bi-directional stock updates, paired with a clean JavaFX workspace separating inventory, billing, suppliers, and repair tickets.",
      architecture:
        "Layered JavaFX + FXML presentation communicating with DAO/BO service layers and Hibernate ORM 6 session transactions over MySQL.",
      keyFeatures: [
        "Bi-directional stock mutations (sales deduct stock; returns restore inventory atomically)",
        "Dedicated computer repair ticket logging with diagnostic notes and status tracking",
        "Customer, supplier, and purchase order relational tracking",
        "Eliminated spreadsheet duplication with single-source MySQL persistence",
      ],
      outcomes: [
        "Cut daily administrative reconciliation time by ~40% for counter staff",
        "Eliminated double-entry stock errors across sales and repair workflows",
      ],
    },
  },
  {
    id: "p-etech-store",
    slug: "etech-computers-online-store",
    title: "ETech Computers Online Store",
    category: "Web",
    categoryLabel: "Enterprise PC Hardware Storefront & API",
    projectType: "Full-Stack System",
    year: "2025",
    role: "Full-Stack Developer",
    shortDescription:
      "Custom PC building & hardware e-commerce platform pairing a modular Tailwind SPA and E-T AI assistant with a Dockerized Spring Boot & MySQL REST API.",
    techStack: [
      "Java",
      "Spring Boot",
      "MySQL",
      "JavaScript",
      "Tailwind CSS",
      "Docker",
    ],
    contributions: [
      "Spring Boot REST API & Security",
      "Modular ES6+ Storefront & Admin Console",
      "E-T AI Hardware Recommendation Assistant",
      "Dockerized Backend Deployment",
    ],
    repoLinks: [
      {
        label: "Frontend Repo",
        url: "https://github.com/HasithaLWi/its1114-etechcomputers-online-store-frontend",
      },
      {
        label: "Backend Repo",
        url: "https://github.com/HasithaLWi/its1114-etechcomputers-online-store-backend",
      },
    ],
    liveLink: "https://etechcomputers.vercel.app",
    featured: true,
    published: true,
    thumbnail: {
      title: "ETech Computers Hardware Platform",
      caption: "PC hardware e-commerce storefront, staff console, and Spring Boot backend.",
      placeholderVariant: "commerce",
      highlights: ["Spring Boot API", "E-T AI Assistant", "Live on Vercel"],
    },
    screenshots: [
      {
        title: "Hardware Storefront & Custom PC Builder",
        caption: "Responsive product catalog with component compatibility filtering.",
        placeholderVariant: "commerce",
        highlights: ["Component Filtering", "Cart & Checkout"],
      },
      {
        title: "Enterprise Admin & Warehouse Console",
        caption: "Manage orders, warehouse stock, and role-secured Spring Boot endpoints.",
        placeholderVariant: "dashboard",
        highlights: ["Spring Security", "MySQL 8"],
      },
    ],
    videos: [
      {
        title: "ETech Storefront & Spring Boot Integration Demo",
        caption: "Add demo recording path or YouTube link in src/lib/data.ts.",
        duration: "03:00",
      },
    ],
    caseStudy: {
      overview:
        "An enterprise-style hardware retailing and warehouse logistics platform built for custom PC shoppers and retail staff, combining a modular Vanilla ES6+ SPA with a Spring Boot REST API and MySQL database.",
      challenge:
        "Customers buying PC hardware need guided compatibility help while store teams require clean role separation between public shopping and administrative stock management.",
      solution:
        "Implemented a dual-mode storefront featuring an integrated 'E-T AI' hardware assistant alongside a Spring Security-protected backend packaged with Docker for clean deployment.",
      architecture:
        "ES6+ modular frontend styled with Tailwind CSS consuming Spring Boot REST endpoints (Spring Data JPA, Spring Security, Bean Validation, MySQL 8) via containerized builds.",
      keyFeatures: [
        "Customer storefront with hardware filtering, cart workflow, and E-T AI assistant",
        "Role-protected staff & admin management dashboard backed by Spring Security",
        "Spring Data JPA & MySQL 8 schema for catalog, orders, and regional logistics",
        "Dockerfile configuration for repeatable backend container deployment",
      ],
      outcomes: [
        "Deployed live frontend on Vercel with documented REST API migration architecture",
        "Demonstrated end-to-end enterprise Java backend + SPA frontend ownership",
      ],
    },
  },
  {
    id: "p-vitality-health",
    slug: "modeling-for-vitality-health-network",
    title: "Vitality Health — Patient Risk Modeling",
    category: "AI & Data",
    categoryLabel: "Clinical Data Science & Predictive Pipeline",
    projectType: "AI & Data Science",
    year: "2026",
    role: "Data Science & Modeling Engineer",
    shortDescription:
      "End-to-end clinical data science pipeline analyzing 100,114 hospital encounters to stratify 30-day diabetic readmission risk using the Vitality Complexity Index.",
    techStack: ["Python", "Jupyter", "Pandas", "Scikit-learn"],
    contributions: [
      "Clinical Data Sanitation (100,114 Records)",
      "ICD-9-CM Medical Knowledge Scraping",
      "Exploratory Hypothesis Testing",
      "Vitality Complexity Index (VCI) Stratification",
    ],
    repoLinks: [
      {
        label: "GitHub Repo",
        url: "https://github.com/HasithaLWi/modeling-for-vitality-health-network",
      },
    ],
    featured: true,
    published: true,
    thumbnail: {
      title: "Vitality Health Clinical Risk Pipeline",
      caption: "30-day hospital readmission risk stratification across 100,114 encounters.",
      placeholderVariant: "analytics",
      highlights: ["100k+ Encounters", "1.67x Risk Separation", "Python & Jupyter"],
    },
    screenshots: [
      {
        title: "4-Phase Clinical Analysis Pipeline",
        caption: "From raw encounter cleaning and ICD-9 lookup to bedside VCI risk tiers.",
        placeholderVariant: "analytics",
        highlights: ["Cohort Filtering", "VCI Scoring"],
      },
    ],
    videos: [
      {
        title: "Clinical Notebook & Findings Walkthrough",
        caption: "Add a presentation walkthrough video in src/lib/data.ts when available.",
        duration: "03:20",
      },
    ],
    caseStudy: {
      overview:
        "Built for the Vitality Health Network clinical decision-support scenario under CMS Hospital Readmissions Reduction Program directives, transforming 10 years of encounter data into actionable bedside risk tiers.",
      challenge:
        "Raw hospital datasets contain severe missingness (e.g. 96.86% missing weight), survival-bias traps (deceased/hospice discharges), and coded ICD-9 diagnoses opaque to operational teams.",
      solution:
        "Constructed a 4-phase Python & Jupyter pipeline eliminating survival bias (101,766 -> 100,114 clean encounters), enriching diagnosis codes, validating pharmacotherapy hypotheses, and deploying the VCI risk stratification score.",
      architecture:
        "Modular Jupyter Notebook analysis pipeline backed by Python data cleaning, statistical stratification, and clinical risk tier visual reporting.",
      keyFeatures: [
        "Rigorous cohort sanitation filtering survival-bias discharge codes",
        "Automated ICD-9-CM diagnostic enrichment for clinical readability",
        "Vitality Complexity Index separating High-Risk (14.73%) vs Low-Risk (8.81%) readmissions",
        "Actionable CareTransition insights pinpointing top 19.97% high-risk encounters",
      ],
      outcomes: [
        "Identified 1.67x relative readmission risk separation across patient complexity tiers",
        "Quantified pharmacotherapy and post-acute facility handoff readmission drivers",
      ],
    },
  },
  {
    id: "p-cyber-circuit",
    slug: "cyber-circuit",
    title: "CyberCircuit",
    category: "Game",
    categoryLabel: "2D Mobile Puzzle Game (Expo + Skia)",
    projectType: "Mobile Game",
    year: "2026",
    role: "Mobile Game Developer",
    shortDescription:
      "60fps mobile circuit puzzle game built with React Native, Expo SDK 58, React Native Skia, Reanimated, Gesture Handler, and Zustand.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Native Skia",
      "Zustand",
    ],
    contributions: [
      "Skia Canvas Game Board Rendering",
      "Gesture & Reanimated Interactions",
      "Zustand Level & Timer State Engine",
      "HUD, Power-Ups & Modal Systems",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/cyber-circuit" },
    ],
    featured: true,
    published: true,
    thumbnail: {
      title: "CyberCircuit Mobile Game",
      caption: "Hardware-accelerated React Native Skia board with gesture-driven puzzle mechanics.",
      placeholderVariant: "mobile",
      highlights: ["React Native Skia", "Expo SDK 58", "60fps Mobile"],
    },
    screenshots: [
      {
        title: "Skia Game Board & Top HUD",
        caption: "Responsive circuit grid, active timer, and power-up tray.",
        placeholderVariant: "mobile",
        highlights: ["Gesture Handler", "Power-Up Tray"],
      },
    ],
    videos: [
      {
        title: "CyberCircuit Gameplay Preview",
        caption: "Add screen-captured gameplay video in src/lib/data.ts.",
        duration: "01:15",
      },
    ],
    caseStudy: {
      overview:
        "CyberCircuit is a cross-platform mobile puzzle game engineered inside the React Native & Expo ecosystem using @shopify/react-native-skia for custom GPU-accelerated 2D visuals.",
      challenge:
        "Delivering crisp, responsive 60fps puzzle board visuals, smooth touch gestures, and level progression inside a mobile JS/React Native runtime.",
      solution:
        "Combined React Native Skia canvas rendering with React Native Reanimated and Gesture Handler, orchestrated by a clean Zustand game store managing levels, timers, power-ups, and victory/game-over states.",
      architecture:
        "Expo 58 TypeScript app organized cleanly into engine/, store/, layouts/, screens/, and Skia board components.",
      keyFeatures: [
        "GPU-rendered Skia game board with crisp tactile mobile feedback",
        "Real-time challenge timer, power-up tray, pause, settings, and victory modals",
        "Centralized Zustand state management (`useGameStore`) for deterministic level loading",
        "Android EAS build ready alongside iOS and Web Expo targets",
      ],
      outcomes: [
        "Demonstrated native-grade 2D mobile game engineering using React Native Skia",
        "Clean separation between game simulation logic and HUD presentation",
      ],
    },
  },
  {
    id: "p-rust-pos",
    slug: "rust-pos",
    title: "Rust POS",
    category: "Desktop",
    categoryLabel: "Systems Point-of-Sale Application",
    projectType: "Systems Software",
    year: "2026",
    role: "Systems & Desktop Engineer",
    shortDescription:
      "High-performance offline-first Point-of-Sale and retail billing desktop system engineered in Rust for low-latency counter execution. (Editable stub — private repo.)",
    techStack: ["Rust", "SQLite", "POS Systems", "Desktop"],
    contributions: [
      "Core Rust POS Billing Engine",
      "Offline-First Local Persistence",
      "Barcode & Receipt Workflow",
      "Memory-Safe Transaction State",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/rust-pos" },
    ],
    featured: false,
    published: true,
    isPlaceholderStub: true,
    thumbnail: {
      title: "Rust POS Counter Terminal",
      caption: "Editable placeholder for private HasithaLWi/rust-pos — update summary & screenshots in src/lib/data.ts.",
      placeholderVariant: "terminal",
      highlights: ["Rust Systems", "Offline POS", "Editable Entry"],
    },
    screenshots: [
      {
        title: "POS Checkout & Stock View (Placeholder)",
        caption: "Drop actual Rust POS screenshots into /public/images/projects/ and update src/lib/data.ts.",
        placeholderVariant: "terminal",
        highlights: ["Fast Checkout", "Local Ledger"],
      },
    ],
    videos: [
      {
        title: "Rust POS Counter Billing Demo",
        caption: "Video slot ready in src/lib/data.ts.",
        duration: "02:00",
      },
    ],
    caseStudy: {
      overview:
        "Rust POS is a native retail Point-of-Sale application built in Rust to guarantee predictable low-latency checkout performance and rock-solid memory safety on store counter hardware.",
      challenge:
        "Counter retail environments suffer when sluggish web-wrapped tools lag during barcode scanning or fail during unstable internet connectivity.",
      solution:
        "Engineered an offline-first Rust desktop workflow designed around fast keyboard/scanner input, deterministic transaction handling, and compact local deployment. (Placeholder copy — update with exact crate/UI details in src/lib/data.ts.)",
      architecture:
        "Compiled Rust binary architecture separating local transactional persistence from fast counter checkout UI.",
      keyFeatures: [
        "Fast offline-ready retail checkout and item lookup",
        "Memory-safe Rust transactional state handling",
        "Low hardware footprint suitable for dedicated POS terminals",
      ],
      outcomes: [
        "Pre-configured in src/lib/data.ts ready for private repo screenshots and exact crate details",
      ],
    },
  },
  {
    id: "p-lecture-doc-generator",
    slug: "lecture-doc-generator",
    title: "Lecture Document Generator",
    category: "AI & Data",
    categoryLabel: "AI PDF-to-Textbook Desktop Studio",
    projectType: "AI & Data Science",
    year: "2026",
    role: "Python & AI Tooling Developer",
    shortDescription:
      "Standalone Windows desktop app transforming image-heavy lecture slide PDFs into structured, textbook-grade Microsoft Word study guides using OCR and Gemini AI.",
    techStack: [
      "Python",
      "CustomTkinter",
      "Google Gemini API",
      "PyMuPDF",
      "OCR",
    ],
    contributions: [
      "CustomTkinter Multi-Tab Desktop Studio",
      "PyMuPDF + Windows OCR Extraction",
      "Gemini AI Academic Synthesis Pipeline",
      "Automated .docx Formatting & .exe Build",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/lecture-doc-generator" },
    ],
    featured: false,
    published: true,
    thumbnail: {
      title: "Lecture Document Generator v2.0",
      caption: "Batch slide PDF queue, OCR fallback, and automated textbook .docx synthesis.",
      placeholderVariant: "dashboard",
      highlights: ["Windows .exe", "PyMuPDF + winocr", "Gemini AI"],
    },
    screenshots: [
      {
        title: "Batch Processing Queue & API Settings",
        caption: "Desktop studio allowing 1–5 slide decks to be queued and synthesized cleanly.",
        placeholderVariant: "dashboard",
        highlights: ["CustomTkinter GUI", "Docx Export"],
      },
    ],
    videos: [
      {
        title: "Lecture Doc Generator Workflow Demo",
        caption: "Add demo video link in src/lib/data.ts.",
        duration: "02:00",
      },
    ],
    caseStudy: {
      overview:
        "A packaged Windows desktop utility (`LectureDocGenerator.exe`) converting university lecture slide PDFs — including image-only Canva and PowerPoint decks — into cleanly structured Microsoft Word study guides.",
      challenge:
        "Lecture slides often consist of sparse bullet points or rasterized slide images that lack full explanatory context for exam preparation.",
      solution:
        "Combined PyMuPDF text/image extraction with native Windows OCR (`winocr`) and Google Gemini synthesis to generate structured Word documents via `python-docx`.",
      architecture:
        "CustomTkinter GUI (`gui.py`) orchestrating a headless Python extraction, OCR, LLM synthesis, and `python-docx` formatting pipeline.",
      keyFeatures: [
        "Multi-deck PDF queue processing with real-time progress tracking",
        "Hybrid text extraction + Windows OCR fallback for image-based slides",
        "Gemini-powered expansion into textbook-style explanations and `.docx` output",
        "Packaged as a zero-setup standalone Windows `.exe` release",
      ],
      outcomes: [
        "Eliminated manual slide transcription and formatting overhead for students",
        "Published public GitHub releases with zero-CLI desktop onboarding",
      ],
    },
  },
  {
    id: "p-pureclip",
    slug: "video-formatter",
    title: "PureClip — Video Formatter",
    category: "Desktop",
    categoryLabel: "Electron + FFmpeg Privacy & Compression App",
    projectType: "Desktop Software",
    year: "2026",
    role: "Desktop & Media Pipeline Engineer",
    shortDescription:
      "Cross-platform Electron desktop app powered by a headless Python & FFmpeg 7.1 engine to strip intrusive camera telemetry and compress videos up to 75%.",
    techStack: ["Electron", "Python", "FFmpeg", "JavaScript"],
    contributions: [
      "Electron 35 Desktop Interface",
      "Headless Python Transcoding Worker",
      "FFmpeg 7.1 Bitrate Optimization",
      "GPS & Telemetry Metadata Stripping",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/video-formatter" },
    ],
    featured: false,
    published: true,
    thumbnail: {
      title: "PureClip Desktop Video Suite",
      caption: "Privacy-first metadata cleaning and intelligent video compression.",
      placeholderVariant: "terminal",
      highlights: ["Electron 35", "Bundled FFmpeg 7.1", "Up to 75% Smaller"],
    },
    screenshots: [
      {
        title: "Transcoding Presets & Privacy Cleaner",
        caption: "One-click camera telemetry removal and target bitrate tuning.",
        placeholderVariant: "terminal",
        highlights: ["GPS Stripping", "Cross-Platform"],
      },
    ],
    videos: [
      {
        title: "PureClip Compression Benchmark Demo",
        caption: "Add benchmark/demo clip in src/lib/data.ts.",
        duration: "01:40",
      },
    ],
    caseStudy: {
      overview:
        "PureClip pairs an Electron desktop UI with a dedicated Python transcoding backend and bundled FFmpeg 7.1 binary to compress media cleanly while stripping GPS coordinates, device serials, and gyro metadata.",
      challenge:
        "Raw smartphone and camera video files carry hidden privacy telemetry and excessive file sizes that slow down sharing and web uploads.",
      solution:
        "Built a cross-platform desktop and CLI tool automating intelligent FFmpeg encoding presets and zero-leakage metadata sanitization.",
      architecture:
        "Electron 35 main/renderer shell communicating via IPC with a packaged Python transcoding engine invoking bundled FFmpeg 7.1.",
      keyFeatures: [
        "Strips GPS coordinates, hardware serial numbers, and gyro telemetry automatically",
        "Shrinks video file sizes by up to 75% while preserving visual clarity",
        "Bundled FFmpeg 7.1 so end users never manually install codecs",
        "Available as both desktop GUI and headless CLI engine",
      ],
      outcomes: [
        "Delivered fast, offline privacy sanitization for Windows, macOS, and Linux workflows",
      ],
    },
  },
  {
    id: "p-pixelscan-compressor",
    slug: "img-cmp-python",
    title: "PixelScan — Image Compressor",
    category: "Desktop",
    categoryLabel: "Lossless & Binary Image Compression Engine",
    projectType: "Desktop Software",
    year: "2026",
    role: "Algorithm & Python GUI Developer",
    shortDescription:
      "Python desktop application implementing 8 custom compression engines — from 2D DPCM lossless `.icomp` binary encoding to frequency-quantized smart compression.",
    techStack: ["Python", "Desktop GUI", "Algorithms"],
    contributions: [
      "Custom `.icomp` Binary Format Design",
      "2D DPCM Lossless & Smart Binary Modes",
      "Delta-RLE Text String Encoders",
      "PyInstaller & Nuitka Native Builds",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/img-cmp-python" },
    ],
    featured: false,
    published: true,
    thumbnail: {
      title: "PixelScan Compression Engine",
      caption: "8 selectable lossless and binary image codecs packaged in a Python GUI.",
      placeholderVariant: "dashboard",
      highlights: ["8 Codecs", "100% Lossless Mode", "60% Smaller Smart Mode"],
    },
    screenshots: [
      {
        title: "Algorithm Selector & Reconstruction View",
        caption: "Compare binary lossless, binary smart, and text-delta modes side by side.",
        placeholderVariant: "dashboard",
        highlights: ["2D DPCM", "Exact Pixel Match"],
      },
    ],
    videos: [
      {
        title: "PixelScan Compression & Reconstruction Demo",
        caption: "Add demo clip in src/lib/data.ts.",
        duration: "01:30",
      },
    ],
    caseStudy: {
      overview:
        "PixelScan explores low-level image representation and compression in Python — scanning pixel matrices into custom `.icomp` binary packages and reconstructing images with exact mathematical fidelity in lossless modes.",
      challenge:
        "Naive ASCII text encoding of pixel strings introduces ~300% file bloat compared to raw binary streams.",
      solution:
        "Engineered pure binary engines (`bin_smart` with frequency quantization and `bin_lossless` with 2D DPCM spatial prediction) alongside educational text-based encoders (`delta-RLE`), achieving ~60% reduction over standard JPEGs in smart mode.",
      architecture:
        "Python core codec engine wrapped in a desktop GUI and compiled to standalone executables via PyInstaller and Nuitka.",
      keyFeatures: [
        "8 selectable compression engines spanning binary smart, binary lossless, and text RLE",
        "Zero pixel reconstruction error in 2D DPCM lossless mode",
        "Custom `.icomp` container packaging and decompression",
      ],
      outcomes: [
        "Achieved 11.12 KB output on a 27.41 KB test JPEG (~60% savings) in binary smart mode",
      ],
    },
  },
  {
    id: "p-subdual",
    slug: "duel-subtitle-player",
    title: "SubDual — Dual Subtitle Player",
    category: "Web",
    categoryLabel: "Chrome Extension & Dual Subtitle Engine",
    projectType: "Browser Extension",
    year: "2026",
    role: "Extension & TypeScript Developer",
    shortDescription:
      "Browser extension and companion player rendering synchronized dual subtitles (e.g. Sinhala & English) with persistent caching, ±0.1s sync offsets, and drag-and-drop.",
    techStack: ["TypeScript", "Vite", "HTML5", "Tailwind CSS"],
    contributions: [
      "Chrome Side Panel & Popup Architecture",
      "Dual UTF-8 Subtitle Parser (.srt / .vtt)",
      "Real-Time Track Offset Sync Engine",
      "Persistent Browser Storage Caching",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/duel-subtitle-player" },
    ],
    featured: false,
    published: true,
    thumbnail: {
      title: "SubDual Dual Subtitle Extension",
      caption: "Simultaneous primary & secondary subtitle tracks over any online video player.",
      placeholderVariant: "extension",
      highlights: ["Chrome Side Panel", "UTF-8 Sinhala/English", "±0.1s Sync"],
    },
    screenshots: [
      {
        title: "Side Panel & Live Styling Controls",
        caption: "Drag-and-drop .srt/.vtt tracks with independent 2D placement and font controls.",
        placeholderVariant: "extension",
        highlights: ["Drag & Drop", "Persistent Cache"],
      },
    ],
    videos: [
      {
        title: "SubDual Extension Demo",
        caption: "Add demo clip in src/lib/data.ts.",
        duration: "01:45",
      },
    ],
    caseStudy: {
      overview:
        "SubDual is a TypeScript + Vite Chrome extension and player enabling language learners and multilingual viewers to watch streaming videos with two synchronized subtitle tracks simultaneously.",
      challenge:
        "Standard video players restrict viewers to one subtitle track, wipe local subtitle state on refresh, and rarely allow independent offset calibration per language.",
      solution:
        "Built a Chrome Side Panel (`Alt+S`) and overlay renderer supporting full UTF-8 character sets (Sinhala, English, Tamil, Japanese, etc.), independent ±0.1s/±0.5s timing offsets, 2D positioning, and persistent browser caching.",
      architecture:
        "Vite + TypeScript browser extension bundling popup, Chrome Side Panel, and content-script video overlay synchronization.",
      keyFeatures: [
        "Simultaneous dual-track rendering over web video players",
        "Full Unicode/UTF-8 rendering for Sinhala, Tamil, English, Japanese & more",
        "Independent per-track time offset calibration and persistent storage caching",
        "Drag-and-drop `.srt` and `.vtt` loading with customizable 2D positioning",
      ],
      outcomes: [
        "Eliminated subtitle reset loss across page refreshes and style updates",
      ],
    },
  },
  {
    id: "p-serenity-orm",
    slug: "serenity-therapy-center-orm",
    title: "Serenity Mental Health Therapy Center",
    category: "Desktop",
    categoryLabel: "Layered JavaFX & Hibernate ORM System",
    projectType: "Desktop Software",
    year: "2025",
    role: "Java & ORM Architect",
    shortDescription:
      "Java 21 & JavaFX 21 clinical management desktop system powered by Hibernate ORM 6.6 and Ehcache JCache for patient intake, therapist scheduling, and payments.",
    techStack: ["Java", "JavaFX", "Hibernate ORM", "MySQL"],
    contributions: [
      "Layered BO / DAO ORM Architecture",
      "Hibernate 6.6 + Ehcache JCache Tuning",
      "JavaFX 21 Clinical Scheduling UI",
      "JUnit 5 Entity & Transaction Tests",
    ],
    repoLinks: [
      {
        label: "GitHub Repo",
        url: "https://github.com/HasithaLWi/ITS1155-ORM-CourseWork-The-Serenity-Mental-Health-Therapy-Center",
      },
    ],
    featured: false,
    published: true,
    thumbnail: {
      title: "Serenity Therapy Center Desktop Suite",
      caption: "Enterprise ORM desktop application built with Java 21, JavaFX, and Hibernate.",
      placeholderVariant: "dashboard",
      highlights: ["Java 21", "Hibernate 6.6", "Ehcache JCache"],
    },
    screenshots: [
      {
        title: "Patient, Therapist & Session Scheduler",
        caption: "Layered Hibernate entity persistence with second-level JCache optimization.",
        placeholderVariant: "dashboard",
        highlights: ["Session Booking", "Payment Tracking"],
      },
    ],
    videos: [
      {
        title: "Serenity Therapy Center ORM Tour",
        caption: "Add demo recording in src/lib/data.ts.",
        duration: "02:10",
      },
    ],
    caseStudy: {
      overview:
        "Built for the ITS1155 ORM module at IJSE, Serenity Mental Health Therapy Center manages patient profiles, therapy programs, therapist assignments, session bookings, and billing inside a structured JavaFX desktop application.",
      challenge:
        "Coordinating overlapping therapist schedules, patient multi-program enrollments, and transactional billing without N+1 query bottlenecks or inconsistent database states.",
      solution:
        "Designed clean JPA/Hibernate 6.6 entity relationships backed by Ehcache second-level JCache caching, Lombok boilerplate reduction, and JUnit 5 verification.",
      architecture:
        "Strict layered MVC + BO/DAO architecture running Java 21, JavaFX 21, Hibernate Core 6.6, and Ehcache.",
      keyFeatures: [
        "Patient registration, therapist assignment, and therapy session scheduling",
        "Hibernate 6.6 relational mapping with Ehcache second-level query caching",
        "Clean transactional invoice and enrollment history tracking",
      ],
      outcomes: [
        "Delivered verified layered ORM architecture with JUnit 5 unit coverage",
      ],
    },
  },
];

// ── 7. Project Helpers ────────────────────────────────────────────────────────
export const getFeaturedProjects = () => projects.filter((p) => p.published && p.featured);
export const getPublishedProjects = () => projects.filter((p) => p.published);
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const getRelatedProjects = (slug: string, limit = 2) =>
  projects.filter((p) => p.published && p.slug !== slug).slice(0, limit);

// ── 8. Skills & Automated Contribution Counter ────────────────────────────────
export const skillCategories: SkillCategory[] = [
  { id: "languages", title: "Languages" },
  { id: "web-mobile", title: "Web & Mobile" },
  { id: "backend-data", title: "Backend & Databases" },
  { id: "desktop-ai", title: "Desktop, Systems & AI" },
  { id: "tools-3d", title: "Tools, 3D & Design" },
];

export const skillsList: Skill[] = [
  // Languages
  { name: "TypeScript", category: "languages", isShowProjectCount: true },
  { name: "JavaScript", category: "languages", isShowProjectCount: true },
  { name: "Java", category: "languages", isShowProjectCount: true },
  { name: "Python", category: "languages", isShowProjectCount: true },
  { name: "Rust", category: "languages", isShowProjectCount: true },
  { name: "C#", category: "languages", isShowProjectCount: false },

  // Web & Mobile
  { name: "React", category: "web-mobile", isShowProjectCount: true },
  { name: "Next.js", category: "web-mobile", isShowProjectCount: true },
  { name: "React Native", category: "web-mobile", isShowProjectCount: true },
  { name: "Expo", category: "web-mobile", isShowProjectCount: true },
  { name: "Vite", category: "web-mobile", isShowProjectCount: true },
  { name: "Tailwind CSS", category: "web-mobile", isShowProjectCount: true },
  { name: "GSAP", category: "web-mobile", isShowProjectCount: true },

  // Backend & Databases
  { name: "Node.js", category: "backend-data", isShowProjectCount: true },
  { name: "Express", category: "backend-data", isShowProjectCount: true },
  { name: "Spring Boot", category: "backend-data", isShowProjectCount: true },
  { name: "Hibernate ORM", category: "backend-data", isShowProjectCount: true },
  { name: "MySQL", category: "backend-data", isShowProjectCount: true },
  { name: "PostgreSQL", category: "backend-data", isShowProjectCount: false },
  { name: "MongoDB", category: "backend-data", isShowProjectCount: true },
  { name: "Firebase", category: "backend-data", isShowProjectCount: true },
  { name: "Supabase", category: "backend-data", isShowProjectCount: true },

  // Desktop, Systems & AI
  { name: "JavaFX", category: "desktop-ai", isShowProjectCount: true },
  { name: "Electron", category: "desktop-ai", isShowProjectCount: true },
  { name: "FFmpeg", category: "desktop-ai", isShowProjectCount: true },
  { name: "Jupyter & Pandas", category: "desktop-ai", isShowProjectCount: true },
  { name: "Google Gemini API", category: "desktop-ai", isShowProjectCount: true },
  { name: "React Native Skia", category: "desktop-ai", isShowProjectCount: true },

  // Tools, 3D & Design
  { name: "Git & GitHub", category: "tools-3d", isShowProjectCount: false },
  { name: "Docker", category: "tools-3d", isShowProjectCount: true },
  { name: "Figma", category: "tools-3d", isShowProjectCount: false },
  { name: "WebGL / Three.js", category: "tools-3d", isShowProjectCount: false },
  { name: "Unity Engine", category: "tools-3d", isShowProjectCount: false },
  { name: "Blender", category: "tools-3d", isShowProjectCount: false },
];

const SKILL_ALIASES: Record<string, string[]> = {
  "spring boot": ["spring boot", "springboot"],
  "hibernate orm": ["hibernate", "hibernate orm"],
  "jupyter & pandas": ["jupyter", "pandas", "scikit-learn"],
  "google gemini api": ["google gemini api", "gemini", "groq"],
  "tailwind css": ["tailwind", "tailwind css"],
  "git & github": ["git", "github"],
  "webgl / three.js": ["webgl", "three.js", "react three fiber"],
};

export function getContributionCount(skillName: string): number {
  const normSkill = skillName.toLowerCase().trim();
  const targets = SKILL_ALIASES[normSkill] ?? [normSkill];

  return projects.filter((project) =>
    project.techStack.some((tech) => {
      const normTech = tech.toLowerCase().trim();
      return targets.some(
        (alias) => normTech === alias || normTech.includes(alias)
      );
    })
  ).length;
}
