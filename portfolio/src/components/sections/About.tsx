"use client";

import { motion } from "framer-motion";
import { Target, TrendingUp, Lightbulb, Brain, Code, Server, Globe, Database, Award, GraduationCap } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";
import { personal, education } from "@/content/personal";

const highlights = [
  { 
    icon: Server, 
    title: "Backend Engineering", 
    description: "Java 21, Spring Boot 3, Spring Modulith, RabbitMQ, PostgreSQL/SQL Server, Hibernate/JPA, JWT/OAuth, Swagger/OpenAPI. Arquitetura modular, mensageria assíncrona, observabilidade, testes JUnit/Mockito.", 
    color: "from-green-500 to-emerald-500" 
  },
  { 
    icon: Globe, 
    title: "Frontend Engineering", 
    description: "React 18, Next.js 15 (App Router, Server Components, ISR), Angular 18, TypeScript, Tailwind CSS, Framer Motion. Performance (Core Web Vitals), SEO, DX, component libraries, state management (NgRx, React Context).", 
    color: "from-blue-500 to-cyan-500" 
  },
  { 
    icon: Database, 
    title: "Data & Cloud-Native", 
    description: "PostgreSQL (advanced indexing, partitioning), Redis, Docker, Docker Compose, AWS (Lambda, CloudWatch, S3, EC2), GitHub Actions CI/CD, Vercel, Nginx, Linux/Shell. Deploy automatizado, pipelines -40% tempo.", 
    color: "from-orange-500 to-red-500" 
  },
  { 
    icon: Brain, 
    title: "IA Aplicada (em especialização)", 
    description: "Agentes de IA e code assistants no fluxo diário de desenvolvimento; integração de LLMs via APIs. Estudos em andamento: RAG (LangChain, LlamaIndex), embeddings, vector DBs (Pinecone, Chroma, pgvector), agentes com LangGraph, MCP e avaliação (RAGAS, PromptFoo).", 
    color: "from-purple-500 to-pink-500" 
  },
];

const metrics = [
  { label: "Otimização de Consultas", value: "−5s", description: "Endpoints de listagem Spring Boot otimizados com projeções JPA e indexação (Basis)", icon: TrendingUp },
  { label: "Tempo de Deploy", value: "-40%", description: "Pipelines Docker + GitHub Actions CI/CD (SIAD)", icon: Code },
  { label: "Captação de Leads", value: "+35%", description: "Landing page Next.js com foco em performance e SEO (SIAD)", icon: Target },
  { label: "Erros de Integração", value: "-30%", description: "Integrações entre sistemas com tratamento de erros e retentativas (SIAD)", icon: Award },
  { label: "Mobile Offline-First", value: "SQLite + Sync", description: "App de vendas offline-first com SQLite local e sincronização com a API (SIAD)", icon: TrendingUp },
  { label: "Nota do TCC", value: "10/10", description: "E-commerce fullstack: Next.js + Spring Boot + PostgreSQL + Stripe + Docker (IFES)", icon: Award },
];

function parseContentDate(value: string): Date {
  const [year, month = "1", day = "1"] = value.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day), 12);
}

export function About() {
  return (
    <section id="about" className="section bg-[var(--bg-secondary)]" aria-labelledby="about-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Target className="h-4 w-4" aria-hidden="true" />
            Sobre Mim
          </span>
          <h2 id="about-heading" className="about-heading font-display text-3xl md:text-4xl font-bold text-[var(--fg-primary)] max-w-4xl mx-auto mb-4">
            Desenvolvedor Fullstack com foco em <span className="text-[var(--accent-primary)]">qualidade de código</span> e <span className="text-[var(--accent-primary)]">impacto mensurável</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto leading-relaxed">
            {personal.bio}
          </p>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.1} className="about-highlights mb-12 md:mb-16">
          {highlights.map((highlight, index) => (
            <StaggerItem key={highlight.title}>
              <ScrollReveal delay={index * 0.1} className="h-full">
                <div className="card p-6 h-full group relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn("p-3 rounded-xl bg-gradient-to-br", highlight.color, "text-white")}>
                      <highlight.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[var(--fg-primary)]">{highlight.title}</h3>
                  </div>
                  <p className="text-[var(--fg-secondary)] leading-relaxed">{highlight.description}</p>
                </div>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="mb-16">
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-6 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
              Formação Acadêmica
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={edu.id} className={cn("relative pl-6 pb-6 border-l-2 border-[var(--border-subtle)] last:border-0 last:pb-0", index > 0 && "mt-6 pt-6")}>
                  <div className="absolute left-0 top-0 w-4 h-4 rounded-full bg-[var(--accent-primary)] border-4 border-[var(--bg-primary)] -ml-2" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-[var(--fg-primary)]">{edu.degree}</h4>
                      <p className="text-[var(--fg-secondary)]">{edu.institution}</p>
                      <p className="text-sm text-[var(--fg-muted)]">{edu.location} · {parseContentDate(edu.startDate).getFullYear()} – {edu.endDate ? parseContentDate(edu.endDate).getFullYear() : "Presente"}</p>
                    </div>
                  </div>
                  {edu.grade && (
                    <p className="mt-2 text-sm text-[var(--accent-primary)] font-medium">Nota: {edu.grade}</p>
                  )}
                  {edu.tcc && (
                    <div className="mt-4 p-4 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)]">
                      <h5 className="font-medium text-[var(--fg-primary)] mb-1">{edu.tcc.title}</h5>
                      <p className="text-sm text-[var(--fg-secondary)]">{edu.tcc.description}</p>
                      <p className="mt-2 text-sm text-[var(--accent-primary)] font-medium">{edu.tcc.grade} · {parseContentDate(edu.tcc.date).toLocaleDateString("pt-BR")}</p>
                    </div>
                  )}
                  {edu.activities && edu.activities.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {edu.activities.map((activity, i) => (
                        <span key={i} className="badge badge-primary text-xs">{activity}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <h4 className="font-semibold text-[var(--fg-primary)] mb-3">Idiomas</h4>
              <div className="flex flex-wrap gap-2">
                {personal.languages.map((lang) => (
                  <span key={lang.name} className="badge badge-primary text-xs">
                    {lang.name} — {lang.level}{lang.score ? ` (${lang.score})` : ""}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-6 flex items-center gap-2 text-center">
            <Award className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
            Resultados Mensuráveis
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                className="card p-6 text-center group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center justify-center gap-2 mb-3">
                  <metric.icon className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                </div>
                <div className="font-display text-3xl md:text-4xl font-bold text-[var(--fg-primary)] mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-[var(--fg-secondary)] font-medium mb-1">{metric.label}</div>
                <div className="text-xs text-[var(--fg-muted)]">{metric.description}</div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-16">
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-4 flex items-center gap-2">
              <Lightbulb className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
              Foco Atual de Estudos
            </h3>
            <p className="text-[var(--fg-secondary)] mb-6">{personal.currentFocus}</p>
            <div className="flex flex-wrap gap-2">
              {["RAG", "LangChain", "Agentes de IA", "MCP", "Engenharia de Prompts", "LLMs", "Embeddings", "Vector Search", "LLMOps"].map((skill) => (
                <span key={skill} className="badge badge-primary">{skill}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}