"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, GitBranch, Link2, Mail, MapPin } from "lucide-react";
import { personal } from "@/content/personal";
import experiences from "@/content/experience/experiences";
import { trackCVDownload, trackExternalLinkClick } from "@/components/providers/AnalyticsProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";

const currentExperience = experiences.find((experience) => experience.current);

const techStackBase = [
  { label: "Backend", tech: ["Java 21", "Spring Boot 3", "Spring Modulith", "RabbitMQ", "PostgreSQL"] },
  { label: "Frontend", tech: ["React 18", "Next.js 15", "Angular 18", "TypeScript", "Tailwind"] },
  { label: "Cloud/DevOps", tech: ["Docker", "AWS", "GitHub Actions", "Vercel", "Linux/Shell"] },
];

function getLocalGreeting(greetings: { morning: string; afternoon: string; evening: string }) {
  const hour = new Date().getHours();
  if (hour < 12) return greetings.morning;
  if (hour < 18) return greetings.afternoon;
  return greetings.evening;
}

export function Hero() {
  const { language, t } = useLanguage();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const greetings = {
      morning: t.hero.greetingMorning,
      afternoon: t.hero.greetingAfternoon,
      evening: t.hero.greetingEvening,
    };
    const updateGreeting = () => setGreeting(getLocalGreeting(greetings));
    updateGreeting();
    const intervalId = window.setInterval(updateGreeting, 60_000);
    return () => window.clearInterval(intervalId);
  }, [t]);

  const stats = [
    { value: `${personal.quickStats.yearsExperience}+`, label: t.hero.statYears },
    { value: `${personal.quickStats.projectsCount}`, label: t.hero.statProjects },
    { value: `${personal.quickStats.certificationsCount}`, label: t.hero.statCertifications },
  ];

  const techStack = [
    ...techStackBase,
    {
      label: t.hero.aiCategoryLabel,
      tech: [language === "en" ? "AI Agents" : "Agentes de IA", "LLMs via APIs", "RAG", "LangGraph", "MCP"],
    },
  ];

  const currentRole = currentExperience ? pick(language, currentExperience.role, currentExperience.roleEn) : "Fullstack Developer";
  const location = pick(language, personal.location, personal.locationEn);
  const cvHref = language === "en" ? "/cv/gabriel-ulick-cv-ats-en.pdf" : "/cv/gabriel-ulick-cv-ats.pdf";
  const cvDownloadName = language === "en" ? "Gabriel_Ulick_Dalla_Bernardina_CV_EN.pdf" : "Gabriel_Ulick_Dalla_Bernardina_CV.pdf";

  const downloadCV = () => trackCVDownload("hero");
  const trackAnchor = (href: string, label: string) => trackExternalLinkClick(href, label);

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-grid-paper" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-status-dot" aria-hidden="true" />
            <span className="hero-greeting" aria-live="polite">{greeting || "\u00a0"}</span>
            <span className="hero-eyebrow-divider" aria-hidden="true">/</span>
            <span>{t.hero.eyebrow}</span>
          </p>

          <h1 id="hero-heading" className="hero-title">
            Gabriel Ulick
            <span>Dalla Bernardina</span>
          </h1>

          <p className="hero-role">
            {currentRole}
            <span aria-hidden="true"> — </span>
            {currentExperience?.company ?? "Basis Tecnologia"}
          </p>

          <div className="hero-mobile-preview" aria-hidden="true">
            <div className="hero-mobile-preview-frame">
              <Image
                src={personal.avatar}
                alt=""
                width={220}
                height={220}
                className="hero-mobile-preview-image"
                sizes="(max-width: 480px) 42vw, 220px"
              />
              <span>{t.hero.profileTag}</span>
            </div>
          </div>

          <p className="hero-intro">
            {t.hero.introLead}{" "}
            <strong>Backend:</strong> {t.hero.introBackend}{" "}
            <strong>Frontend:</strong> {t.hero.introFrontend}{" "}
            <strong>Cloud:</strong> {t.hero.introCloud}{" "}
            <strong>{t.hero.introNowLabel}</strong> {t.hero.introNow}
          </p>

          <div className="hero-tech-stack" aria-label={t.hero.techStackAria}>
            {techStack.map((category) => (
              <div key={category.label} className="tech-category">
                <span className="tech-category-label">{category.label}</span>
                <ul className="tech-list">
                  {category.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <a
              href={cvHref}
              download={cvDownloadName}
              className="hero-button hero-button-primary"
              onClick={downloadCV}
            >
              <Download size={17} aria-hidden="true" />
              {t.hero.downloadCvAts}
            </a>
            <a
              href="#projects"
              className="hero-button hero-button-secondary"
              onClick={() => trackAnchor("#projects", "Ver Projetos")}
            >
              {t.hero.exploreProjects}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="hero-button hero-button-contact"
              onClick={() => trackAnchor("#contact", "Entrar em contato")}
            >
              {t.hero.getInTouch}
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-meta-row">
            <span className="hero-location"><MapPin size={14} aria-hidden="true" />{location}</span>
            <div className="hero-socials" aria-label={t.hero.socialsAria}>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                onClick={() => trackAnchor(personal.github, "GitHub")}
              >
                <GitBranch size={17} aria-hidden="true" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                onClick={() => trackAnchor(personal.linkedin, "LinkedIn")}
              >
                <Link2 size={17} aria-hidden="true" />
              </a>
              <a href="#contact" aria-label={t.hero.getInTouch} onClick={() => trackAnchor("#contact", "Contato")}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-stats" aria-label={t.hero.statsAria}>
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-index" aria-hidden="true">{t.hero.profileIndex}</div>
          <div className="hero-tech-card hero-tech-card-backend" aria-hidden="true">
            <span>BACKEND</span>
            <strong>Java 21 · Spring Boot 3</strong>
          </div>
          <div className="hero-tech-card hero-tech-card-frontend" aria-hidden="true">
            <span>FRONTEND</span>
            <strong>React · Next.js · Angular</strong>
          </div>
          <div className="hero-tech-card hero-tech-card-cloud" aria-hidden="true">
            <span>CLOUD/DEVOPS</span>
            <strong>Docker · AWS · Vercel</strong>
          </div>
          <div className="hero-portrait-frame">
            <Image
              src={personal.avatar}
              alt={t.hero.portraitAlt}
              width={400}
              height={400}
              priority
              className="hero-portrait"
              sizes="(max-width: 768px) 76vw, 36vw"
            />
            <span className="hero-portrait-mark" aria-hidden="true">GU.</span>
          </div>
          <div className="hero-caption">
            <span className="hero-caption-line" aria-hidden="true" />
            <span>{location}</span>
            <span className="hero-caption-separator" aria-hidden="true">·</span>
            <span>{t.hero.country}</span>
          </div>
          <div className="hero-role-card">
            <span className="hero-role-card-label">{t.hero.nowLabel}</span>
            <strong>{currentRole}</strong>
            <span>{currentExperience?.company ?? "Basis Tecnologia da Informação"}</span>
          </div>
        </div>
      </div>
      <a className="hero-scroll-cue" href="#about" onClick={() => trackAnchor("#about", "Sobre")}>
        <span>{t.hero.scrollCue}</span>
        <ArrowDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
