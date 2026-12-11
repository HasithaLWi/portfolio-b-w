# Final Implementation Plan — Hasitha Wijesinghe Portfolio

This plan defines the architecture, visual system, WebGL hero engineering, centralized data model, and multi-page structure for building the new portfolio in `f:\IJSE\THIRED SEM\RAD\portfolio\portfolio`.

---

## 1. Confirmed Design & Product Decisions

| Decision | Confirmed Choice | Implementation Rule |
| :--- | :--- | :--- |
| **Color System** | **White + Black + Signal Emerald** | **Zero blue** (no `#0B1220`, `slate-*`, `cyan`, `sky`) and **zero neon** blooms. |
| **Hero Polarity** | **Crisp White Studio Front → Dark Obsidian Blueprint Behind** | Daylight editorial front layer (`#FFFFFF`) revealing an inverted obsidian technical layer (`#070709`) on hover. |
| **Hero Layout** | **12-Column Split + Framed Right Portrait** | Left: status pill, `Manrope` H1, subtle role switcher, bio, CTAs, social row. Right: grounded `profile4.png` studio frame. **No floating cards or icon bubbles.** |
| **Hero WebGL** | **Full-Hero WebGL2 Fluid-Lightning Hover Reveal** | Upgraded `My2DText` Navier-Stokes solver spanning the entire hero viewport with DOM-synced layout baking. |
| **Projects** | **14 GitHub Repos → 12 Structured Projects** | Paired frontend/backend repos unified into full-stack case studies with dual repo links + placeholders for missing media. |
| **Centralized Data** | **Single Source of Truth in `src/lib/data.ts`** | Every text label, project, skill, timeline entry, placeholder visual, nav item, and contact channel lives in `data.ts`. |
| **Pages** | **`/` (Home), `/projects`, `/projects/[slug]`, `/contact`** | Adopts Zentynova's alternating section cadence and dedicated case-study + contact page architecture. |

---

## 2. Color Tokens & Typography (`src/app/globals.css` + `src/app/layout.tsx`)

### Strict Neutral + Restrained Emerald Palette (No Blue, No Neon)
To avoid both neon glare and WCAG low-contrast green text on white, Emerald uses calibrated surface/text pairings:

- **Light Surfaces**:
  - Primary Canvas: `#FFFFFF`
  - Elevated Surface / Cards: `#F6F6F7` (Alabaster)
  - Hairline Borders: `#E4E4E7` (Neutral Zinc-200)
  - Primary Ink: `#09090B` (Obsidian Ink)
  - Secondary Ink: `#52525B` (Neutral Zinc-600)
- **Dark Surfaces**:
  - Primary Void: `#050505`
  - Section Dark / Card Surface: `#0A0A0C` / `#121215`
  - Dark Hairline Borders: `rgba(255, 255, 255, 0.11)`
  - Primary White Text: `#FAFAFA`
  - Secondary Muted Text: `#A1A1AA` (Neutral Zinc-400)
- **Signal Emerald Accent (5–10% Restraint — No Neon Shadows)**:
  - Text & Icons on Light: `#047857` / `#059669` (readable contrast on white)
  - Accent Fills, Status Dot & WebGL Rim: `#10B981`
  - Subtle Tints: `rgba(16, 185, 129, 0.08)` background / `rgba(16, 185, 129, 0.24)` hairline border

### Typography (`next/font/google`)
- `--font-heading`: **Manrope** (`500`, `600`, `700`, `800`) — tight tracking (`-0.025em`)
- `--font-sans`: **Inter** (`400`, `500`, `600`)
- `--font-mono`: **JetBrains Mono** (`400`, `500`) — coordinate tags, repo badges, dates, tech stacks

---

## 3. Tech Stack & Project Setup

Initialize inside `f:\IJSE\THIRED SEM\RAD\portfolio\portfolio`:
- **Framework**: Next.js 16 (App Router), React 19, TypeScript 5 (`strict: true`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`, `@theme inline`)
- **Motion & Icons**: `motion` (or `framer-motion` — `motion/react` matching Zentynova) + `lucide-react`
- **3D / WebGL**: Custom WebGL2 Navier-Stokes shader (`HeroRevealCanvas.tsx`) + optional lazy-loaded `@react-three/fiber` / `@react-three/drei` (`ThreeDHandler.tsx`) for 3D model cards if needed.
- **Migrated Local Assets** (copied from old portfolio `public/`):
  - `public/images/profile4.png` (Hero portrait)
  - `public/DP.png` (Favicon / metadata avatar)
  - `public/images/etec-1.png` through `etec-4.png` (ETec Manager real screenshots)
  - `public/models/well.glb`, `well2.glb`, `well3.glb` (if retaining 3D samples)
  - `public/cv/` directory prepared for your PDF resume (`resumeUrl` in `data.ts`).

---

## 4. Full-Hero WebGL Hover Reveal Architecture

### Upgrades Over Old `My2DText.tsx`
1. **No Per-Frame Texture Uploads**: Remove `updateTextTexture()` from `requestAnimationFrame`. Offscreen canvas drawing runs **only** on initial mount, font load, and `ResizeObserver` events.
2. **HiDPI Sharpness**: Use `Math.min(window.devicePixelRatio, 2)` instead of `1`.
3. **Viewport Sleep**: Pause the `requestAnimationFrame` loop via `IntersectionObserver` when the user scrolls below the hero so GPU usage drops to 0%.
4. **Full Accessibility & Clickability**: Interactive buttons, links, and role switcher live on an elevated `z-30` layer while the `<section>` forwards `pointermove` / `touchmove` coordinates into the `z-20` WebGL canvas (`pointer-events-none`).

### Layer Stack (`src/components/hero/EditorialHero.tsx`)
1. **`z-10` — Crisp White Studio Front (SSR HTML + Next `<Image>`)**:
   - `#FFFFFF` canvas with subtle `1px` neutral architectural grid (`rgba(9, 9, 11, 0.04)`).
   - **Left (`lg:col-span-7`)**:
     - Status badge (`Available for work · Sri Lanka`) with calm emerald dot.
     - `<h1>` Display Name: **Hasitha Wijesinghe**.
     - **Subtle Role Switcher**: Smooth vertical slide / opacity cross-fade (`AnimatePresence mode="wait"`, `3.2s` interval, paused if `prefers-reduced-motion`) cycling through:
       `Full-Stack Software Engineer` → `Mobile App Developer (React Native)` → `Desktop & Systems Architect` → `AI & Data Engineering Builder`
     - Concise 2-line bio + Primary CTA (`Explore Selected Work ->`), Secondary CTA (`Get in Touch`), plus minimal GitHub / LinkedIn / Email icon links.
   - **Right (`lg:col-span-5`)**:
     - Grounded architectural portrait card (`bg-[#F6F6F7] border-[#E4E4E7] rounded-2xl`) housing `profile4.png` cleanly anchored to the bottom edge, topped with a minimal monospace header (`HW // 01` · `PORTFOLIO 2026`).
2. **`z-20` — WebGL2 Fluid-Lightning Behind Reveal (`src/components/hero/HeroRevealCanvas.tsx`)**:
   - Reads exact `getBoundingClientRect()` coordinates of the Front Hero's `<h1>`, role label, and portrait frame on layout changes, baking the **Dark Obsidian Blueprint Behind** texture onto `uBehindTex`:
     - Deep `#070709` obsidian surface with precision wireframe grid lines (`rgba(255,255,255,0.08)`).
     - **Hollow outline display typography** (`ctx.strokeText`) aligned pixel-for-pixel behind `<h1>`.
     - **Technical Blueprint Portrait**: Inverted dark studio card + crisp emerald (`#10B981`) hairline framing + high-contrast monochrome/stencil render of `profile4.png` + corner reticle coordinates.
   - Fluid solver (`SIM_RES = 256`) + `drawLightning` runs on mouse/touch movement across the entire hero, rendering `vec4(behindRgb + edgeMask * emeraldAccent, mask)` so the dark engineering blueprint organically peels open under your cursor with a crisp (non-neon) emerald seam and smoothly heals back.
3. **`z-30` — Interactive Controls Layer**:
   - Ensures CTAs, role switcher, social icons, and bottom scroll capsule remain clickable and crisp at all times, adapting subtly when hovered.

---

## 5. Centralized Data Architecture (`src/lib/data.ts`)

All copy, links, metrics, projects, media placeholders, skills, timeline entries, and contact settings are centralized in **`src/lib/data.ts`** with strict TypeScript interfaces (`src/types/portfolio.ts` or defined cleanly inside `src/lib/data.ts`):

- `siteConfig`: Brand monogram (`<HW />`), SEO metadata, copyright, nav links, footer links.
- `developer`: Name, location, email, GitHub, LinkedIn, status badge, availability note, `roles[]` (for subtle switcher), tagline, bio, `resumeUrl`, `portraitImage`.
- `capabilities[]`: Expanded to **6 Engineering Domains** (balanced 3×2 / 2×3 Zentynova grid):
  1. **Web & Full-Stack Engineering** (React, Next.js, Vite, Node.js/Express, Spring Boot)
  2. **Mobile App Development** (React Native, Expo, Expo Router, Skia, Android & iOS)
  3. **Desktop & Systems Software** (JavaFX, Hibernate ORM, Electron, Python GUI, Rust)
  4. **AI, Automation & Data Science** (Python, Jupyter, Pandas, Risk Modeling, Gemini & Groq APIs)
  5. **Databases & Cloud Architecture** (MySQL, PostgreSQL, MongoDB, Firebase Firestore, Supabase)
  6. **UI/UX, Interactive 3D & Media** (Figma, WebGL / GLSL, Three.js, GSAP, FFmpeg)
- `experiences[]` & `education[]`: Timeline entries from old `data.ts`, cleanly typed and extensible.
- `skillsList[]` & `skillCategories[]`: Expanded with Mobile (`React Native`, `Expo`), Systems (`Rust`, `Electron`), AI/Data (`Python`, `Jupyter`, `Pandas`, `Gemini API`, `FFmpeg`), Cloud (`Firebase`, `Supabase`, `MongoDB`, `Docker`) alongside existing Java/Spring Boot/JavaFX/React/Next.js/PostgreSQL/MySQL/Three.js/Unity/Blender/Figma. `getContributionCount(skillName)` continues auto-computing live project counts directly from `projects[]`!
- `projects[]`: All **14 GitHub repositories** organized cleanly into **12 cohesive, non-redundant projects**, each supporting:
  - `category`: `'Web' | 'Mobile' | 'Desktop' | 'AI & Data' | 'Game'`
  - `repoLinks`: `{ label: string; url: string }[]` (supports pairing frontend + backend repos cleanly!)
  - `liveLink?: string`
  - `media`: `{ thumbnail?: string; placeholderVariant: 'dashboard' | 'mobile' | 'commerce' | 'analytics' | 'terminal' | 'extension'; screenshots: ScreenshotAsset[]; videos: VideoAsset[] }`
  - `caseStudy`: `{ overview, challenge, solution, architecture, keyFeatures[], outcomes[] }`
  - `featured: boolean` (top 4–6 featured on `/`, all 12 browsable on `/projects`)

### Complete 14-Repo → 12-Project Mapping

| # | Project Title | Category | GitHub Repo(s) Linked | Verified Stack & Key Highlights | Media Setup |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Scanqivo** | `Mobile` | `scanqivo` (+ `scanqivo-web` note) | React Native (Expo 58), Expo Router, TypeScript, Firebase Auth/Firestore, Supabase Storage, Wi-Fi POS Scanner (`:47830`), QR/Barcode Studio | Placeholder (`mobile`) ready for screenshots/video |
| 2 | **AureviLux** | `Web` | `aurevilux-react-vite-frontend` + `aurevilux-express.js-backend` | React 19, Vite, Tailwind v4, GSAP + Express 5, TypeScript, MongoDB Atlas, Supabase, Gemini & Groq AI (`aurevilux.vercel.app`) | Placeholder (`commerce`) + Live link |
| 3 | **ETec Manager** | `Desktop` | `ETec-Management-System` | Java, JavaFX, Hibernate ORM, MySQL — inventory, billing & repair logging | **Real `etec-1.png`–`etec-4.png`** + Video placeholder |
| 4 | **ETech Computers Online Store** | `Web` | `its1114-etechcomputers-online-store-frontend` + `its1114-etechcomputers-online-store-backend` | ES6+ Modules, Tailwind CSS, E-T AI Assistant + Java 21, Spring Boot, Spring Security, JPA, MySQL, Docker (`etechcomputers.vercel.app`) | Placeholder (`commerce`) + Live link |
| 5 | **Rust POS** *(Editable Stub)* | `Desktop` | `rust-pos` *(returned 404 — private repo)* | Rust desktop Point-of-Sale system *(stubbed cleanly in `data.ts` with editable description/stack/placeholder)* | Placeholder (`terminal`) |
| 6 | **CyberCircuit** | `Mobile` / `Game` | `cyber-circuit` | React Native, Expo 58, `@shopify/react-native-skia`, `Reanimated`, `Gesture Handler`, Zustand — level-based mobile game | Placeholder (`mobile`) ready for gameplay video |
| 7 | **Vitality Health Risk Modeling** | `AI & Data` | `modeling-for-vitality-health-network` | Python, Jupyter Notebook — 100,114 clinical encounters, ICD-9-CM scraping, Vitality Complexity Index (VCI) readmission stratification | Placeholder (`analytics`) |
| 8 | **Lecture Document Generator** | `AI & Data` / `Desktop` | `lecture-doc-generator` | Python, CustomTkinter (`.exe`), PyMuPDF, Windows OCR (`winocr`), `python-docx`, Google Gemini API — PDF slides to textbook `.docx` | Placeholder (`dashboard`) |
| 9 | **PureClip (Video Formatter)** | `Desktop` | `video-formatter` | Electron 35, Python headless engine, FFmpeg 7.1 — telemetry/GPS privacy stripping & up to 75% video compression | Placeholder (`terminal`) |
| 10 | **PixelScan (Image Compressor)** | `Desktop` | `img-cmp-python` | Python Desktop GUI — 8 compression modes (`.icomp` binary quantization & 2D DPCM lossless) | Placeholder (`dashboard`) |
| 11 | **SubDual (Dual Subtitle Player)** | `Web` | `duel-subtitle-player` | TypeScript, Vite, Chrome Extension (Side Panel + Popup) — synchronized dual `.srt`/`.vtt` subtitles with UTF-8 & timing offsets | Placeholder (`extension`) |
| 12 | **Serenity Therapy Center (ORM)** | `Desktop` | `ITS1155-ORM-CourseWork-The-Serenity-Mental-Health-Therapy-Center` | Java 21, JavaFX 21, Hibernate ORM 6.6, Ehcache JCache — therapy scheduling & patient records | Placeholder (`dashboard`) |

---

## 6. Placeholder Media System (`MediaFrame` + `VideoGalleryPlaceholder`)

Instead of broken `<img src>` or broken `<video>` tags when a project doesn't yet have screenshots/videos:
- **`MediaFrame.tsx`** (inspired by Zentynova's `ScreenshotPreview.tsx`, re-themed to Obsidian/White/Emerald):
  - If an image path exists and loads successfully, renders Next.js `<Image>` cleanly inside a crisp window-chrome frame.
  - If the image path is omitted or fails (`onError`), automatically renders a sharp **interactive-looking wireframe preview** tailored to the project's `placeholderVariant` (`mobile`, `commerce`, `dashboard`, `analytics`, `terminal`, `extension`) with a subtle `"Screenshot Placeholder — Add via data.ts"` badge in dev/optional metadata mode.
- **`ProjectVideoGallery.tsx`**:
  - Supports real YouTube URLs and local `.mp4`/`.webm` paths cleanly.
  - When a project has a `videoPlaceholder` (no file/URL added yet), renders a refined dark theater frame with video title, expected duration, and clean `"Demo Video Slot Ready"` state instead of a broken player.

---

## 7. Pages & Alternating Section Cadence

### Shared Layout (`Navbar.tsx` + `Footer.tsx`)
- **`Navbar.tsx`**: Fixed `72px` Zentynova bar adapting cleanly from crisp dark-ink-on-white over the hero to frosted glass on scroll (`bg-white/90 backdrop-blur-xl border-[#E4E4E7]` over light pages, or seamless contrast). Left: `<HW /> | HASITHA WIJESINGHE`. Center: `Home`, `About`, `Resume`, `Projects`, `Skills`, `Contact`. Right: `Let's Talk ->` pill button (`/contact`) + GitHub icon link.
- **`Footer.tsx`**: Obsidian `#050505` structured 3-column grid (`<HW />` bio + Sri Lanka location, Navigation links, Direct Contact channels) + copyright row.

### Homepage (`/`)
1. **Hero** (`White Studio Front ↔ Dark Obsidian Blueprint Behind` + WebGL2 hover reveal)
2. **About & 6 Capabilities** (`#about` — Pure White `#FFFFFF`)
3. **Experience & Education** (`#resume` — Alabaster `#F6F6F7`, with `Download CV` button)
4. **Featured Projects** (`#projects` — Pure White `#FFFFFF`, showing top 6 featured projects with Category Filter + `"View All 12 Projects ->"` button linking to `/projects`)
5. **Skills & Tooling Matrix** (`#skills` — Obsidian Dark `#09090B` with subtle monochrome grid, category tabs, custom SVG icons, and live project counts)
6. **Final CTA** (Obsidian `#050505` — `"Have a project or role in mind?"` → `/contact`)

### Dedicated Subpages
- **`/projects` (`src/app/projects/page.tsx`)**: Dark `PageHeader` with breadcrumbs + full searchable/filterable directory of all 12 projects across `All`, `Web`, `Mobile`, `Desktop`, `AI & Data`, `Game`.
- **`/projects/[slug]` (`src/app/projects/[slug]/page.tsx`)**:
  - Dark `PageHeader` (breadcrumbs, year, category, GitHub repo buttons for single or paired frontend/backend repos, live preview button).
  - White Narrative + Sticky Sidebar (Overview, Challenge vs Solution cards, Architecture, Key Features; Sidebar: Role, Tech Stack, Observed Outcomes dark card).
  - Dark Video Demonstration Gallery (`ProjectVideoGallery` with graceful placeholder frame).
  - Alabaster Interface Screenshots Gallery (`ProjectScreenshots` with keyboard-navigable Lightbox modal).
  - Related Projects + Dark Bottom CTA linking to `/contact?project=<title>`.
- **`/contact` (`src/app/contact/page.tsx` + `src/components/forms/ContactForm.tsx`)**:
  - Dark `PageHeader` (`CONTACT` · `"Let's build something reliable."`).
  - White 12-column split:
    - **Left (5 cols)**: Direct Channels card (Email with one-click copy button, GitHub, LinkedIn, Sri Lanka / Remote Worldwide, Response time SLA) + Current Availability status card.
    - **Right (7 cols)**: Interactive Inquiry Form (`Name`, `Email`, `Topic` selector: *Full-Stack Web Project / Mobile App / Desktop System / AI & Data / Job Opportunity / General*, `Message`, client-side validation, query-param prefill support from project pages, and prepared `mailto:` dispatch confirmation card).

---

## 8. Verification Plan

Once approved and implemented in `f:\IJSE\THIRED SEM\RAD\portfolio\portfolio`, I will verify:
1. `npm run typecheck` (`tsc --noEmit`) and `npm run lint` pass with zero errors.
2. `npm run build` succeeds cleanly across all static/dynamic routes (`/`, `/projects`, `/projects/[slug]`, `/contact`).
3. Visual and runtime verification in a real browser (`localhost:3000`):
   - Hero WebGL2 hover reveal works across the full hero viewport without blocking clicks on CTAs or role switcher.
   - Zero blue or neon tones remain anywhere in CSS/components.
   - All 12 projects, category filters, skill contribution counts, lightbox modal, and `/contact` form validation work smoothly across desktop and mobile viewports.
