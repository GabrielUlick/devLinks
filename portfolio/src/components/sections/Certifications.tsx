"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar, BookOpen, Sparkles, CheckCircle } from "lucide-react";
import { useState } from "react";
import { ScrollReveal, StaggerContainer, StaggerItem, HoverLift } from "@/components/animations/ScrollReveal";
import { cn, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import certifications from "@/content/certifications/certifications";
import { trackExternalLinkClick } from "@/components/providers/AnalyticsProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { intlLocale, pick } from "@/lib/i18n";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  testing: CheckCircle,
  messaging: Sparkles,
  devops: BookOpen,
  backend: Award,
  mobile: Award,
  ai: Sparkles,
};

const categoryColors: Record<string, string> = {
  testing: "from-teal-500 to-cyan-500",
  messaging: "from-indigo-500 to-blue-500",
  devops: "from-gray-500 to-slate-500",
  backend: "from-green-500 to-emerald-500",
  mobile: "from-purple-500 to-pink-500",
  ai: "from-pink-500 to-rose-500",
};

function hasRealCredentialUrl(url: string) {
  return Boolean(url) && !/UC-x{9}/i.test(url);
}

export function Certifications() {
  const { language, t } = useLanguage();
  const locale = intlLocale(language);
  const categoryLabels = t.certifications.categoryLabels;
  const [filter, setFilter] = useState<"all" | "featured" | "in-progress" | string>("all");

  const filteredCerts = certifications.filter((cert) => {
    if (filter === "all") return true;
    if (filter === "featured") return cert.featured;
    if (filter === "in-progress") return cert.inProgress;
    return cert.category === filter;
  });

  const categories = ["all", "featured", "in-progress", ...new Set(certifications.map(c => c.category))];

  return (
    <section id="certifications" className="section bg-[var(--bg-secondary)]" aria-labelledby="certifications-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Award className="h-4 w-4" aria-hidden="true" />
            {t.certifications.badge}
          </span>
          <h2 id="certifications-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            <span className="text-[var(--accent-primary)]">{t.certifications.headingCount(certifications.filter(c => !c.inProgress).length)}</span> {t.certifications.headingRest}
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            {t.certifications.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label={t.certifications.filterAria}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]",
                  filter === cat
                    ? "bg-[var(--accent-primary)] text-[var(--fg-inverse)] shadow-[var(--shadow-glow)]"
                    : "bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                )}
                aria-pressed={filter === cat}
              >
                {cat === "all" && t.certifications.filterAll}
                {cat === "featured" && t.certifications.filterFeatured}
                {cat === "in-progress" && t.certifications.filterInProgress}
                {categoryLabels[cat] && categoryLabels[cat]}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.08} className="certification-grid">
          {filteredCerts.map((cert, index) => (
            <StaggerItem key={cert.id}>
              <ScrollReveal delay={index * 0.05}>
                <HoverLift lift={4} className="group">
                    <article className="card certification-card h-full relative overflow-hidden group">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="flex items-start gap-4">
                        <div className={cn("p-3 rounded-xl bg-gradient-to-br", categoryColors[cert.category], "text-white flex-shrink-0")}>
                          {(() => {
                            const Icon = categoryIcons[cert.category];
                            return <Icon className="h-6 w-6" aria-hidden="true" />;
                          })()}
                        </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="certification-card-heading flex items-start justify-between gap-3 mb-3">
                          <h3 className="font-semibold text-[var(--fg-primary)] leading-snug">{pick(language, cert.name, cert.nameEn)}</h3>
                          <div className="certification-statuses flex items-center gap-2 flex-shrink-0">
                            {cert.featured && (
                              <span className="badge certification-badge badge-primary text-xs" title={t.certifications.featuredTitle}>
                                <Award className="h-3 w-3 mr-1" aria-hidden="true" />
                                {t.certifications.featuredBadge}
                              </span>
                            )}
                            {cert.inProgress && (
                              <span className="badge certification-badge text-xs bg-[var(--accent-warm)]/10 text-[var(--accent-warm)] border-[var(--accent-warm)]/20">
                                <Sparkles className="h-3 w-3 mr-1" aria-hidden="true" />
                                {t.certifications.inProgressBadge}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-[var(--fg-secondary)] text-sm mb-3">{pick(language, cert.issuer, cert.issuerEn)}</p>

                        <div className="certification-meta flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--fg-muted)] mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {formatDate(cert.date, { month: "short", year: "numeric" }, locale)}
                          </span>
                          <span className="flex items-center gap-1 text-[var(--accent-primary)] font-medium">{categoryLabels[cert.category] ?? cert.category}</span>
                        </div>

                        <div className="certification-skills flex flex-wrap gap-2 mb-5">
                          {(language === "en" ? cert.skillsEn : cert.skills).slice(0, 5).map((skill) => (
                            <Badge key={skill} variant="outline" className="certification-badge text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {cert.skills.length > 5 && (
                            <Badge variant="secondary" className="certification-badge text-xs">+{cert.skills.length - 5}</Badge>
                          )}
                        </div>

                        {hasRealCredentialUrl(cert.url) && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded"
                            onClick={() => trackExternalLinkClick(cert.url, `Certificação: ${cert.name}`)}
                          >
                            {t.certifications.viewCredential}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </HoverLift>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filteredCerts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[var(--fg-secondary)]">{t.certifications.empty}</p>
          </div>
        )}

        <ScrollReveal className="mt-16">
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
              {t.certifications.ongoingTitle}
            </h3>
            <p className="text-[var(--fg-secondary)] mb-6">
              {t.certifications.ongoingSubtitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {certifications.filter(c => c.inProgress).map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="p-4 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-subtle)] group"
                >
                   <div className="flex items-center gap-3 mb-2">
                     <div className={cn("p-2 rounded-lg bg-gradient-to-br", categoryColors[cert.category], "text-white")}>
                       {(() => {
                         const Icon = categoryIcons[cert.category];
                         return <Icon className="h-5 w-5" aria-hidden="true" />;
                       })()}
                     </div>
                    <h4 className="font-medium text-[var(--fg-primary)] text-sm">{pick(language, cert.name, cert.nameEn)}</h4>
                  </div>
                  <p className="text-xs text-[var(--fg-muted)]">{pick(language, cert.issuer, cert.issuerEn)}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {(language === "en" ? cert.skillsEn : cert.skills).slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-[10px]">{skill}</Badge>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}