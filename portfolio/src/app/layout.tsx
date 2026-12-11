import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { SkipLink } from "@/components/layout/SkipLink";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// Production URL of the portfolio. Override with NEXT_PUBLIC_SITE_URL when a custom domain is attached.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-three-beta-p6hkmwedk9.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      "name": "Gabriel Ulick Dalla Bernardina",
      "url": siteUrl,
      "image": `${siteUrl}/images/profile/avatar.jpg`,
      "sameAs": [
        "https://github.com/GabrielUlick",
        "https://www.linkedin.com/in/gabriel-ulick-dalla-bernardina/",
      ],
      "jobTitle": "Junior Fullstack Developer",
      "worksFor": {
        "@type": "Organization",
        "name": "Basis Tecnologia da Informação",
        "url": "https://basis.com.br",
      },
      "knowsAbout": [
        "Java",
        "Spring Boot",
        "React",
        "Next.js",
        "TypeScript",
        "Angular",
        "Node.js",
        "PostgreSQL",
        "RabbitMQ",
        "Docker",
        "AWS",
        "CI/CD",
        "Test Automation",
        "Software Architecture",
        "RAG",
        "LLM",
        "LangChain",
        "AI Agents",
      ],
      "description": "Fullstack Developer specializing in Java/Spring Boot backend and React/Next.js frontend. 3+ years delivering measurable impact in public sector and SaaS. Specializing in Applied AI (AI agents, LLM integration via APIs; ongoing studies in RAG, LangGraph, MCP).",
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "IFES - Instituto Federal do Espírito Santo",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "Gabriel Ulick Dalla Bernardina | Portfolio",
      "description": "Portfolio of Gabriel Ulick Dalla Bernardina - Junior Fullstack Developer",
      "publisher": {
        "@id": `${siteUrl}/#person`,
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteUrl}/#projects`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#projects`,
      "name": "Featured Projects",
      "description": "Fullstack projects built with Java/Spring Boot and React/Next.js",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Pico — Trip and Fleet Management System",
            "url": `${siteUrl}/projects/pico`,
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web, Android",
            "description": "Offline-first trip and fleet management: Next.js web dashboard + Android app (React/Capacitor) with local SQLite and sync. Prisma, PostgreSQL, NextAuth, Turborepo monorepo.",
          },
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Harpia E-commerce Platform",
            "url": `${siteUrl}/projects/harpia-ecommerce`,
            "applicationCategory": "E-commerce",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "BRL",
            },
            "description": "Production-ready e-commerce with Next.js 14, Spring Boot 3, PostgreSQL, Stripe, Docker. Capstone project with top grade (10/10).",
          },
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "SoftwareApplication",
            "name": "IntegraVISA - Health Surveillance System",
            "url": `${siteUrl}/projects/integravisa`,
            "applicationCategory": "Public Sector",
            "operatingSystem": "Web",
            "description": "System for municipal health surveillance built with Next.js (latest), TypeScript, Tailwind CSS and shadcn/ui.",
          },
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "SoftwareApplication",
            "name": "FOU - Academic Event Management",
            "url": `${siteUrl}/projects/fou-events`,
            "applicationCategory": "Education",
            "operatingSystem": "Web, Mobile",
            "description": "Multi-platform event management: Next.js, Spring Boot, Kotlin/Jetpack Compose, Mapbox, PostgreSQL. QR code check-in with offline reading.",
          },
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Pedido Perfeito - WhatsApp Delivery Chatbot",
            "url": `${siteUrl}/projects/pedido-perfeito`,
            "applicationCategory": "Automation",
            "operatingSystem": "Web",
            "description": "WhatsApp chatbot for delivery automation with a guided conversational flow. Spring Boot, Python/FastAPI, RabbitMQ, PostgreSQL.",
          },
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gabriel Ulick Dalla Bernardina | Fullstack Developer (Java/Spring Boot & React/Next.js)",
    template: "%s | Gabriel Ulick Dalla Bernardina",
  },
  description: "Fullstack Developer at Basis Tecnologia. 3+ years building scalable systems with Java/Spring Boot (backend) and React/Next.js/Angular (frontend). Specializing in Applied AI (AI agents, LLM integration via APIs). Public sector & SaaS expertise.",
  keywords: [
    "Fullstack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Angular Developer",
    "Node.js Developer",
    "PostgreSQL",
    "RabbitMQ",
    "Docker",
    "CI/CD",
    "Test Automation",
    "Software Architecture",
    "RAG",
    "LLM",
    "LangChain",
    "AI Agents",
    "MCP",
    "Gabriel Ulick Dalla Bernardina",
    "Software Developer Brazil",
    "Junior Fullstack Developer",
    "Remote Developer Brazil",
  ],
  authors: [{ name: "Gabriel Ulick Dalla Bernardina" }],
  creator: "Gabriel Ulick Dalla Bernardina",
  publisher: "Gabriel Ulick Dalla Bernardina",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Gabriel Ulick Dalla Bernardina | Fullstack Developer Portfolio",
    title: "Gabriel Ulick Dalla Bernardina | Fullstack Developer (Java/Spring Boot & React/Next.js)",
    description: "Fullstack Developer at Basis Tecnologia. 3+ years building scalable systems with Java/Spring Boot (backend) and React/Next.js/Angular (frontend). Specializing in Applied AI (AI agents, LLM integration via APIs).",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Gabriel Ulick Dalla Bernardina - Fullstack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Ulick Dalla Bernardina | Fullstack Developer (Java/Spring Boot & React/Next.js)",
    description: "Fullstack Developer at Basis Tecnologia. 3+ years building scalable systems with Java/Spring Boot (backend) and React/Next.js/Angular (frontend). Specializing in Applied AI (AI agents, LLM integration via APIs).",
    images: ["/images/og-default.jpg"],
    creator: "@GabrielUlick",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F2EA" },
    { media: "(prefers-color-scheme: dark)", color: "#090D11" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light')}catch(e){}",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('language')==='en')document.documentElement.lang='en'}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--fg-primary)] transition-colors duration-200">
        <LanguageProvider>
          <SkipLink />
          {children}
          <CommandPalette />
        </LanguageProvider>
      </body>
    </html>
  );
}