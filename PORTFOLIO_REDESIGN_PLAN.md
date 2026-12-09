# Portfolio Redesign Plan — Gabriel Ulick Dalla Bernardina

**Objective:** Transform the current simple DevLinks page into a world-class, high-end professional showcase that impresses technical recruiters and hiring managers.

---

## 1. EXECUTIVE SUMMARY

### Current State Analysis
- **Site:** Simple link aggregator (DevLinks) + basic About + basic Portfolio pages
- **Tech:** Vanilla HTML/CSS/JS, FontAwesome 4.7, Inter font, GitHub Pages hosting
- **Content:** Underutilizes rich LinkedIn data (3 yrs exp, 7 projects, 71 skills, certifications, measurable results)
- **Assets:** High-quality project images (Harpia e-commerce 11 screenshots), project GIFs, profile photos

### Target State
A **modern, performant, recruiter-centric portfolio** that:
- Tells a compelling professional story through structured content
- Demonstrates technical excellence through the site itself
- Provides quick access to what recruiters need (CV, projects, contact, skills)
- Ranks well in SEO for "Gabriel Ulick Dalla Bernardina developer"
- Works flawlessly on all devices with premium animations

---

## 2. DESIGN STRATEGY & AESTHETIC DIRECTION

### Design Philosophy: "Technical Craftsmanship"
The portfolio itself should demonstrate the engineering quality Gabriel delivers. Every interaction, animation, and layout decision reflects attention to detail.

### Visual Direction
| Aspect | Direction |
|--------|-----------|
| **Mood** | Sophisticated, precise, modern — not flashy |
| **Color Palette** | Deep charcoal/slate base + electric accent (electric blue `#00D4FF` or emerald `#10B981`) + warm neutrals |
| **Typography** | **Display:** Space Grotesk or Syne (technical, geometric) — **Body:** Inter or DM Sans (readable, modern) — **Mono:** JetBrains Mono (code snippets) |
| **Layout** | Asymmetric grid, generous whitespace, clear hierarchy |
| **Motion** | Meaningful micro-interactions: stagger reveals, scroll-triggered animations, hover states that reveal depth |

### Color Palette Proposal (Dark-First, Light Mode Support)

```css
:root {
  /* Dark Mode (Default) */
  --bg-primary: #0A0F1A;           /* Deep navy-charcoal */
  --bg-secondary: #111827;         /* Elevated surfaces */
  --bg-tertiary: #1F2937;          /* Cards, inputs */
  --fg-primary: #F8FAFC;           /* Primary text */
  --fg-secondary: #94A3B8;         /* Secondary text */
  --fg-muted: #64748B;             /* Muted text */
  --accent-primary: #00D4FF;       /* Electric cyan — primary CTA */
  --accent-secondary: #10B981;     /* Emerald — success/secondary */
  --accent-warm: #F59E0B;          /* Amber — warnings/highlights */
  --border-subtle: #1E293B;        /* Subtle borders */
  --border-focus: #00D4FF;         /* Focus rings */
  
  /* Gradients */
  --gradient-hero: linear-gradient(135deg, #0A0F1A 0%, #1E1B4B 50%, #0A0F1A 100%);
  --gradient-accent: linear-gradient(135deg, #00D4FF 0%, #10B981 100%);
  --gradient-card: linear-gradient(145deg, #111827 0%, #1F2937 100%);
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.3);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.4);
  --shadow-lg: 0 12px 40px rgba(0,0,0,0.5);
  --shadow-glow: 0 0 30px rgba(0, 212, 255, 0.15);
}

/* Light Mode */
[data-theme="light"] {
  --bg-primary: #F8FAFC;
  --bg-secondary: #FFFFFF;
  --bg-tertiary: #F1F5F9;
  --fg-primary: #0F172A;
  --fg-secondary: #475569;
  --fg-muted: #94A3B8;
  --border-subtle: #E2E8F0;
  --shadow-sm: 0 1px 2px rgba(15,23,42,0.06);
  --shadow-md: 0 4px 12px rgba(15,23,42,0.08);
  --shadow-lg: 0 12px 40px rgba(15,23,42,0.12);
  --shadow-glow: 0 0 30px rgba(0, 212, 255, 0.1);
  --gradient-hero: linear-gradient(135deg, #F8FAFC 0%, #E0E7FF 50%, #F8FAFC 100%);
}
```

### Design Inspiration References
- **Stripe** — Precision, motion, technical credibility
- **Linear** — Dark mode excellence, keyboard-first, craft
- **Vercel** — Developer-focused, clean, performant
- **Tailwind CSS docs** — Component patterns, interactive examples
- **Aceternity UI** — Modern animated components

---

## 3. INFORMATION ARCHITECTURE & CONTENT STRATEGY

### Site Map (Single-Page App with Deep Links)

```
/                           → Hero + Value Prop + Quick Stats
/about                      → Professional Story + Timeline
/experience                 → Detailed Roles + Achievements + Metrics
/projects                   → Filterable Showcase (featured + all)
/skills                     → Interactive Skill Graph + Proficiency
/certifications             → Verified Credentials
/contact                    → Smart Contact Form + Links
/cv                         → Downloadable PDF (ATS-optimized)
```

### Content Restructuring from LinkedIn Data

#### Hero Section (Above Fold)
- **Name:** Gabriel Ulick Dalla Bernardina
- **Headline:** Junior Fullstack Developer @ Basis Tecnologia
- **Tagline:** "Building scalable systems with Java/Spring Boot & React/Next.js. 3 years delivering measurable impact in public sector & SaaS."
- **Quick Stats Bar:** 3 Years Exp · 7 Production Projects · 71 Skills · 8 Certifications
- **Primary CTAs:** [Download CV] [View Projects] [Contact Me]
- **Social Proof:** GitHub · LinkedIn · Live Site

#### About Section — Professional Narrative
Structure as a **story**, not a list:
1. **Opening Hook** — Current role + promotion trajectory (intern → junior in 11 months)
2. **Technical Identity** — Fullstack with backend depth (Java/Spring Boot) + modern frontend (React/Next.js/Angular)
3. **Domain Experience** — Public sector systems, SaaS, e-commerce, mobile offline-first
4. **Current Focus** — AI-applied development (RAG, agents, MCP, LangChain)
5. **Measured Impact** — Visual metric cards: 5s query optimization, 40% deploy reduction, 35% lead increase

#### Experience Section — Timeline with Depth
Each role card expands to show:
- **Context** — Company, team size, domain
- **Stack Badges** — Visual tech tags
- **Key Achievements** — Bullet points with metrics
- **Technical Highlights** — Expandable details (architecture decisions, challenges solved)
- **Media** — Screenshots, links, diagrams

**Roles to Feature:**
1. **Basis Tecnologia** (Oct 2024–present) — Junior Dev (Sep 2025+) / Intern (Oct 2024–Sep 2025)
   - Java/Spring Boot + Angular/TypeScript + RabbitMQ + SQL Server
   - Public sector systems
   - Metrics: query optimization, test coverage, team mentoring
2. **SIAD Sistemas** (Jun 2023–Oct 2024)
   - React Native offline-first sales app (SQLite + Firestore sync)
   - Next.js landing page (+35% leads)
   - Docker/CI-CD pipelines (-40% deploy time)
3. **Escopo** (Jan–Jun 2024, Freelance)
   - Delivery automation, chatbots, REST APIs
   - Code reviews, agile practices
4. **Top Brands** (Aug 2021–Nov 2022) — IT Technician
   - Infrastructure, 80+ users, servers, network
5. **Vulpe** (May–Aug 2021) — Technical Support

#### Projects Section — Tiered Showcase

**Tier 1: Featured (Hero Projects) — Full Case Studies**
| Project | Stack | Highlights | Media |
|---------|-------|------------|-------|
| **Harpia E-commerce (TCC)** | Next.js + Spring Boot + PostgreSQL + Stripe + Swagger | Top grade, full e-commerce: catalog, cart, checkout, admin panel | 11 screenshots |
| **IntegraVISA** | Spring Boot + Angular + RabbitMQ + SQL Server | Municipal health surveillance digitization, in production | Architecture diagram |
| **FOU Academic Events** | Spring Boot + Next.js + Mapbox + Kotlin Android | Event mgmt + check-in app + venue mapping | Screenshots |

**Tier 2: Technical Depth Projects — Expandable Cards**
- **Pedido Perfeito** — WhatsApp chatbot + Spring Boot + Python (delivery automation)
- **Academic Control System** — Go + Angular + React Native (grades/attendance)
- **Patient Registration** — Next.js + Google Sheets
- **CRUD Animal** — React Native + TypeScript + Expo + SQLite
- **Pokémon Listing** — Vanilla JS + HTML/CSS (responsive, dark mode)
- **CEP API Search** — React + JavaScript
- **SIAD Landing Page** — Next.js + TypeScript (production, +35% leads)

**Tier 3: AI/Experimental — Separate "Lab" Section**
- RAG Chatbot with Vector Search
- LangChain Agents
- MCP Integration Experiments
- Prompt Engineering for Code Generation

#### Skills Section — Interactive Visualization
- **Categorized Clusters:** Frontend, Backend, Mobile, DevOps/Cloud, Databases, Testing, AI/ML, Soft Skills
- **Proficiency Indicators:** Visual bars or radar chart (Years + Depth)
- **Hover/Click:** Shows projects using each skill
- **Filter Projects by Skill** — Cross-linking

#### Certifications Section
- Verified badges with issuer, date, verification links
- Grouped: Testing, Messaging, Cloud, Microservices, Mobile

#### Contact Section — Recruiter-Optimized
- **Smart Form:** Pre-fills from query params (?source=linkedin&role=backend)
- **Direct Links:** Email (mailto), WhatsApp (pre-filled), LinkedIn, GitHub
- **Availability Badge:** "Open to opportunities" / "Currently at Basis" with toggle
- **Response Time Promise:** "Typically respond within 24h"

#### CV Download
- **ATS-Optimized PDF** (already have in `curriculo/`)
- **Multiple Formats:** PDF, DOCX, JSON (for parsing)
- **Versioned:** Date-stamped filenames
- **One-Click Download** with tracking (optional analytics)

---

## 4. TECHNICAL ARCHITECTURE & TECH STACK

### Recommended Stack (Modern, Performant, Maintainable)

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Framework** | **Next.js 14+ (App Router)** | SSR/SSG/ISR, SEO-first, React Server Components, edge-ready |
| **Language** | **TypeScript (Strict)** | Type safety, IDE support, recruiter signal |
| **Styling** | **Tailwind CSS v3 + CSS Variables** | Utility-first, design tokens, dark mode native, small bundle |
| **Animations** | **Framer Motion** | Production-ready, declarative, layout animations, scroll-triggered |
| **UI Components** | **shadcn/ui (Radix UI primitives)** | Accessible, customizable, copy-paste ownership |
| **Icons** | **Lucide React** | Modern, tree-shakeable, consistent |
| **Content** | **MDX + Contentlayer** | Type-safe content, frontmatter, components in markdown |
| **Forms** | **React Hook Form + Zod** | Performant, validated, accessible |
| **Email** | **Resend / Nodemailer** | Reliable transactional email |
| **Analytics** | **Vercel Analytics + Plausible** | Privacy-first, no cookie banner needed |
| **Hosting** | **Vercel** | Native Next.js, edge functions, preview deployments |
| **Domain** | **gabrielulick.com.br** (existing) | Custom domain, professional email |

### Project Structure
```
portfolio/
├── app/
│   ├── (pages)/
│   │   ├── layout.tsx           # Root layout + providers
│   │   ├── page.tsx             # Home/Hero
│   │   ├── about/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx         # Filterable grid
│   │   │   └── [slug]/page.tsx  # Case study detail
│   │   ├── skills/page.tsx
│   │   ├── certifications/page.tsx
│   │   ├── contact/page.tsx
│   │   └── cv/page.tsx
│   ├── api/
│   │   ├── contact/route.ts     # Form submission
│   │   └── cv/route.ts          # PDF generation/serving
│   └── globals.css              # Tailwind + CSS variables
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── layout/                  # Header, Footer, Nav, ThemeToggle
│   ├── sections/                # Hero, Stats, Timeline, ProjectCard, SkillCloud
│   ├── animations/              # ScrollReveal, Stagger, Parallax
│   └── providers/               # ThemeProvider, AnalyticsProvider
├── content/
│   ├── experience/              # .mdx files per role
│   ├── projects/                # .mdx files per project
│   ├── skills/                  # skills.json (structured data)
│   └── certifications/          # certifications.json
├── lib/
│   ├── utils.ts                 # cn(), formatters
│   ├── content.ts               # Contentlayer config
│   └── validations.ts           # Zod schemas
├── public/
│   ├── images/                  # Optimized (WebP/AVIF)
│   ├── cv/                      # PDF, DOCX
│   └── robots.txt, sitemap.xml
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

### Performance Targets (Core Web Vitals)
| Metric | Target | Strategy |
|--------|--------|----------|
| **LCP** | < 1.5s | Hero image preload, optimized fonts, SSR |
| **INP** | < 100ms | Minimal JS, code splitting, web workers for heavy tasks |
| **CLS** | < 0.05 | Aspect ratios, font display swap, reserved space |
| **Bundle** | < 100KB JS | Tree-shaking, dynamic imports, RSC |
| **Lighthouse** | 100/100/100/100 | All green |

### SEO Strategy
- **Structured Data:** JSON-LD Person, WebSite, Project, EducationalOccupationalCredential
- **Meta Tags:** Open Graph, Twitter Cards, canonical URLs
- **Sitemap:** Auto-generated via `next-sitemap`
- **Robots:** Allow all, noindex on draft pages
- **Performance:** Preconnect fonts, DNS prefetch, resource hints
- **Keywords:** "Fullstack Developer Brazil", "Java Spring Boot React Next.js", "Gabriel Ulick Dalla Bernardina"

### Accessibility (WCAG 2.1 AA)
- Semantic HTML5 landmarks
- Focus management, skip links
- Color contrast ratios (4.5:1 minimum)
- Reduced motion support (`prefers-reduced-motion`)
- Screen reader tested (NVDA, VoiceOver)
- Keyboard navigable everywhere

---

## 5. RECRUITER-CENTRIC FEATURES

### Priority Features (Must Have)

| Feature | Description | Recruiter Value |
|---------|-------------|-----------------|
| **One-Click CV Download** | Fixed header CTA + floating button, tracks source | Immediate access to formatted resume |
| **Project Filtering** | By stack, role, type (fullstack/backend/frontend/mobile/AI) | Quick relevance assessment |
| **Skill-to-Project Mapping** | Click skill → see projects using it | Verify claimed proficiency |
| **Measurable Impact Cards** | Visual metrics with context | Evidence-based evaluation |
| **Contact Form with Context** | Pre-fills role interest, source tracking | Qualified leads, faster response |
| **Print-Optimized CV View** | `@media print` stylesheet for browser print | Recruiters often print |
| **Shareable Project Links** | Deep links with OG images | Easy sharing with hiring teams |

### Differentiator Features (Nice to Have)

| Feature | Description |
|---------|-------------|
| **Interactive Architecture Diagrams** | Mermaid.js renderings for key systems |
| **Code Snippets with Copy** | Key implementations (auth, caching, sync logic) |
| **Timeline Scrubber** | Horizontal scroll timeline with keyboard nav |
| **Theme-Aware Project Screenshots** | Auto-switch light/dark project images |
| **AI Chat Assistant** | "Ask about my experience" - RAG on own content |
| **Availability Calendar** | Calendly embed for screening calls |
| **Testimonials/References** | LinkedIn recommendations displayed |

### Recruiter Journey Optimization

```
Landing → Hero (3s scan) → Projects (30s browse) 
  → Experience (1min read) → Skills (verify) 
  → Download CV (instant) → Contact (2 clicks)
```

**Total Time to Decision:** < 3 minutes

---

## 6. ANIMATION & INTERACTION SPECIFICATIONS

### Motion Principles
1. **Purposeful** — Every animation communicates state change or guides attention
2. **Performant** — Transform/opacity only, `will-change` judiciously, 60fps
3. **Respectful** — `prefers-reduced-motion` disables all non-essential motion
4. **Consistent** — Shared easing (`cubic-bezier(0.4, 0, 0.2, 1)`), durations (150-300ms)

### Key Animations

| Component | Animation | Trigger |
|-----------|-----------|---------|
| **Hero Entrance** | Staggered fade-up (name → headline → stats → CTAs) | Page load |
| **Scroll Reveal** | Fade + slide up (200ms stagger) | IntersectionObserver |
| **Project Cards** | Hover: lift (translateY -8px), glow border, image zoom 1.02x | Hover/Focus |
| **Skill Tags** | Scale 1.05 + color shift | Hover |
| **Timeline** | Line draws progressively, dots pulse | Scroll |
| **Theme Toggle** | Icon morph (sun ↔ moon) + background cross-fade | Click |
| **Nav Links** | Underline slide from center | Hover |
| **Form Inputs** | Label float, border glow | Focus |
| **CV Download** | Button ripple + toast confirmation | Click |
| **Page Transitions** | AnimateSharedLayout (Framer Motion) | Navigation |

### Reduced Motion Fallback
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 7. IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Week 1-2)
- [ ] Initialize Next.js 14 + TypeScript + Tailwind + ESLint/Prettier
- [ ] Set up CSS variables design system (colors, spacing, typography)
- [ ] Configure Contentlayer for MDX content
- [ ] Set up shadcn/ui component library
- [ ] Create ThemeProvider (dark/light/system) with persistence
- [ ] Build layout components: Header, Footer, Navigation, ThemeToggle
- [ ] Implement global styles, reset, typography scale

### Phase 2: Core Pages (Week 2-3)
- [ ] **Hero Section** — Animated entrance, stats bar, CTAs
- [ ] **About Page** — Narrative content, metric cards, timeline summary
- [ ] **Experience Page** — Expandable timeline cards with media
- [ ] **Projects Index** — Filterable grid, search, category tabs
- [ ] **Project Detail** — Case study template with gallery, stack, links
- [ ] **Skills Page** — Interactive visualization, proficiency, filter projects
- [ ] **Certifications Page** — Badge grid with verification links
- [ ] **Contact Page** — Form with validation, toast, honeypot spam protection
- [ ] **CV Page** — Download buttons, print view, version history

### Phase 3: Content Population (Week 3)
- [ ] Migrate all LinkedIn data to MDX/JSON content files
- [ ] Optimize all images (WebP/AVIF, responsive sizes, blur placeholders)
- [ ] Write compelling case study content for 3 featured projects
- [ ] Create skill taxonomy with proficiency levels
- [ ] Generate structured data (JSON-LD) for all entities

### Phase 4: Polish & Animation (Week 4)
- [ ] Implement Framer Motion animations (scroll reveal, stagger, hover)
- [ ] Add page transitions with AnimateSharedLayout
- [ ] Implement reduced motion support
- [ ] Keyboard navigation audit
- [ ] Screen reader testing (NVDA/VoiceOver)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)

### Phase 5: Performance & Launch (Week 4-5)
- [ ] Lighthouse CI in GitHub Actions
- [ ] Bundle analysis, optimize imports
- [ ] Configure Vercel: preview deployments, custom domain, analytics
- [ ] Set up Resend for contact form email
- [ ] Submit sitemap to Google Search Console
- [ ] Configure Plausible/Vercel Analytics
- [ ] Final QA checklist

### Phase 6: Post-Launch (Ongoing)
- [ ] Monitor Core Web Vitals
- [ ] A/B test CTAs (Download CV vs View Projects)
- [ ] Add new projects quarterly
- [ ] Collect recruiter feedback
- [ ] Iterate on conversion rates

---

## 8. CONTENT MIGRATION CHECKLIST

### From `dados.json` → Structured Content

- [ ] **Personal Info** → `content/personal.json`
- [ ] **Experiences** → `content/experience/*.mdx` (one per role)
- [ ] **Projects** → `content/projects/*.mdx` (one per project)
- [ ] **Skills** → `content/skills/skills.json` (categorized, with proficiency)
- [ ] **Certifications** → `content/certifications/certifications.json`
- [ ] **Education** → `content/education.json`
- [ ] **Languages** → `content/languages.json`

### From `portfolio-gabriel/fotos/` → `public/images/`

- [ ] Profile photos → `images/profile/` (WebP, multiple sizes)
- [ ] LinkedIn banner → `images/hero/` (hero background option)
- [ ] Harpia screenshots → `images/projects/harpia/` (11 images, optimized)
- [ ] Project GIFs → Convert to WebM/MP4 for performance

### From `portfolio-gabriel/curriculo/` → `public/cv/`

- [ ] PDF (ATS) → `cv/gabriel-ulick-cv-ats-2026-12.pdf`
- [ ] DOCX → `cv/gabriel-ulick-cv-2026-12.docx`
- [ ] Generate JSON version for structured parsing

---

## 9. RISK MITIGATION

| Risk | Impact | Mitigation |
|------|--------|------------|
| **Scope creep** | Timeline slip | Fixed phases, MVP first, nice-to-haves in backlog |
| **Animation performance** | Poor CWV | Budget: 100KB JS, test on low-end devices, reduced motion |
| **Content gaps** | Weak case studies | Write content in parallel, use AI to draft then refine |
| **Image optimization** | Large bundle | Automated via Next/Image, CI check for unoptimized assets |
| **SEO regression** | Lost visibility | Lighthouse CI gate, structured data validation |
| **Domain/config issues** | Launch delay | Pre-configure Vercel, test DNS early |

---

## 10. SUCCESS METRICS

### Quantitative (Track via Analytics)
- **CV Download Rate** — Target: >15% of unique visitors
- **Contact Form Conversion** — Target: >5% of visitors
- **Project Detail Views** — Target: >2 per session
- **Time on Site** — Target: >3 minutes
- **Return Visitor Rate** — Target: >20%
- **Core Web Vitals** — All green (LCP <1.5s, INP <100ms, CLS <0.05)

### Qualitative (Recruiter Feedback)
- "Easy to find relevant experience"
- "CV downloads cleanly"
- "Projects demonstrate claimed skills"
- "Contact response is fast"
- "Site feels professional and technical"

---

## 11. BUDGET & RESOURCE ESTIMATE

### Development (Solo)
| Phase | Hours | Notes |
|-------|-------|-------|
| Foundation | 16-24 | Setup, config, design system |
| Core Pages | 32-40 | 8 pages + components |
| Content Migration | 12-16 | Writing, optimization, MDX |
| Animation/Polish | 16-24 | Framer Motion, accessibility |
| Performance/Launch | 8-12 | CI, Vercel, analytics, SEO |
| **Total** | **84-116** | ~2-3 weeks full-time |

### Ongoing (Monthly)
- Vercel Pro: $20/mo (if needed for analytics/bandwidth)
- Resend: Free tier (3k emails/mo)
- Plausible: $9/mo (or Vercel Analytics free)
- Domain: Already owned

---

## 12. NEXT STEPS

### Immediate Actions (This Week)
1. **Approve this plan** — Confirm direction, priorities, timeline
2. **Choose accent color** — Electric cyan `#00D4FF` vs Emerald `#10B981` vs custom
3. **Select display font** — Space Grotesk vs Syne vs custom
4. **Finalize project selection** — Confirm 3 featured projects for case studies
5. **Set up repository** — GitHub repo with branch protection, CI

### Week 1 Kickoff
```bash
# Initialize project
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd portfolio
npm i -D @tailwindcss/typography contentlayer framer-motion lucide-react react-hook-form zod
npm i next-themes @radix-ui/react-slot class-variance-authority clsx tailwind-merge
npx shadcn-ui@latest init
```

---

## APPENDIX: CONTENT SAMPLES

### Sample Project MDX Structure
```mdx
---
title: "Harpia E-commerce Platform"
slug: "harpia-ecommerce"
status: "featured"
role: "Fullstack Developer (TCC)"
period: "Jul 2023 – Dec 2024"
stack: ["Next.js 14", "Spring Boot 3", "PostgreSQL", "Stripe", "Swagger", "Docker"]
metrics:
  - label: "Grade"
    value: "10/10 (Top Score)"
  - label: "Scope"
    value: "Catalog, Cart, Checkout, Admin Panel, Payments"
links:
  github: "https://github.com/GabrielUlick/harpia-ecommerce"
  demo: "https://harpia-demo.vercel.app"
  caseStudy: "/projects/harpia-ecommerce"
images:
  hero: "/images/projects/harpia/harpia-005.png"
  gallery:
    - "/images/projects/harpia/harpia-000.png"
    - "/images/projects/harpia/harpia-001.png"
    # ... 11 total
featured: true
---

# Harpia E-commerce Platform

**Context:** Final graduation project (TCC) for Bachelor's in Information Systems at IFES, developed in partnership with Harpia Consultoria Júnior.

## Challenge
Build a production-ready e-commerce platform from scratch...

## Architecture
[Mermaid diagram: Next.js frontend → Spring Boot API → PostgreSQL]

## Key Technical Decisions
- **Server Components** for product catalog (SEO + performance)
- **Stripe Checkout** for PCI-compliant payments
- **Swagger/OpenAPI** for contract-first API development
- **Docker Compose** for consistent dev/prod environments

## Results
- Delivered on schedule with top grade
- Full admin panel for inventory/orders management
- Responsive design, dark mode, accessibility compliant
```

---

**Document Version:** 1.0  
**Created:** 2026-12-08  
**Author:** Kilo AI Assistant  
**Status:** Ready for Review & Approval