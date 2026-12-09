"use client";

import { motion } from "framer-motion";
import { Building2, Briefcase, Calendar, MapPin, Code, Database, Server, Globe, CheckCircle, ExternalLink, ChevronDown, ChevronUp, TrendingUp } from "lucide-react";
import { useState } from "react";
import { ScrollReveal, StaggerContainer, StaggerItem, HoverLift } from "@/components/animations/ScrollReveal";
import { cn, formatDateRange } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import experiences from "@/content/experience/experiences";
import { trackExternalLinkClick } from "@/components/providers/AnalyticsProvider";

const skillCategories: Record<string, string> = {
  "Java": "backend",
  "Spring Boot": "backend",
  "Angular": "frontend",
  "TypeScript": "frontend",
  "RabbitMQ": "messaging",
  "Microsoft SQL Server": "databases",
  "Hibernate/JPA": "databases",
  "JUnit": "testing",
  "Mockito": "testing",
  "Git": "devops",
  "IntelliJ IDEA": "devops",
  "Docker": "devops",
  "SQLite": "databases",
  "MySQL": "databases",
  "Node.js": "backend",
  "Next.js": "frontend",
  "React Native": "mobile",
  "Cloud Firestore": "databases",
  "Firebase": "databases",
  "React.js": "frontend",
  "JavaScript": "frontend",
  "HTML": "frontend",
  "CSS": "frontend",
  "SASS": "frontend",
  "TypeORM": "databases",
  "PostgreSQL": "databases",
  "API REST": "backend",
  "Infraestrutura": "devops",
  "Redes de computadores": "devops",
  "Hardware": "devops",
  "Servidores": "devops",
  "Suporte técnico": "devops",
  "Linux": "devops",
  "Windows": "devops",
  "Kotlin": "mobile",
  "Jetpack Compose": "mobile",
  "Mapbox": "frontend",
  "Python": "backend",
  "FastAPI": "backend",
  "Go": "backend",
  "Gin": "backend",
  "GORM": "databases",
  "Angular Material": "frontend",
  "Expo": "mobile",
  "Expo-SQLite": "databases",
  "Expo Router": "mobile",
  "Tailwind CSS": "frontend",
  "Framer Motion": "frontend",
  "Vercel": "devops",
  "GitHub Actions": "devops",
  "Kubernetes": "devops",
  "Nginx": "devops",
  "JasperReports": "backend",
  "Keycloak": "devops",
  "LangChain": "ai",
  "LLMs": "ai",
  "Embeddings": "ai",
  "Vector Search": "ai",
  "MCP": "ai",
  "Agentes de IA": "ai",
  "Engenharia de Prompts": "ai",
  "LLMOps": "ai",
  "PromptFoo": "ai",
  "RAGAS": "ai",
  "WhatsApp Business API": "backend",
  "WebSocket": "messaging",
  "NgRx": "frontend",
  "Angular 18": "frontend",
  "Spring Modulith": "backend",
  "gov.br": "devops",
  "Stripe": "backend",
  "Swagger/OpenAPI": "backend",
  "JWT/OAuth": "backend",
  "Docker Compose": "devops",
  "Railway": "devops",
  "Vercel AI SDK": "ai",
  "Claude": "ai",
  "OpenAI GPT-4o": "ai",
  "Cohere": "ai",
  "Pinecone": "ai",
  "Chroma": "ai",
  "pgvector": "ai",
  "LangSmith": "ai",
  "Langfuse": "ai",
  "GitHub API": "devops",
  "DeepSeek Coder": "ai",
  "Cursor": "devops",
  "VS Code": "devops",
};

function SkillBadge({ name }: { name: string }) {
  const category = skillCategories[name] || "other";
  const categoryColors: Record<string, string> = {
    frontend: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    backend: "bg-green-500/10 text-green-400 border-green-500/20",
    mobile: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    databases: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    messaging: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    devops: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    testing: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    ai: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    other: "bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] border-[var(--border-subtle)]",
  };
  return (
    <Badge className={cn("experience-skill-badge text-xs", categoryColors[category])}>
      {name}
    </Badge>
  );
}

export function Experience() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Experiência Profissional
          </span>
          <h2 id="experience-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            <span className="text-[var(--accent-primary)]">3+ anos</span> construindo sistemas escaláveis
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            De estagiário a desenvolvedor júnior, entregando valor em setor público, SaaS, e-commerce e mobile.
          </p>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.1} className="experience-timeline relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-[var(--accent-primary)] to-transparent -translate-x-1/2 hidden lg:block" aria-hidden="true" />
          
          {experiences.map((exp, index) => (
            <StaggerItem key={exp.id} className="experience-timeline-item">
              <ScrollReveal delay={index * 0.1} direction={index % 2 === 0 ? "left" : "right"}>
                <HoverLift
                  lift={4}
                  className={cn(
                    "experience-timeline-card-wrap relative",
                    index % 2 === 0 ? "experience-timeline-card-right" : "experience-timeline-card-left"
                  )}
                >
                  <div className="card relative">
                    <div
                      className={cn(
                        "experience-timeline-marker absolute top-6 w-6 h-6 rounded-full bg-[var(--accent-primary)] border-4 border-[var(--bg-primary)] z-10",
                        index % 2 === 0 ? "experience-timeline-marker-right" : "experience-timeline-marker-left"
                      )}
                      aria-hidden="true"
                    />
                    
                    <div className="p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] flex-shrink-0">
                          <Building2 className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-[var(--fg-primary)]">{exp.role}</h3>
                          <p className="text-[var(--fg-secondary)] text-sm">{exp.company}</p>
                        </div>
                      </div>

                      <div className="experience-meta flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
                        <span className={cn("badge badge-primary text-xs", exp.current ? "bg-[var(--accent-primary-dim)] text-[var(--accent-primary)]" : "")}>
                          {exp.type}
                        </span>
                        <span className="badge text-xs">
                          <Calendar className="h-3 w-3 mr-1" aria-hidden="true" />
                          {formatDateRange(exp.startDate, exp.endDate)}
                        </span>
                        <span className="badge text-xs">
                          <MapPin className="h-3 w-3 mr-1" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-[var(--fg-secondary)] text-sm mb-4 leading-relaxed">{exp.description}</p>

                      <div className="experience-skills flex flex-wrap gap-2.5 mb-5" role="list" aria-label="Tecnologias utilizadas">
                        {exp.skills.slice(0, 8).map((skill) => (
                          <SkillBadge key={skill} name={skill} />
                        ))}
                        {exp.skills.length > 8 && (
                          <Badge variant="outline" className="text-xs">
                            +{exp.skills.length - 8} mais
                          </Badge>
                        )}
                      </div>

                      {expandedItems.includes(exp.id) && (
                        <motion.div
                          id={`${exp.id}-details`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 space-y-4"
                        >
                          <div className="border-t border-[var(--border-subtle)] pt-4">
                            <h4 className="font-medium text-[var(--fg-primary)] mb-3 flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                              Principais Contribuições
                            </h4>
                            <ul className="space-y-2 text-[var(--fg-secondary)] text-sm">
                              {exp.achievements.map((achievement, i) => (
                                <li key={i} className="flex items-start gap-2 pl-6 relative">
                                  <span className="absolute left-0 top-1 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {exp.metrics.length > 0 && (
                            <div className="border-t border-[var(--border-subtle)] pt-4">
                              <h4 className="font-medium text-[var(--fg-primary)] mb-3 flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                                Métricas de Impacto
                              </h4>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {exp.metrics.map((metric, i) => (
                                  <div key={i} className="p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)]">
                                    <div className="font-display text-lg font-bold text-[var(--accent-primary)]">{metric.value}</div>
                                    <div className="text-xs text-[var(--fg-secondary)]">{metric.label}</div>
                                    <div className="text-xs text-[var(--fg-muted)] mt-1">{metric.context}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {exp.media.length > 0 && (
                            <div className="border-t border-[var(--border-subtle)] pt-4">
                              <h4 className="font-medium text-[var(--fg-primary)] mb-3">Mídia do Projeto</h4>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {exp.media.map((media, i) => (
                                  <div key={i} className="aspect-video bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)] overflow-hidden relative group">
                                    {media.type === "image" && (
                                        <img
                                          src={media.url}
                                          alt={media.alt}
                                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                          loading="lazy"
                                        />
                                      )}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <ExternalLink className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}

                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full mt-4 justify-center gap-2 text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)]"
                        onClick={() => toggleExpand(exp.id)}
                        aria-expanded={expandedItems.includes(exp.id)}
                        aria-controls={`${exp.id}-details`}
                      >
                        {expandedItems.includes(exp.id) ? (
                          <>
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                            Recolher detalhes
                          </>
                        ) : (
                          <>
                            Ver detalhes
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </HoverLift>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}