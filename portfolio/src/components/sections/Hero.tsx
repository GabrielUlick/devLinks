"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, GitBranch, Link2, Mail, MapPin, Zap } from "lucide-react";
import { personal } from "@/content/personal";
import experiences from "@/content/experience/experiences";
import { trackCVDownload, trackExternalLinkClick } from "@/components/providers/AnalyticsProvider";

const currentExperience = experiences.find((experience) => experience.current);

const stats = [
  { value: `${personal.quickStats.yearsExperience}+`, label: "anos de experiência" },
  { value: `${personal.quickStats.projectsCount}+`, label: "projetos entregues" },
  { value: `${personal.quickStats.certificationsCount}+`, label: "certificações" },
];

const techStack = [
  { label: "Backend", tech: ["Java 21", "Spring Boot 3", "Spring Modulith", "RabbitMQ", "PostgreSQL"] },
  { label: "Frontend", tech: ["React 18", "Next.js 15", "Angular 18", "TypeScript", "Tailwind"] },
  { label: "Cloud/DevOps", tech: ["Docker", "Kubernetes", "GitHub Actions", "Vercel", "AWS"] },
  { label: "AI/ML", tech: ["RAG", "LangGraph", "MCP", "GPT-4o", "Claude"] },
];

function getLocalGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

export function Hero() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const updateGreeting = () => setGreeting(getLocalGreeting());
    updateGreeting();
    const intervalId = window.setInterval(updateGreeting, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const downloadCV = () => trackCVDownload("hero");
  const trackAnchor = (href: string, label: string) => trackExternalLinkClick(href, label);

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-heading">
      {/* Recruiter Banner */}
      <div className="fixed top-0 left-0 right-0 z-[var(--z-tooltip)] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)] px-4 py-2 text-center text-sm font-medium shadow-lg animate-slide-down">
        <div className="container mx-auto flex items-center justify-center gap-4 flex-wrap">
          <span className="flex items-center gap-1">
            <Zap className="h-4 w-4 animate-pulse" aria-hidden="true" />
            <strong>Disponível para oportunidades</strong> — Início imediato | Remoto (Brasil) | CLT/PJ
          </span>
          <a 
            href="#contact" 
            className="px-4 py-1.5 bg-[var(--fg-inverse)]/20 hover:bg-[var(--fg-inverse)]/30 rounded-full text-sm font-medium transition-colors"
            onClick={() => trackAnchor("#contact", "Recruiter Banner - Contact")}
          >
            Falar comigo
            <ArrowUpRight className="h-3 w-3 ml-1" aria-hidden="true" />
          </a>
          <a 
            href="/cv/gabriel-ulick-cv-ats.pdf" 
            download="Gabriel_Ulick_Dalla_Bernardina_CV.pdf"
            className="px-4 py-1.5 bg-[var(--fg-inverse)]/20 hover:bg-[var(--fg-inverse)]/30 rounded-full text-sm font-medium transition-colors"
            onClick={downloadCV}
          >
            <Download className="h-3 w-3 mr-1" aria-hidden="true" />
            CV (ATS)
          </a>
        </div>
      </div>

      <div className="hero-grid-paper" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-status-dot" aria-hidden="true" />
            <span className="hero-greeting" aria-live="polite">{greeting || "\u00a0"}</span>
            <span className="hero-eyebrow-divider" aria-hidden="true">/</span>
            <span>Engenharia de Software Fullstack</span>
          </p>

          <h1 id="hero-heading" className="hero-title">
            Gabriel Ulick
            <span>Dalla Bernardina</span>
          </h1>

          <p className="hero-role">
            {currentExperience?.role ?? "Fullstack Developer"}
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
              <span>PERFIL · GU.</span>
            </div>
          </div>

          <p className="hero-intro">
            3+ anos entregando sistemas fullstack de ponta a ponta. 
            <strong>Backend:</strong> Java 21, Spring Boot 3, Spring Modulith, RabbitMQ, PostgreSQL/SQL Server. 
            <strong>Frontend:</strong> React 18, Next.js 15 (App Router, Server Components), Angular 18, TypeScript, Tailwind. 
            <strong>Cloud:</strong> Docker, K8s, GitHub Actions, Vercel. 
            <strong>Agora:</strong> IA Aplicada — RAG, Agents (LangGraph), MCP.
          </p>

          <div className="hero-tech-stack" aria-label="Stack tecnológico completo">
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
              href="/cv/gabriel-ulick-cv-ats.pdf"
              download="Gabriel_Ulick_Dalla_Bernardina_CV.pdf"
              className="hero-button hero-button-primary"
              onClick={downloadCV}
            >
              <Download size={17} aria-hidden="true" />
              Baixar CV (ATS)
            </a>
            <a
              href="#projects"
              className="hero-button hero-button-secondary"
              onClick={() => trackAnchor("#projects", "Ver Projetos")}
            >
              Explorar projetos
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="hero-button hero-button-contact"
              onClick={() => trackAnchor("#contact", "Entrar em contato")}
            >
              Entrar em contato
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-meta-row">
            <span className="hero-location"><MapPin size={14} aria-hidden="true" />{personal.location}</span>
            <div className="hero-socials" aria-label="Redes sociais">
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
              <a href="#contact" aria-label="Entrar em contato" onClick={() => trackAnchor("#contact", "Contato")}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-stats" aria-label="Resumo profissional">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-index" aria-hidden="true">01 / PERFIL</div>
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
            <strong>Docker · K8s · Vercel</strong>
          </div>
          <div className="hero-portrait-frame">
            <Image
              src={personal.avatar}
              alt="Retrato de Gabriel Ulick Dalla Bernardina"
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
            <span>{personal.location}</span>
            <span className="hero-caption-separator" aria-hidden="true">·</span>
            <span>Brasil</span>
          </div>
          <div className="hero-role-card">
            <span className="hero-role-card-label">AGORA</span>
            <strong>{currentExperience?.role ?? "Fullstack Developer"}</strong>
            <span>{currentExperience?.company ?? "Basis Tecnologia da Informação"}</span>
          </div>
        </div>
      </div>
      <a className="hero-scroll-cue" href="#about" onClick={() => trackAnchor("#about", "Sobre")}>
        <span>Conheça meu trabalho</span>
        <ArrowDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
