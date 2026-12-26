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

export interface ReleaseDownload {
  label: string;
  fileName: string;
  platform: string;
  size?: string;
  url: string;
  recommended?: boolean;
}

export interface ProjectUsageGuide {
  steps: string[];
  notes?: string[];
  shortcuts?: { keys: string; action: string }[];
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
  /** Optional first-frame thumbnail image path inside /public/ (e.g. "/images/projects/videos/etec-poster.webp"). */
  poster?: string;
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
  sourceBadge?: string;
  liveLink?: string;
  releaseTag?: string;
  releaseUrl?: string;
  downloads?: ReleaseDownload[];
  usage?: ProjectUsageGuide;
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
  organization?: string;
  period?: string;
  description?: string;
  tags?: string[];
}

export interface CertificateEntry {
  title: string;
  issuer: string;
  instructor?: string;
  issuedDate: string;
  credentialId: string;
  verifyUrl: string;
  pdfUrl: string;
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
  siteTitle: "Hasitha Wijesinghe — Software Engineering Undergraduate",
  siteDescription:
    "Software engineer building production web platforms, React Native mobile apps, desktop systems, and applied AI & data workflows.",
  siteUrl: "https://hasithawijesingheportfolio.vercel.app",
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
    { label: "Education & Experience", href: "/#resume" },
    { label: "Skills Matrix", href: "/#skills" },
  ] satisfies NavLinkItem[],
  footerWorkLinks: [
    { label: "All Projects", href: "/projects" },
    { label: "MobiDock Desktop", href: "/projects/mobidock-desktop" },
    { label: "MobiDock Android App", href: "/projects/mobidock-android" },
    { label: "FloatDeck Workspace", href: "/projects/floatdeck" },
    { label: "Scanqivo Mobile App", href: "/projects/scanqivo" },
    { label: "Ovriax POS", href: "/projects/ovriax-pos" },
    { label: "Contact & Inquiries", href: "/contact" },
  ] satisfies NavLinkItem[],
} as const;

// ── 2. Personal Profile & Hero Configuration ──────────────────────────────────
export const developer = {
  name: "Hasitha Wijesinghe",
  firstName: "Hasitha",
  lastName: "Wijesinghe",
  role: "Software Engineering Undergraduate",
  roles: [
    "Software Engineering Undergraduate",
    "Full-Stack Web Engineer",
    "Mobile App Developer",
    "Backend Developer",
    "Desktop & Systems Architect",
  ],
  statusText: "Available for work",
  availabilityDetail: "Open to full-stack roles, freelance builds, and engineering collaborations.",
  location: "Sri Lanka · Remote Worldwide",
  responseSla: "Typically responds within 24 hours",
  tagline: "Building production web apps, React Native mobile tools, desktop software, and AI-assisted systems.",
  bio: "Software Engineering undergraduate building reliable web platforms, cross-platform mobile apps, native desktop utilities, and practical AI tools — from clean UI to solid backends.",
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
  resumeUrl: "/cv/HASITHA LAKSHAN WIJESINGHE.pdf",
  showSkillProjectCount: true,
} as const;

export const heroConfig = {
  frameCode: "HW // 01",
  frameLabel: "Software Engineering Undergraduate · SRI LANKA",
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
    eyebrow: "CREDENTIALS & BACKGROUND",
    heading: "Education, Certifications & Experience",
    description:
      "Academic foundation in Software Engineering, verified machine learning credentials, student leadership, and hands-on engineering builds.",
  },
  projects: {
    eyebrow: "SELECTED WORK",
    heading: "Projects built from idea to deployment.",
    description:
      "Every card outlines the architecture, tech stack, and my direct engineering contribution. Placeholder frames are ready for upcoming screenshots and demo clips.",
    viewAllLabel: "View All Projects",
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
      "Mobile App Development",
      "Desktop / POS Software System",
      "AI & Data Analysis",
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
    stackPreview: ["React Native", "Expo", "Kotlin", "Skia"],
  },
  {
    icon: "monitor",
    title: "Desktop & Systems Software",
    description:
      "Offline-capable inventory suites, thermal/retail POS software, and high-performance native media utilities.",
    stackPreview: ["Rust", "Tauri", "JavaFX", "Electron"],
  },
  {
    icon: "barChart",
    title: "AI & Data Science",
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

// ── 5. Education, Certifications & Experience ─────────────────────────────────
export const education: TimelineEntry[] = [
  {
    title: "Higher National Diploma in Software Engineering (HDSE)",
    organization: "Institute of Software Engineering (IJSE)",
    period: "2025 – Present",
    description:
      "Specializing in Object-Oriented Programming, Layered & ORM Architecture, Relational Databases, Enterprise Web Services, Mobile Application Development, and Python for Data Science & AI.",
    tags: ["JAVA", "JAVASCRIPT", "PYTHON", "Software Architecture", "DBMS", "Mobile Dev", "Data Science & AI"],
  },
  {
    title: "General Certificate of Education (Advanced Level)",
    organization: "Physical Science Stream · G.C.E. A/L",
    period: "2023",
    tags: ["Combined Mathematics: C", "Physics: C", "Chemistry: C"],
  },
  {
    title: "General Certificate of Education (Ordinary Level)",
    organization: "G.C.E. O/L Examination",
    period: "2019",
    tags: ["7 A's", "1 B", "1 C"],
  },
];

export const certificates: CertificateEntry[] = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford Online · Coursera",
    instructor: "Andrew Ng",
    issuedDate: "Aug 31, 2026",
    credentialId: "H4DT7XS4K9F6",
    verifyUrl: "https://coursera.org/verify/H4DT7XS4K9F6",
    pdfUrl: "/certificates/Coursera%20H4DT7XS4K9F6.pdf",
    tags: [
      "Linear Regression",
      "Logistic Regression",
      "Gradient Descent",
      "Machine Learning",
    ],
  },
];

export const experiences: TimelineEntry[] = [
  {
    title: "Student Committee Member",
    organization: "IJSE Student Committee",
    period: "2025 – Present",
    description:
      "Active member of the IJSE Student Committee contributing to student initiatives, technical sessions, peer collaboration, and cohort event coordination.",
    tags: ["Student Leadership", "Event Coordination", "Team Collaboration", "Community"],
  },
  {
    title: "Independent Software & Academic Projects",
    organization: "Self-Directed & IJSE Coursework",
    period: "2025 – Present",
    description:
      "Designed, architected, and shipped full-stack web applications, React Native & Kotlin mobile tools, Rust/Tauri & JavaFX desktop systems, and applied Python & machine learning pipelines.",
    tags: ["Next.js", "React Native", "Kotlin", "Rust", "Tauri", "JavaFX", "Spring Boot"],
  },
];

// ── 6. Projects (All 14 GitHub Repositories Unified into 12 Case Studies) ────
export const projects: Project[] = [
  {
    id: "p-scanqivo",
    slug: "scanqivo",
    title: "Scanqivo",
    category: "Mobile",
    categoryLabel: "Mobile Inventory, QR Studio & Web Portal",
    projectType: "Mobile App",
    year: "2026",
    role: "Mobile & Full-Stack Architect",
    shortDescription:
      "React Native (Expo) mobile inventory app featuring cloud Stock Management, a standalone QR & Barcode Studio, a Wi-Fi External POS Scanner, and a Next.js APK/admin web portal.",
    techStack: [
      "React Native",
      "Expo",
      "Next.js",
      "TypeScript",
      "Firebase",
      "Supabase",
      "Expo Router",
    ],
    contributions: [
      "Expo Router Three-Workspace Mobile App",
      "Firebase Auth, Firestore & atomic barcodeIndex",
      "Private Supabase Storage + Wi-Fi POS Bridge",
      "Next.js APK Download & Admin Console",
    ],
    repoLinks: [
      { label: "Mobile App Repo", url: "https://github.com/HasithaLWi/scanqivo" },
      { label: "Web Portal Repo", url: "https://github.com/HasithaLWi/scanqivo-web" },
    ],
    liveLink: "https://scanqivo.vercel.app",
    releaseTag: "v1.4.0",
    releaseUrl: "https://github.com/HasithaLWi/scanqivo/releases/tag/v1.4.0",
    downloads: [
      {
        label: "Scanqivo Android APK",
        fileName: "Scanqivo-v1.4.0.apk",
        platform: "Android",
        size: "122.44 MB",
        url: "https://github.com/HasithaLWi/scanqivo/releases/download/v1.4.0/Scanqivo-v1.4.0.apk",
        recommended: true,
      },
    ],
    usage: {
      steps: [
        "Download Scanqivo-v1.4.0.apk directly from GitHub Releases or scan the live QR code on scanqivo.vercel.app.",
        "Sign in via Firebase Auth on mobile, then select Stock Manager, QR & Barcode Studio, or External POS Scanner from the Workspace Hub.",
        "For wireless desktop POS scanning, connect your phone and POS terminal to the same Wi-Fi network and pair over TCP port 47830.",
      ],
      notes: [
        "QR & Barcode Studio runs 100% offline on-device without touching cloud inventory.",
        "New mobile user approvals and product limits are managed by admins on the Scanqivo Web console.",
      ],
    },
    featured: true,
    published: true,
    thumbnail: {
      title: "Scanqivo Mobile & Web Ecosystem",
      caption: "Cloud Stock Manager, QR & Barcode Studio, Wi-Fi POS Bridge, and Next.js Admin Portal.",
      imagePath: "/images/projects/scanqivo-thumb.webp",
      placeholderVariant: "mobile",
      highlights: ["Expo SDK 58", "Wi-Fi POS (:47830)", "Vercel Admin Portal"],
    },
    screenshots: [
      {
        title: "Stock Manager & Inventory KPIs",
        caption: "Live LKR inventory valuation, product and scan counts, low-stock alerts, one-tap Scan Product, New QR shortcuts, and recent scan activity.",
        imagePath: "/images/projects/scanqivo/scanqivo-stock.webp",
        placeholderVariant: "mobile",
        highlights: ["LKR Valuation KPIs", "Low-Stock Alerts"],
      },
      {
        title: "Offline QR & Barcode Studio",
        caption: "Scan or decode any code and generate custom QRs for links, text, Wi-Fi networks, or unique SKUs — with Copy Value, Share PNG, and Save to Gallery.",
        imagePath: "/images/projects/scanqivo/scanqivo-qr-studio.webp",
        placeholderVariant: "mobile",
        highlights: ["PNG Export", "100% Offline Studio"],
      },
      {
        title: "Wi-Fi External POS Scanner (:47830)",
        caption: "Stream barcodes directly to the Ovriax Desktop POS cart, scan to register new products, check live POS stock/prices, or run offline shelf stocktakes.",
        imagePath: "/images/projects/scanqivo/scanqivo-pos-scanner.webp",
        placeholderVariant: "mobile",
        highlights: ["Wi-Fi POS (:47830)", "Offline Stocktake"],
      },
      {
        title: "Startup Workspace Switcher",
        caption: "Launch straight into Cloud Stock Manager, Offline QR & Barcode Studio, or External POS Scanner — with an optional quick-launch toggle.",
        imagePath: "/images/projects/scanqivo/scanqivo-workspace.webp",
        placeholderVariant: "mobile",
        highlights: ["3 Workspaces", "Auto-Open Toggle"],
      },
      {
        title: "Cloud Account Sign-In",
        caption: "Protected Firebase authentication keeping each user's cloud inventory, product photos, and scan activity logs private.",
        imagePath: "/images/projects/scanqivo/scanqivo-login.webp",
        placeholderVariant: "mobile",
        highlights: ["Firebase Auth", "User-Isolated Data"],
      },
      {
        title: "Scanqivo Web — APK Portal & Admin Console",
        caption: "Public Android APK QR release page + protected Firebase Admin approval console.",
        placeholderVariant: "dashboard",
        highlights: ["GitHub Releases APK", "Admin Approvals"],
      },
    ],
    videos: [
      // {
      //   title: "Scanqivo Mobile & Wi-Fi POS Scanner Demo",
      //   caption: "Drop a local .mp4/.webm demo into /public/videos/ or link a YouTube walkthrough in src/lib/data.ts.",
      //   duration: "02:30",
      // },
    ],
    caseStudy: {
      overview:
        "Scanqivo unites three focused mobile workspaces under one Expo app (v1.2.4) alongside a live Next.js companion web portal: cloud-synced inventory with LKR value KPIs and O(1) barcode uniqueness checks, an offline QR & Barcode Studio, and a local Wi-Fi HTTP companion turning any phone into a wireless POS scanner.",
      challenge:
        "Retail teams need fast continuous camera scanning without clutter, private product photos that aren't exposed publicly, and a frictionless distribution & approval portal for Android APK testers.",
      solution:
        "Built strict user-isolated Firestore rules backed by Firebase-JWT-authenticated private Supabase Storage buckets, SecureStore-encrypted LAN POS pairing (:47830), and a Next.js web portal (scanqivo-web) handling GitHub Release APK downloads and admin account/product-limit controls.",
      architecture:
        "Expo Router app (AuthContext, InventoryContext, PosCompanionContext) paired with a Next.js 16 portal using firebase-admin and Supabase service-role cleanup routes.",
      keyFeatures: [
        "Continuous expo-camera scanner with torch, scan lock, deep-link QR (scanqivo://product/{id}), and 20-item paginated grid",
        "Standalone QR & Barcode Studio supporting URL, Wi-Fi, text, and unique codes with Share & Gallery export",
        "Local shop Wi-Fi External POS Bridge (:47830) with offline stocktake queue resilience",
        "Companion Next.js portal resolving GitHub Release APKs with scannable QR and admin approval console",
      ],
      outcomes: [
        "Shipped unified v1.2.4 mobile ecosystem plus live Next.js portal at scanqivo.vercel.app",
        "Enforced atomic barcodeIndex transactions and 50-record capped movement/scan audit logs",
      ],
    },
  },
  {
    id: "p-mobidock-desktop",
    slug: "mobidock-desktop",
    title: "MobiDock — Desktop Suite",
    category: "Desktop",
    categoryLabel: "Windows Phone-to-PC Bridge & Screen Mirror",
    projectType: "Systems Software",
    year: "2026",
    role: "Desktop & Systems Software Engineer",
    shortDescription:
      "Windows desktop control hub that connects your Android phone over local Wi-Fi or USB — enabling two-way screen mirroring, drag-and-drop file sharing, clipboard sync, webcam/mic routing, and gamepad support.",
    techStack: [
      "Rust",
      "Tauri",
      "wgpu",
      "React",
      "TypeScript",
      "Protobuf",
      "Win32 API",
    ],
    contributions: [
      "Quick QR & 6-Digit PIN Wi-Fi/USB Pairing",
      "Live wgpu Screen Mirroring (Phone ↔ PC)",
      "Clipboard Sync, File Drop & Audio Routing",
      "Visual Keymapper & Controller Passthrough",
    ],
    repoLinks: [
      { label: "Monorepo (Desktop + Android)", url: "https://github.com/HasithaLWi/mobile-desk-port" },
    ],
    releaseTag: "v0.6.0",
    releaseUrl: "https://github.com/HasithaLWi/mobile-desk-port/releases/tag/v0.6.0",
    downloads: [
      {
        label: "Windows Installer (NSIS)",
        fileName: "MobiDock-Windows-v0.6.0-setup.exe",
        platform: "Windows x64",
        size: "5.36 MB",
        url: "https://github.com/HasithaLWi/mobile-desk-port/releases/download/v0.6.0/MobiDock-Windows-v0.6.0-setup.exe",
        recommended: true,
      },
      {
        label: "Windows Portable Executable",
        fileName: "MobiDock-Windows-v0.6.0.exe",
        platform: "Windows x64 (Portable)",
        size: "21.14 MB",
        url: "https://github.com/HasithaLWi/mobile-desk-port/releases/download/v0.6.0/MobiDock-Windows-v0.6.0.exe",
      },
      {
        label: "SHA256 Checksums",
        fileName: "SHA256SUMS.txt",
        platform: "Verification",
        url: "https://github.com/HasithaLWi/mobile-desk-port/releases/download/v0.6.0/SHA256SUMS.txt",
      },
    ],
    usage: {
      steps: [
        "Download and install MobiDock-Windows-v0.6.0-setup.exe (or run the portable MobiDock-Windows-v0.6.0.exe directly on Windows 10/11).",
        "Open MobiDock on your PC to display the Quick Pair QR code, local IP, and 6-digit Pair PIN.",
        "Open the MobiDock Android app on your phone, tap Scan PC QR (or connect over USB), and confirm the matching verification code.",
        "Launch the Live Screen window to view or control your phone, share your PC desktop to the phone, drop files directly into the window, or enable Gaming Mode & Keymapper.",
      ],
      shortcuts: [
        { keys: "F1", action: "Lock / release cursor in Gaming Keymapper Mode" },
        { keys: "F11", action: "Toggle fullscreen in the Live Screen mirror window" },
        { keys: "Right / Middle Click", action: "Android Back / Home navigation inside Live Screen" },
      ],
      notes: [
        "Works 100% over your local Wi-Fi or USB cable with encrypted sessions — zero cloud servers required.",
        "Shares the HasithaLWi/mobile-desk-port repository with the MobiDock Android Companion App.",
      ],
    },
    featured: true,
    published: true,
    thumbnail: {
      title: "MobiDock Desktop Control Hub (v0.6.0)",
      caption: "Windows desktop bridge with QR pairing, live phone screen mirror, clipboard sync, audio routing, and gaming keymapper.",
      imagePath: "/images/projects/mobidock/mobidock-desktop-thumb.webp",
      placeholderVariant: "dashboard",
      highlights: ["Rust + wgpu", "Two-Way Mirror", "USB & Wi-Fi"],
    },
    screenshots: [
      {
        title: "Quick Pair Hub, Telemetry & PC Mirror Controls",
        caption: "Pair instantly via QR code + 6-digit PIN, monitor packet/audio activity, drop files to phone, configure PC → Phone display sharing, and launch the visual keymapper.",
        imagePath: "/images/projects/mobidock/desktop-hub.webp",
        placeholderVariant: "dashboard",
        highlights: ["QR & 6-Digit PIN", "Audio & File Drop"],
      },
      {
        title: "Live Phone Screen Window & Active Session",
        caption: "Connected Samsung SM-A055F streaming 720×1600 live H.264 video directly inside the dedicated Windows mirror viewport alongside real-time phone controls.",
        imagePath: "/images/projects/mobidock/desktop-mirror.webp",
        placeholderVariant: "terminal",
        highlights: ["H.264 Live Screen", "Native wgpu Window"],
      },
    ],
    videos: [
      // {
      //   title: "MobiDock Desktop Setup & Mirroring Demo",
      //   caption: "Add local .mp4 demo into /public/videos/ and set url in src/lib/data.ts.",
      //   duration: "03:00",
      // },
    ],
    caseStudy: {
      overview:
        "The Windows desktop half of MobiDock (MobileDesk Bridge v0.6.0) connects an Android phone and Windows PC directly over local Wi-Fi or USB without cloud uploads — pairing a Rust background engine and Tauri v2 + React control center with a separate hardware-accelerated display window.",
      challenge:
        "Standard remote screen apps either send data through external cloud servers or run video decoding inside browser panels, causing noticeable lag when mirroring screens, routing mic audio, or playing games.",
      solution:
        "Built a fast Rust engine that keeps the control panel clean and runs live screen decoding in a dedicated GPU-accelerated window (wgpu), while giving users one-click toggles for clipboard sync, drag-and-drop files, audio/mic forwarding, phone notifications, and Xbox/PlayStation controller passthrough.",
      architecture:
        "Five-crate Rust workspace paired with a Tauri v2 React UI, dedicated wgpu screen window, encrypted local TCP/UDP transport over USB ADB or shop Wi-Fi, and shared Protobuf messages with the Android app.",
      keyFeatures: [
        "Fast Quick Pair setup using local IP selection, QR scan, 6-digit PIN, and session verification code",
        "Two-way screen sharing: view & control Android in a smooth wgpu window (plus Extended Display mode) or mirror your Windows screen to the phone",
        "Phone audio playback on PC speakers, virtual microphone routing, drag-and-drop file transfer, and two-way clipboard sync",
        "Gaming Mode with visual keymapper editor (F1 cursor lock) and Xbox / PlayStation controller passthrough",
        "Published GitHub Releases with both a 5.36 MB Windows installer (setup.exe) and standalone portable executable",
      ],
      outcomes: [
        "Eliminated UI lag by separating control settings from the hardware-decoded live mirror window",
        "Shipped verified v0.6.0 Windows installer and portable builds with SHA256 checksums",
      ],
    },
  },
  {
    id: "p-mobidock-android",
    slug: "mobidock-android",
    title: "MobiDock — Android Companion App",
    category: "Mobile",
    categoryLabel: "Android Bridge, Trackpad & Mirror App",
    projectType: "Mobile App",
    year: "2026",
    role: "Android & Mobile Bridge Developer",
    shortDescription:
      "Kotlin & Jetpack Compose Android app that links to MobiDock Desktop via QR code or USB — turning your phone into a live screen/camera broadcaster, wireless multitouch trackpad, and full PC keyboard.",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Android",
      "Protobuf",
      "TLS 1.3",
    ],
    contributions: [
      "QR / Manual IP Quick Pair & Biometric Lock",
      "HD Screen Share, Webcam & Microphone Stream",
      "Wireless Multitouch Pad & Full PC Keyboard",
      "Standard & Full Edition Android APKs",
    ],
    repoLinks: [
      { label: "Monorepo (Android + Desktop)", url: "https://github.com/HasithaLWi/mobile-desk-port" },
    ],
    releaseTag: "v0.6.0",
    releaseUrl: "https://github.com/HasithaLWi/mobile-desk-port/releases/tag/v0.6.0",
    downloads: [
      {
        label: "Android Standard APK (Direct Install)",
        fileName: "MobiDock-Android-Standard-v0.6.0.apk",
        platform: "Android 8.0+",
        size: "8.58 MB",
        url: "https://github.com/HasithaLWi/mobile-desk-port/releases/download/v0.6.0/MobiDock-Android-Standard-v0.6.0.apk",
        recommended: true,
      },
      {
        label: "Android Full APK (ADB Install)",
        fileName: "MobiDock-Android-Full-v0.6.0.apk",
        platform: "Android 8.0+ (Full Edition)",
        size: "8.60 MB",
        url: "https://github.com/HasithaLWi/mobile-desk-port/releases/download/v0.6.0/MobiDock-Android-Full-v0.6.0.apk",
      },
    ],
    usage: {
      steps: [
        "Download MobiDock-Android-Standard-v0.6.0.apk directly onto your phone (built to install cleanly without triggering extra Play Protect blocks).",
        "If you want Notification Mirroring and full PC → Phone touch control (Full Edition), install via USB: adb install MobiDock-Android-Full-v0.6.0.apk.",
        "Open MobiDock on Android, tap Scan PC QR (or enter your PC's local IP), and confirm the connection with fingerprint/biometric lock.",
        "Choose Screen Quality (Native, 1080p, or 720p) to start sharing your phone screen, camera, or mic, or switch to the Pad and Keys tabs to control Windows wirelessly.",
      ],
      notes: [
        "Shares the HasithaLWi/mobile-desk-port repository with MobiDock Desktop Suite.",
        "Supports Android 8.0+ (SDK 26 to SDK 35) with Light/Dark theme and Landscape orientation toggles.",
      ],
    },
    featured: true,
    published: true,
    thumbnail: {
      title: "MobiDock Android Companion App (v0.6.0)",
      caption: "Android companion with QR pairing, HD screen & webcam sharing, wireless touchpad, and full virtual PC keyboard.",
      imagePath: "/images/projects/mobidock/mobidock-android-thumb.webp",
      placeholderVariant: "mobile",
      highlights: ["Kotlin + Compose", "Touchpad & Keys", "Standard & Full APKs"],
    },
    screenshots: [
      {
        title: "Companion Hub, Stream Quality & Media Tools",
        caption: "Connect via Scan PC QR or Manual IP, choose Native / 1080p / 720p quality, toggle Webcam, Rear camera, Mic, Motion, Send Clip/File, and switch Pad / Keys / Split / Screen modes.",
        imagePath: "/images/projects/mobidock/android-hub.webp",
        placeholderVariant: "mobile",
        highlights: ["Scan PC QR", "Screen, Cam & Mic"],
      },
      {
        title: "Wireless Multitouch Trackpad & Full PC Keyboard",
        caption: "Control your Windows cursor using 1-finger tap/drag and 2-finger scroll gestures alongside Left/Right Click buttons and full Esc, Tab, F5, F11, Ctrl, Win, Alt, and QWERTY keys.",
        imagePath: "/images/projects/mobidock/android-input.webp",
        placeholderVariant: "mobile",
        highlights: ["Multitouch Pad", "Full PC Keys"],
      },
    ],
    videos: [
      // {
      //   title: "MobiDock Android Companion Walkthrough",
      //   caption: "Add local .mp4 demo into /public/videos/ and set url in src/lib/data.ts.",
      //   duration: "02:30",
      // },
    ],
    caseStudy: {
      overview:
        "The Android companion for MobiDock (v0.6.0) is built with Kotlin and Jetpack Compose so your phone works as a wireless extension of your Windows PC — streaming your phone screen, camera, and audio, or acting as a smooth trackpad and PC keyboard from across the room.",
      challenge:
        "Installing Android APKs that include background notification access or remote touch control often causes Play Protect warnings for everyday phone users.",
      solution:
        "Released two Android builds from one shared codebase: the Standard APK leaves out sensitive permissions for hassle-free direct installation, while the Full APK unlocks PC → Phone remote control and live Notification Mirroring when installed via ADB.",
      architecture:
        "Clean two-module Android architecture separating pure-Kotlin encrypted communication logic (matching the Windows Rust engine) from the Jetpack Compose UI, camera, audio, sensor, and biometric screens.",
      keyFeatures: [
        "Fast pairing via Scan PC QR or Manual IP with biometric confirmation and Verify Lock safety check",
        "Flexible screen streaming (Native, Native 60fps, 1080p, 720p) with optional phone audio, rear webcam, and microphone streaming",
        "Dedicated Pad workspace with 1-finger move/tap/drag, 2-finger scroll/right-click, and physical Left/Right click buttons",
        "Full virtual Keys PC keyboard featuring Esc, Tab, F5, F11, Del, Ctrl, Win, Alt, numbers, and symbols",
        "Bottom mode switcher (Fullscreen, Pad, Keys, Split, Screen) plus Dark Mode and Landscape lock toggles",
      ],
      outcomes: [
        "Shipped both v0.6.0 Standard (8.58 MB) and Full (8.60 MB) APKs alongside the Windows desktop suite",
        "Delivered responsive wireless trackpad, keyboard, camera, and H.264 screen mirroring in one lightweight Android app",
      ],
    },
  },
  {
    id: "p-floatdeck",
    slug: "floatdeck",
    title: "FloatDeck",
    category: "Desktop",
    categoryLabel: "Floating Workspace & Window Manager",
    projectType: "Systems Software",
    year: "2026",
    role: "Rust & Desktop Systems Engineer",
    shortDescription:
      "Lightweight floating multitasking workspace, hybrid app launcher, top-priority Win32 window manager, and per-window screenshot sticky-note tool built with Rust + Tauri v2.",
    techStack: ["Rust", "Tauri", "TypeScript", "Vite", "Win32 API"],
    contributions: [
      "Rust + Win32 HWND Window Management",
      "Crash-Recovery Journal & Maximized Guard",
      "Win32 PrintWindow Per-Window Screenshots",
      "Floating 64×64 Bubble & Global Hotkeys",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/floatdeck" },
    ],
    releaseTag: "v0.2.2",
    releaseUrl: "https://github.com/HasithaLWi/floatdeck/releases/tag/v0.2.2",
    downloads: [
      {
        label: "FloatDeck Windows Installer",
        fileName: "FloatDeck_0.2.2_x64-setup.exe",
        platform: "Windows x64",
        size: "1.29 MB",
        url: "https://github.com/HasithaLWi/floatdeck/releases/download/v0.2.2/FloatDeck_0.2.2_x64-setup.exe",
        recommended: true,
      },
    ],
    usage: {
      steps: [
        "Download and run FloatDeck_0.2.2_x64-setup.exe (1.29 MB NSIS installer for Windows 10/11).",
        "Drag the always-on-top 64×64 bubble anywhere on screen and click it (or press Alt+Shift+Space) to open Active, Launch, and Shots.",
        "Pin running windows, launch built-in Scratchpad / Focus Timer mini-apps, or capture individual windows via PrintWindow and pin screenshots as floating sticky notes.",
        "Use the tray menu or × button to quit cleanly — FloatDeck automatically restores all managed windows to Normal priority.",
      ],
      shortcuts: [
        { keys: "Alt + Shift + Space", action: "Expand or collapse FloatDeck HUD" },
        { keys: "Alt + Shift + S", action: "Capture screenshot of top visible managed window" },
        { keys: "Alt + Shift + R", action: "Reset All (un-pin, un-hide, restore opacity)" },
      ],
      notes: [
        "Writes PID-verified handles to %APPDATA%\\com.zentynova.floatdeck\\active_overrides.json for automatic crash recovery.",
      ],
    },
    featured: true,
    published: true,
    thumbnail: {
      title: "FloatDeck v0.2.2 Workspace",
      caption: "Always-on-top 64×64 floating bubble expanding into Active, Launch, and Shots HUD.",
      imagePath: "/images/projects/floatdeck-thumb.webp",
      placeholderVariant: "terminal",
      highlights: ["Rust + Tauri v2", "Win32 PrintWindow", "Crash-Safe Journal"],
    },
    screenshots: [
      {
        title: "Expandable Multitasking HUD & Launcher",
        caption: "Switch active window priorities, launch web/native tools, and manage Start Menu shortcuts.",
        placeholderVariant: "dashboard",
        highlights: ["Alt+Shift+Space", "Hybrid Launcher"],
      },
      {
        title: "Per-Window Screenshots & Sticky Pins",
        caption: "Capture individual HWNDs via PrintWindow cropped to DWM bounds and pin as sticky notes.",
        placeholderVariant: "terminal",
        highlights: ["Alt+Shift+S", "Sticky Captures"],
      },
    ],
    videos: [
      // {
      //   title: "FloatDeck Window Manager & Sticky Shots Demo",
      //   caption: "Add demo recording in /public/videos/ and configure url in src/lib/data.ts.",
      //   duration: "02:15",
      // },
    ],
    caseStudy: {
      overview:
        "FloatDeck (v0.2.2) is a compact Windows productivity overlay built with Rust and Tauri v2 — starting as a draggable 64×64 floating bubble that expands on click or Alt+Shift+Space into Active windows, Hybrid App Launcher, and Screenshot management.",
      challenge:
        "Always-on-top window utilities often leave system windows stuck topmost after crashes, hijack maximized screens, or fail to capture clean non-occluded window screenshots.",
      solution:
        "Built a PID-verified crash-recovery journal (active_overrides.json) that automatically restores HWND_NOTOPMOST states on restart/quit, a maximized-window unmaximize guard, and native Win32 PrintWindow capture cropped cleanly to DWMWA_EXTENDED_FRAME_BOUNDS.",
      architecture:
        "Tauri v2 shell (tray-icon, global-shortcut, single-instance) backed by native windows crate Win32/DWM/GDI integrations and a lightweight Vite + TypeScript frontend.",
      keyFeatures: [
        "Safe quit & automatic crash recovery resetting modified window flags and opacity",
        "Normal-by-default tracking with maximized window snap-to-floating guard",
        "Hybrid launcher supporting built-in Scratchpad/Focus Timer, isolated webviews, and native apps",
        "Per-window Win32 screenshot capture with floating sticky-note WebView2 pins & GitHub Actions NSIS releases",
      ],
      outcomes: [
        "Zero orphaned topmost windows even after abrupt process termination",
        "Automated Windows NSIS installer builds via GitHub Actions",
      ],
    },
  },
  {
    id: "p-ovriax-pos",
    slug: "ovriax-pos",
    title: "Ovriax POS",
    category: "Desktop",
    categoryLabel: "Offline Retail Point-of-Sale & Billing",
    projectType: "Desktop Software",
    year: "2026",
    role: "Full-Stack & Desktop Software Engineer",
    shortDescription:
      "Fast, offline-first Point-of-Sale and inventory software for retail shops — featuring barcode checkout, local tax and receipt printing, shift cash counts, and wireless phone scanning.",
    techStack: [
      "Rust",
      "Tauri",
      "Svelte 5",
      "TypeScript",
      "SQLite",
      "ESC/POS",
      "Ed25519",
      "Win32 API",
    ],
    contributions: [
      "Fast Offline Checkout & Billing Flow",
      "Local SQLite Data & Auto Backups",
      "Thermal Receipt & Cash Drawer Control",
      "Wireless Phone Scanner (Scanqivo)",
    ],
    // Private repository: https://github.com/HasithaLWi/rust-pos
    repoLinks: [],
    sourceBadge: "Private Repo",
    usage: {
      steps: [
        "Install the app on Windows 10/11, pick a folder for your store files, and finish the quick setup wizard with your store license key.",
        "Start a cashier shift with F10, enter the opening cash drawer balance, and scan products right away using a barcode scanner or keyboard.",
        "Pair the Scanqivo mobile app by scanning the QR code under Settings — turning any phone on your shop Wi-Fi into a wireless barcode scanner.",
        "Close the shift with F10 using the built-in Sri Lankan Rupee note counter to print an end-of-day sales summary and save a clean automatic backup.",
      ],
      shortcuts: [
        { keys: "F2 / F3", action: "Jump to barcode box / search items by name or code" },
        { keys: "F4 / F5", action: "Hold current bill / bring back a held bill" },
        { keys: "F6 / F8", action: "Change last item quantity / apply bill discount" },
        { keys: "F9 / F10", action: "Collect payment & print receipt / shift & Z-Report" },
      ],
      notes: [
        "Works completely without internet — bills, stock levels, and sales history stay stored safely on the shop PC.",
        "Connects cleanly with the Scanqivo mobile app over local shop Wi-Fi for wireless scanning.",
      ],
    },
    featured: true,
    published: true,
    thumbnail: {
      title: "Ovriax POS Counter & Retail Suite",
      caption: "Desktop retail billing app with fast barcode scanning, local backups, thermal receipts, and wireless phone pairing.",
      imagePath: "/images/projects/Ovriax_POS_thumbnail5.webp",
      placeholderVariant: "terminal",
      highlights: ["Works Offline", "Thermal Receipts", "Phone Scanner"],
    },
    screenshots: [
      {
        title: "Counter Lock & Quick PIN Sign-In",
        caption: "Switch between cashiers quickly with a 4–8 digit counter PIN or full username & password login before opening the register.",
        imagePath: "/images/projects/ovriax/ovriax-1_optimized_q95.webp",
        placeholderVariant: "terminal",
        highlights: ["4–8 Digit PIN", "Role-Based Access"],
      },
      {
        title: "Keyboard-First POS Counter",
        caption: "Scan barcodes or search by name and SKU, hold customer bills, and check out fast with built-in F2–F10 counter shortcuts.",
        imagePath: "/images/projects/ovriax/ovriax-2_optimized_q95.webp",
        placeholderVariant: "terminal",
        highlights: ["F2–F10 Hotkeys", "Barcode & Cart"],
      },
      {
        title: "Cash Shifts, Sales History & Counter Themes",
        caption: "Open cash shifts with starting float, filter sales and refund history by date, and switch across 6 live themes (shown in Lavender Violet).",
        imagePath: "/images/projects/ovriax/ovriax-3_optimized_q95.webp",
        placeholderVariant: "dashboard",
        highlights: ["Shifts & Refunds", "6 Counter Themes"],
      },
      {
        title: "Store Settings, Tax & 80mm Receipt Preview",
        caption: "Manage store receipt details, LKR VAT (18%) & SSCL (2.5%) tax rules, store-wide themes, backups, and mobile scanner pairing with live 80mm preview.",
        imagePath: "/images/projects/ovriax/ovriax-4_optimized_q95.webp",
        placeholderVariant: "dashboard",
        highlights: ["LKR VAT & SSCL", "80mm Receipt Preview"],
      },
    ],
    videos: [
      // {
      //   title: "Ovriax POS Counter Checkout & Hardware Tour",
      //   caption: "Drop a local .mp4 demo into /public/videos/ and configure url in src/lib/data.ts.",
      //   duration: "02:45",
      // },
    ],
    caseStudy: {
      overview:
        "Ovriax POS is an offline-first retail checkout and inventory application built with Rust, Tauri, Svelte 5, and SQLite. It is made for real shop counters that need fast startup, reliable local data storage without internet delays, and smooth support for barcode scanners and receipt printers.",
      challenge:
        "Busy checkout counters cannot afford slow web apps or internet outages holding up customer lines. Shop owners also need accurate bill totals without rounding mistakes, protection against tampering with past bills, and easy support for receipt printers and cash drawers.",
      solution:
        "Built a fast, lightweight Windows desktop app where a Rust backend safely handles billing, inventory, receipts, and backups on the local PC, while a clean interface lets cashiers complete sales with quick keyboard shortcuts — plus built-in local Wi-Fi support for wireless barcode scanning with a phone.",
      architecture:
        "Split into clean, modular Rust backend services (billing math, retail workflows, security, database storage, printer hardware, and phone bridge) powering a responsive Svelte & TypeScript desktop app backed by SQLite.",
      keyFeatures: [
        "Accurate bill totals and tax calculations built for Sri Lankan Rupees (VAT & SSCL), weighted items, and zero rounding errors",
        "Complete shop toolkit: guided setup, product catalog with variants, stock tracking, held customer bills, returns, and Excel/CSV product imports",
        "End-of-day shift closing with a built-in LKR cash note counter, printable daily summary (Z-Report), and automatic database backups",
        "Built-in store security with protected staff PINs, role-based access, offline software activation, and tamper-evident activity logs",
        "Works with standard 58mm and 80mm thermal receipt printers (USB, network, serial, or PDF fallback) plus automatic cash drawer opening",
        "Pairs with the Scanqivo phone app via a quick QR code over shop Wi-Fi so staff can scan products wirelessly",
      ],
      outcomes: [
        "Verified across automated math and UI checks to keep bill calculations accurate",
        "Successfully paired with the Scanqivo mobile companion app for wireless barcode checkout on local Wi-Fi",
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
      imagePath: "/images/projects/aurevilux-thumb.webp",
      placeholderVariant: "commerce",
      highlights: ["Live on Vercel", "GSAP Motion", "Express 5 + Gemini AI"],
    },
    screenshots: [
      {
        title: "Haute Structure Hero & Éléanore AI Concierge",
        caption: "Full-bleed editorial runway opening featuring the Serpentine Saddle Bag highlight card, Atelier Experience rating prompt, and live Éléanore AI concierge widget.",
        imagePath: "/images/projects/aurevilux/aurevilux-hero.webp",
        placeholderVariant: "commerce",
        highlights: ["Bespoke Silhouettes", "Éléanore AI Concierge"],
      },
      {
        title: "Responsive Mobile Luxury Experience",
        caption: "Fluid mobile adaptation preserving editorial serif hierarchy, burgundy CTA clarity, and slide indicators on iOS Safari (aurevilux.vercel.app).",
        imagePath: "/images/projects/aurevilux/aurevilux-mobile.webp",
        placeholderVariant: "mobile",
        highlights: ["iOS Safari Ready", "Editorial Typography"],
      },
      {
        title: "The Atelier Collection & Smart Filters",
        caption: "Live luxury catalog featuring Department, Category, Maison, and Price filtering alongside New Arrivals and Best Sellers curated cards.",
        imagePath: "/images/projects/aurevilux/aurevilux-catalog.webp",
        placeholderVariant: "commerce",
        highlights: ["Multi-Facet Filtering", "Maison Catalog"],
      },
      {
        title: "Piece Detail Lookbook & Sizing View",
        caption: "High-fashion garment presentation with editorial serif split layout, live customer ratings, S/M/L size selector, and instant shopping bag actions.",
        imagePath: "/images/projects/aurevilux/aurevilux-product.webp",
        placeholderVariant: "commerce",
        highlights: ["Editorial Product Page", "Instant Bag Actions"],
      },
    ],
    videos: [
      {
        title: "AureviLux Storefront, Catalog & AI Concierge Demo",
        caption: "Full walkthrough of the editorial luxury storefront, catalog filters, garment lookbook & bag flow, Éléanore AI concierge, and Express 5 + MongoDB integration.",
        duration: "03:07",
        url: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/videos/aurevilux-demo_formatted.mp4",
        poster: "/images/projects/videos/aurevilux-poster.webp",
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
      imagePath: "/images/projects/etec-thumb.webp",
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
        caption: "Live desktop walkthrough of inventory management, counter billing, returns handling, and repair ticket workflows.",
        url: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/videos/etec-demo.webm",
        poster: "/images/projects/videos/etec-poster.webp",
        duration: "07:21",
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
      // {
      //   title: "ETech Storefront & Spring Boot Integration Demo",
      //   caption: "Add demo recording path or YouTube link in src/lib/data.ts.",
      //   duration: "03:00",
      // },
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
    featured: false,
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
      // {
      //   title: "Clinical Notebook & Findings Walkthrough",
      //   caption: "Add a presentation walkthrough video in src/lib/data.ts when available.",
      //   duration: "03:20",
      // },
    ],
    caseStudy: {
      overview:
        "Built for the Vitality Health Network clinical decision-support scenario under CMS Hospital Readmissions Reduction Program directives, transforming 10 years of encounter data into actionable bedside risk tiers.",
      challenge:
        "Raw hospital datasets contain severe missingness (e.g. 96.86% missing weight), survival-bias traps (deceased/hospice discharges), and coded ICD-9 diagnoses opaque to operational teams.",
      solution:
        "Constructed a 4-phase Python & Jupyter pipeline eliminating survival bias (101,766 → 100,114 clean encounters), enriching diagnosis codes, validating pharmacotherapy hypotheses, and deploying the VCI risk stratification score.",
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
    featured: false,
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
      // {
      //   title: "CyberCircuit Gameplay Preview",
      //   caption: "Add screen-captured gameplay video in src/lib/data.ts.",
      //   duration: "01:15",
      // },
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
        "Centralized Zustand state management (useGameStore) for deterministic level loading",
        "Android EAS build ready alongside iOS and Web Expo targets",
      ],
      outcomes: [
        "Demonstrated native-grade 2D mobile game engineering using React Native Skia",
        "Clean separation between game simulation logic and HUD presentation",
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
    releaseTag: "v2.1.0",
    releaseUrl: "https://github.com/HasithaLWi/lecture-doc-generator/releases/tag/v2.1.0",
    downloads: [
      {
        label: "Windows Desktop Studio",
        fileName: "LectureDocGenerator.exe",
        platform: "Windows 10 / 11",
        size: "58.16 MB",
        url: "https://github.com/HasithaLWi/lecture-doc-generator/releases/download/v2.1.0/LectureDocGenerator.exe",
        recommended: true,
      },
    ],
    usage: {
      steps: [
        "Download LectureDocGenerator.exe (58.16 MB standalone executable — no Python installation needed) and double-click to launch.",
        "Open the Settings & API tab, paste your Google Gemini API Key, and click Save Settings to .env.",
        "Switch to the Lecture PDFs tab, click Add PDF Files (1 to 5 lecture slide decks), and click Generate Study Guide (.docx) to monitor progress and open in Word directly.",
      ],
    },
    featured: false,
    published: true,
    thumbnail: {
      title: "Lecture Document Generator v2.1",
      caption: "Batch slide PDF queue, OCR fallback, and automated textbook .docx synthesis.",
      imagePath: "/images/projects/lecture-doc-thumb.webp",
      placeholderVariant: "dashboard",
      highlights: ["Windows .exe", "PyMuPDF + winocr", "Gemini AI"],
    },
    screenshots: [
      {
        title: "Desktop Studio Queue & Live Activity Console",
        caption: "Queue up to 5 PDF decks (page count & size preview), toggle Dark Mode, watch real-time synthesis logs, and open finished .docx guides or the output folder in one click.",
        imagePath: "/images/projects/lecture-doc/lecture-doc-ui.webp",
        placeholderVariant: "dashboard",
        highlights: ["Multi-PDF Queue", "One-Click .docx Open"],
      },
    ],
    videos: [
      // {
      //   title: "Lecture Doc Generator Workflow Demo",
      //   caption: "Add demo video link in src/lib/data.ts.",
      //   duration: "02:00",
      // },
    ],
    caseStudy: {
      overview:
        "A packaged Windows desktop utility (LectureDocGenerator.exe) converting university lecture slide PDFs — including image-only Canva and PowerPoint decks — into cleanly structured Microsoft Word study guides.",
      challenge:
        "Lecture slides often consist of sparse bullet points or rasterized slide images that lack full explanatory context for exam preparation.",
      solution:
        "Combined PyMuPDF text/image extraction with native Windows OCR (winocr) and Google Gemini synthesis to generate structured Word documents via python-docx.",
      architecture:
        "CustomTkinter GUI (gui.py) orchestrating a headless Python extraction, OCR, LLM synthesis, and python-docx formatting pipeline.",
      keyFeatures: [
        "Multi-deck PDF queue processing with real-time progress tracking",
        "Hybrid text extraction + Windows OCR fallback for image-based slides",
        "Gemini-powered expansion into textbook-style explanations and .docx output",
        "Packaged as a zero-setup standalone Windows .exe release",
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
    releaseTag: "v0.1.0",
    releaseUrl: "https://github.com/HasithaLWi/video-formatter/releases/tag/v0.1.0",
    downloads: [
      {
        label: "Windows Setup Installer",
        fileName: "PureClip-Setup-0.1.0.exe",
        platform: "Windows x64",
        size: "131.87 MB",
        url: "https://github.com/HasithaLWi/video-formatter/releases/download/v0.1.0/PureClip-Setup-0.1.0.exe",
        recommended: true,
      },
      {
        label: "Windows Portable (.exe)",
        fileName: "PureClip-Portable-0.1.0.exe",
        platform: "Windows Portable",
        size: "131.43 MB",
        url: "https://github.com/HasithaLWi/video-formatter/releases/download/v0.1.0/PureClip-Portable-0.1.0.exe",
      },
      {
        label: "macOS Apple Silicon (.dmg)",
        fileName: "PureClip-0.1.0-arm64.dmg",
        platform: "macOS arm64",
        size: "151.47 MB",
        url: "https://github.com/HasithaLWi/video-formatter/releases/download/v0.1.0/PureClip-0.1.0-arm64.dmg",
      },
      {
        label: "Linux AppImage",
        fileName: "PureClip-0.1.0.AppImage",
        platform: "Linux x64",
        size: "154.10 MB",
        url: "https://github.com/HasithaLWi/video-formatter/releases/download/v0.1.0/PureClip-0.1.0.AppImage",
      },
      {
        label: "Linux Debian (.deb)",
        fileName: "pureclip_0.1.0_amd64.deb",
        platform: "Ubuntu / Debian",
        size: "143.77 MB",
        url: "https://github.com/HasithaLWi/video-formatter/releases/download/v0.1.0/pureclip_0.1.0_amd64.deb",
      },
    ],
    usage: {
      steps: [
        "Download PureClip-Setup-0.1.0.exe (or PureClip-Portable-0.1.0.exe for USB / zero-install use, or .dmg/.AppImage/.deb for macOS/Linux).",
        "Drop video files onto the Electron workspace to preview with DirectX/DXVA2 GPU decoding and select MP4/WebM/MKV/GIF or audio extraction presets.",
        "Run conversion — FFmpeg 7.1 is bundled automatically, stripping GPS/device metadata by default and moving the moov atom for instant web playback.",
      ],
      notes: [
        "FFmpeg 7.1 is bundled inside the installer — no external PATH configuration required.",
      ],
    },
    featured: false,
    published: true,
    thumbnail: {
      title: "PureClip Desktop Video Suite",
      caption: "Privacy-first metadata stripping, instant remuxing, and FFmpeg 7.1 video compression across Windows, macOS & Linux.",
      imagePath: "/images/projects/pureclip-thumb.webp",
      placeholderVariant: "terminal",
      highlights: ["Electron 35", "Bundled FFmpeg 7.1", "Up to 75% Smaller"],
    },
    screenshots: [
      {
        title: "Full Formatting, Profile & Privacy Studio",
        caption: "Inspect source resolution, codec, FPS, and duration — convert between MP4 (H.264), WebM (VP9), MKV, MOV, MP3, and 2-Pass GIF with Instant Remux, Balanced (~65–75% smaller), High Quality, or Compact profiles plus GPS metadata removal & FastStart toggles.",
        imagePath: "/images/projects/pureclip/pureclip-ui.webp",
        placeholderVariant: "terminal",
        highlights: ["MP4 / WebM / GIF", "Privacy Clean Engine"],
      },
    ],
    videos: [
      // {
      //   title: "PureClip Compression Benchmark Demo",
      //   caption: "Add benchmark/demo clip in src/lib/data.ts.",
      //   duration: "01:40",
      // },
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
      "Python desktop application implementing 8 custom compression engines — from 2D DPCM lossless .icomp binary encoding to frequency-quantized smart compression.",
    techStack: ["Python", "Desktop GUI", "Algorithms"],
    contributions: [
      "Custom .icomp Binary Format Design",
      "2D DPCM Lossless & Smart Binary Modes",
      "Delta-RLE Text String Encoders",
      "PyInstaller & Nuitka Native Builds",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/img-cmp-python" },
    ],
    releaseTag: "v0.1.4.0",
    releaseUrl: "https://github.com/HasithaLWi/img-cmp-python/releases/tag/v0.1.4.0",
    downloads: [
      {
        label: "Windows x64 Portable (PyInstaller)",
        fileName: "PixelScan_v0.1.2.0_Windows_x64.zip",
        platform: "Windows 10 / 11",
        size: "20.66 MB",
        url: "https://github.com/HasithaLWi/img-cmp-python/releases/download/v0.1.4.0/PixelScan_v0.1.2.0_Windows_x64.zip",
        recommended: true,
      },
      {
        label: "Windows x64 Native C (Nuitka)",
        fileName: "PixelScan_Nuitka_v0.1.2.0_Windows_x64.zip",
        platform: "Windows 10 / 11",
        size: "20.24 MB",
        url: "https://github.com/HasithaLWi/img-cmp-python/releases/download/v0.1.4.0/PixelScan_Nuitka_v0.1.2.0_Windows_x64.zip",
      },
    ],
    usage: {
      steps: [
        "Download either Windows ZIP archive (no Python installation required).",
        "Right-click the downloaded ZIP file and click Extract All.",
        "Double-click PixelScan.exe to open the CustomTkinter studio and switch between Direct File Formatter (WebP/JPEG/PNG) or the 8 .icomp compression engines & lossless verifier.",
      ],
      notes: [
        "If Windows SmartScreen displays a prompt on first launch, choose More info → Run anyway.",
      ],
    },
    featured: false,
    published: true,
    thumbnail: {
      title: "PixelScan — Image Compression Suite",
      caption: "8 selectable lossless and binary image codecs packaged in a Python GUI.",
      imagePath: "/images/projects/pixelscan-thumb.webp",
      placeholderVariant: "dashboard",
      highlights: ["8 Codecs", "100% Lossless Mode", "60% Smaller Smart Mode"],
    },
    screenshots: [
      {
        title: "8 Compression Engines & Binary Studio",
        caption: "Switch between Binary Smart Mode, 2D DPCM Binary Lossless Mode, and 6 readable string codecs (Delta-RLE, Pattern Deduplication, Palette, HEX, RGB RLE, Raw Pixel List) with live .icomp byte savings.",
        imagePath: "/images/projects/pixelscan/pixelscan-compress.webp",
        placeholderVariant: "dashboard",
        highlights: ["Binary Smart & Lossless", "8 Codecs"],
      },
      {
        title: "Decompress & Reconstruct (.icomp → PNG / WebP / JPEG)",
        caption: "Load any .icomp archive, reconstruct millions of pixels in fractions of a second (0.127s), inspect live preview, and save to Lossless PNG, Modern WebP, or Quality JPEG.",
        imagePath: "/images/projects/pixelscan/pixelscan-decompress.webp",
        placeholderVariant: "dashboard",
        highlights: ["Fast Reconstruction", "Multi-Format Export"],
      },
      {
        title: "Lossless Pixel-for-Pixel Verifier",
        caption: "Audit reconstructed output against the original image pixel by pixel — confirming zero mismatched pixels in lossless mode or exact quantization delta counts in smart mode.",
        imagePath: "/images/projects/pixelscan/pixelscan-verifier.webp",
        placeholderVariant: "analytics",
        highlights: ["0-Error Audit", "Diff Telemetry"],
      },
      {
        title: "Direct Image Formatter (WebP, JPEG & PNG)",
        caption: "Convert images directly into optimized WebP (95% / 85% / 75% / 100% Lossless), JPEG, or PNG with automatic size-savings telemetry (+76.1% smaller on 2 MB test media).",
        imagePath: "/images/projects/pixelscan/pixelscan-formatter.webp",
        placeholderVariant: "dashboard",
        highlights: ["WebP & JPEG Presets", "Dark/Light Studio UI"],
      },
    ],
    videos: [
      // {
      //   title: "PixelScan Compression & Reconstruction Demo",
      //   caption: "Add demo clip in src/lib/data.ts.",
      //   duration: "01:30",
      // },
    ],
    caseStudy: {
      overview:
        "PixelScan explores low-level image representation and compression in Python — scanning pixel matrices into custom .icomp binary packages and reconstructing images with exact mathematical fidelity in lossless modes.",
      challenge:
        "Naive ASCII text encoding of pixel strings introduces ~300% file bloat compared to raw binary streams.",
      solution:
        "Engineered pure binary engines (bin_smart with frequency quantization and bin_lossless with 2D DPCM spatial prediction) alongside educational text-based encoders (delta-RLE), achieving ~60% reduction over standard JPEGs in smart mode.",
      architecture:
        "Python core codec engine wrapped in a desktop GUI and compiled to standalone executables via PyInstaller and Nuitka.",
      keyFeatures: [
        "8 selectable compression engines spanning binary smart, binary lossless, and text RLE",
        "Zero pixel reconstruction error in 2D DPCM lossless mode",
        "Custom .icomp container packaging and decompression",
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
    role: "Extension & React TypeScript Developer",
    shortDescription:
      "Browser extension and companion player showing two synchronized subtitles at once (e.g., Sinhala & English) with auto-saved storage, quick timing offsets, D-Pad positioning, and drag-and-drop.",
    techStack: ["React", "TypeScript", "Vite", "HTML5"],
    contributions: [
      "Chrome Side Panel & Quick Toolbar Popup",
      "Dual UTF-8 Subtitle Reader (.srt / .vtt)",
      "Live Per-Track Sync & 2D Position Controls",
      "Auto-Saved Browser Storage Cache",
    ],
    repoLinks: [
      { label: "GitHub Repo", url: "https://github.com/HasithaLWi/duel-subtitle-player" },
    ],
    releaseTag: "v1.0",
    releaseUrl: "https://github.com/HasithaLWi/duel-subtitle-player/releases/tag/v1.0",
    downloads: [
      {
        label: "Chrome Extension ZIP",
        fileName: "duel-subtitle-player-extension.zip",
        platform: "Chrome / Edge / Brave",
        size: "0.28 MB",
        url: "https://github.com/HasithaLWi/duel-subtitle-player/releases/download/v1.0/duel-subtitle-player-extension.zip",
        recommended: true,
      },
    ],
    usage: {
      steps: [
        "Download duel-subtitle-player-extension.zip and extract it to a folder on your computer.",
        "Open Chrome, Edge, or Brave, go to chrome://extensions, and switch on \"Developer mode\" in the top-right corner.",
        "Click \"Load unpacked\" in the top-left corner and select the extracted extension folder (or dist/).",
        "Open any online video or movie, click the pinned SubDual icon (\"Video Detected\"), and click \"Open Full Side Panel Controls\" (or press Alt+S).",
        "Upload or drag-and-drop .srt / .vtt files into Subtitle 1 (Primary) and Subtitle 2 (Secondary), then tune sync offsets, colors, background style, and D-Pad screen placement.",
      ],
      shortcuts: [
        { keys: "Alt + S", action: "Open / close SubDual Side Panel" },
        { keys: "Alt + ↑ / ↓", action: "Move subtitles vertically (Up / Down)" },
        { keys: "Alt + ← / →", action: "Move subtitles horizontally (Left / Right)" },
        { keys: "[ / ]", action: "Adjust Subtitle 1 sync offset (±0.2s)" },
        { keys: "{ / }", action: "Adjust Subtitle 2 sync offset (±0.2s)" },
        { keys: "\\", action: "Show / hide subtitle overlay" },
        { keys: "Space", action: "Play / pause video" },
      ],
      notes: [
        "Uploaded subtitle files stay cached in browser storage so refreshing the page or changing styles will not clear them.",
        "Supports full UTF-8 languages including Sinhala, English, Tamil, Spanish, French, and Japanese.",
      ],
    },
    featured: false,
    published: true,
    thumbnail: {
      title: "SubDual Dual Subtitle Extension",
      caption: "Simultaneous primary & secondary subtitle tracks over any online video player.",
      imagePath: "/images/projects/subdual-thumb.webp",
      placeholderVariant: "extension",
      highlights: ["Chrome Side Panel", "UTF-8 Sinhala/English", "±0.1s Sync"],
    },
    screenshots: [
      {
        title: "Step 2 — Enable Chrome Developer Mode",
        caption: "Open chrome://extensions in Chrome, Edge, or Brave and toggle on \"Developer mode\" in the top-right corner.",
        imagePath: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/step_2_optimized_q95.webp",
        placeholderVariant: "extension",
        highlights: ["chrome://extensions", "Developer Mode On"],
      },
      {
        title: "Step 3 — Load the Unpacked Extension",
        caption: "Click \"Load unpacked\" in the top-left corner and choose the extracted SubDual extension folder (or dist/).",
        imagePath: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/step_3_optimized_q95.webp",
        placeholderVariant: "extension",
        highlights: ["Load Unpacked", "Select Folder"],
      },
      {
        title: "Step 4 — Detect Video & Open Side Panel",
        caption: "Play any online video, click the SubDual toolbar icon (\"Video Detected\"), and launch Full Side Panel Controls (Alt+S).",
        imagePath: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/step_4_optimized_q95.webp",
        placeholderVariant: "extension",
        highlights: ["Video Detected", "Alt+S Side Panel"],
      },
      {
        title: "Step 5 — Load Dual Subtitles & Customize Display",
        caption: "Load .srt / .vtt tracks into Subtitle 1 & 2, fine-tune timing offsets (±0.1s / ±0.5s), style fonts/backgrounds, and move with the D-Pad.",
        imagePath: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/step_5_optimized_q95.webp",
        placeholderVariant: "extension",
        highlights: ["Subtitle 1 & 2", "Offsets & D-Pad"],
      },
    ],
    videos: [
      // {
      //   title: "SubDual Extension Demo",
      //   caption: "Add demo clip in src/lib/data.ts.",
      //   duration: "01:45",
      // },
    ],
    caseStudy: {
      overview:
        "SubDual is a browser extension and standalone player built with React, TypeScript, and Vite so viewers and language learners can watch videos with two synchronized subtitle languages on screen at the same time.",
      challenge:
        "Most video players only allow one subtitle track at a time, lose loaded local subtitles on refresh, and offer no quick way to fix sync delays or move captions independently.",
      solution:
        "Built a Chrome Side Panel (Alt+S) and toolbar popup alongside a draggable on-video overlay supporting UTF-8 scripts (Sinhala, English, Tamil, Japanese, etc.), independent ±0.1s/±0.5s sync offsets, D-Pad 2D positioning, custom styling, and persistent browser caching.",
      architecture:
        "React 18 + TypeScript + Vite extension bundling the toolbar popup, Chrome Side Panel, standalone HLS player, and background/content-script overlay manager.",
      keyFeatures: [
        "Watch with two synchronized subtitle tracks at once over streaming players (YouTube, MP4, HLS) or the standalone player",
        "Full Unicode/UTF-8 rendering for Sinhala, Tamil, English, Spanish, French, Japanese, and more",
        "Independent sync offsets (±0.1s / ±0.5s buttons and keyboard shortcuts) plus auto-saved storage across page refreshes",
        "Drag-and-drop .srt / .vtt loading with font sizing, custom text colors, background opacity presets, and D-Pad 2D positioning",
      ],
      outcomes: [
        "Kept loaded subtitle tracks intact across page reloads and live style edits using browser storage caching",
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
      caption: "Java 21 & JavaFX desktop clinical suite with role-based dashboards, schedule management, and Hibernate ORM persistence.",
      imagePath: "/images/projects/serenity-thumb.webp",
      placeholderVariant: "dashboard",
      highlights: ["Java 21", "Hibernate 6.6", "Ehcache JCache"],
    },
    screenshots: [
      {
        title: "Role-Based Welcome & Sign-In",
        caption: "Split-screen Serenity brand login supporting Admin and Receptionist workspace portals with password visibility toggle and recovery flow.",
        imagePath: "/images/projects/serenity/serenity-login.webp",
        placeholderVariant: "dashboard",
        highlights: ["Role-Based Login", "Admin & Receptionist"],
      },
      {
        title: "Therapist Management & Schedule Grid",
        caption: "Manage therapist records (Dr. Marsha Linehan, Dr. Carl Jung, Dr. Albert Ellis, Dr. Marsha Ellis) and map hourly weekly availability slots.",
        imagePath: "/images/projects/serenity/serenity-schedule.webp",
        placeholderVariant: "dashboard",
        highlights: ["Weekly Time Grid", "Master Availability"],
      },
      {
        title: "Schedule Exceptions, Overtime & Confirmation",
        caption: "Override specific weeks with color-coded Unavailable exceptions (red), Overtime blocks (amber), Available rules (green), and persistent save feedback.",
        imagePath: "/images/projects/serenity/serenity-exceptions.webp",
        placeholderVariant: "dashboard",
        highlights: ["Overtime & Leave Rules", "Modal Validation"],
      },
      {
        title: "Receptionist Dashboard — Patient Intake",
        caption: "Capture patient demographics, contact details, emergency contacts, insurance provider/policy numbers, interview notes, and therapy program enrollments.",
        imagePath: "/images/projects/serenity/serenity-patient.webp",
        placeholderVariant: "dashboard",
        highlights: ["Patient Intake Form", "Insurance & Programs"],
      },
      {
        title: "Session Scheduling & Payment Status",
        caption: "Book patient sessions by therapist, program, date, and open time slot — track statuses (SCHEDULED / Complete Session / Reschedule) and live PAID records.",
        imagePath: "/images/projects/serenity/serenity-session.webp",
        placeholderVariant: "dashboard",
        highlights: ["Session Booking", "Payment Tracking"],
      },
    ],
    videos: [
      {
        title: "Serenity Therapy Center — Clinical & Schedule Walkthrough",
        caption: "Complete desktop walkthrough covering Admin & Receptionist logins, Therapist Schedule Manager (availability, overtime & leave exceptions), patient intake, session booking, and payment tracking.",
        duration: "03:57",
        url: "https://usobczugezbdizrbrtvr.supabase.co/storage/v1/object/public/portfolio/projects_videos/videos/SMHTC-DEMO-V1_formatted.webm",
        poster: "/images/projects/videos/serenity-poster.webp",
      },
    ],
    caseStudy: {
      overview:
        "Built for the ITS1155 ORM module at IJSE, Serenity Mental Health Therapy Center manages patient intake, therapy program enrollments, therapist weekly availability/exceptions, session scheduling, and payment tracking inside separate Admin and Receptionist JavaFX portals backed by Hibernate ORM and MySQL.",
      challenge:
        "Mental health clinics need accurate coordination between therapist master schedules, one-off leave/overtime exceptions, patient multi-program enrollments, and upfront session payments without double-bookings or slow database queries.",
      solution:
        "Designed clean JPA/Hibernate 6.6 entity relationships backed by Ehcache second-level JCache caching alongside dedicated Admin (Therapists, Therapy Programs, User Management, Reports) and Receptionist (Register Patient, Patient List, Schedule Session, Payments) workflows.",
      architecture:
        "Layered MVC + BO/DAO architecture built on Java 21, JavaFX 21, Hibernate Core 6.6, MySQL, Ehcache JCache, Lombok, and JUnit 5 verification.",
      keyFeatures: [
        "Separate role-based dashboards for Clinic Admins and Receptionists after login",
        "Interactive hourly Therapist Schedule Manager supporting Master Rules, Negative Exceptions (Unavailable), Overtime slots, and Booked sessions",
        "Full patient registration capturing emergency contacts, insurance policy details, intake notes, and program enrollment",
        "Session booking & payment workspace supporting completion, rescheduling, and PAID status tracking with Hibernate + Ehcache caching",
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
  { name: "Kotlin", category: "languages", isShowProjectCount: true },
  // { name: "C#", category: "languages", isShowProjectCount: false },

  // Web & Mobile
  { name: "React", category: "web-mobile", isShowProjectCount: true },
  { name: "Next.js", category: "web-mobile", isShowProjectCount: true },
  { name: "React Native", category: "web-mobile", isShowProjectCount: true },
  { name: "Expo", category: "web-mobile", isShowProjectCount: true },
  { name: "Vite", category: "web-mobile", isShowProjectCount: true },
  { name: "Svelte 5", category: "web-mobile", isShowProjectCount: true },
  { name: "Tailwind CSS", category: "web-mobile", isShowProjectCount: true },
  { name: "GSAP", category: "web-mobile", isShowProjectCount: true },

  // Backend & Databases
  { name: "Node.js", category: "backend-data", isShowProjectCount: true },
  { name: "Express", category: "backend-data", isShowProjectCount: true },
  { name: "Spring Boot", category: "backend-data", isShowProjectCount: true },
  { name: "Hibernate ORM", category: "backend-data", isShowProjectCount: true },
  { name: "MySQL", category: "backend-data", isShowProjectCount: true },
  { name: "SQLite", category: "backend-data", isShowProjectCount: true },
  { name: "PostgreSQL", category: "backend-data", isShowProjectCount: false },
  { name: "MongoDB", category: "backend-data", isShowProjectCount: true },
  { name: "Firebase", category: "backend-data", isShowProjectCount: true },
  { name: "Supabase", category: "backend-data", isShowProjectCount: true },

  // Desktop, Systems & AI
  { name: "JavaFX", category: "desktop-ai", isShowProjectCount: true },
  { name: "Tauri", category: "desktop-ai", isShowProjectCount: true },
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
