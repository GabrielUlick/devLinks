"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Code, ChevronLeft, ArrowUpRight } from "lucide-react";
import { cn, formatDateRange } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { categoryColors, categories, localProjectAssets, projects } from "@/content/projects/constants";
import { trackExternalLinkClick, trackProjectView } from "@/components/providers/AnalyticsProvider";
import { LongDescription } from "@/components/sections/LongDescription";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { intlLocale, pick } from "@/lib/i18n";

interface ProjectDetailPageProps {
  project: typeof projects[0];
}

const handleProjectClick = (project: typeof projects[0]) => {
  trackProjectView(project.id, project.title);
  if (project.links.demo) {
    trackExternalLinkClick(project.links.demo, `Demo: ${project.title}`);
  }
  if (project.links.github) {
    trackExternalLinkClick(project.links.github, `GitHub: ${project.title}`);
  }
};

function ProjectCover({ project, hideTitle = false }: { project: typeof projects[0]; hideTitle?: boolean }) {
  const { language, t } = useLanguage();
  const image = localProjectAssets[project.id]?.hero;
  const title = pick(language, project.title, project.titleEn);

  if (!image) {
    return (
      <div
        className="project-cover-placeholder"
        role="img"
        aria-label={t.projects.coverAria(title)}
      >
        <span className="project-cover-kicker">{t.projects.coverKicker} / {project.category}</span>
        {!hideTitle && <strong>{title}</strong>}
        {!hideTitle && <span className="project-cover-signature">{t.projects.coverSignature}</span>}
      </div>
    );
  }

  return (
    <Image
      src={image}
      alt={title}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      unoptimized={image.endsWith(".gif")}
      className="h-full w-full object-cover"
      priority
    />
  );
}

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const { language, t } = useLanguage();
  const locale = intlLocale(language);
  const title = pick(language, project.title, project.titleEn);
  const categoryName = (id: string) => {
    const category = categories.find((c) => c.id === id);
    return category ? pick(language, category.name, category.nameEn) : id;
  };
  const projectGallery = localProjectAssets[project.id]?.gallery ?? [];

  return (
    <article className="min-h-screen">
      <header className="relative aspect-[4/5] min-h-[340px] sm:aspect-[21/9] sm:min-h-0 overflow-hidden bg-[var(--bg-tertiary)]">
        <ProjectCover project={project} hideTitle />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/90 via-transparent to-transparent" />
        
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex items-center gap-2">
            <Badge className={cn("text-xs", categoryColors[project.category] || "")}>
              {project.featured && (
                <svg className="h-3 w-3 mr-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
              {categoryName(project.category)}
            </Badge>
            {project.status === "in-progress" && (
              <Badge variant="secondary" className="text-xs bg-[var(--accent-warm)]/10 text-[var(--accent-warm)] border-[var(--accent-warm)]/20">
                {t.projects.inProgress}
              </Badge>
            )}
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-end">
          <div>
            <p className="text-sm text-[var(--fg-muted)]">{pick(language, project.role, project.roleEn)} · {formatDateRange(project.startDate, project.endDate, locale)}</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mt-1 max-w-3xl">
              {title}
            </h1>
          </div>
          <div className="flex gap-2">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[var(--bg-primary)]/80 backdrop-blur-sm text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-all"
                aria-label={`GitHub: ${title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleProjectClick(project);
                }}
              >
                <GitBranch className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[var(--accent-primary)] text-[var(--fg-inverse)] hover:bg-[var(--accent-primary)]/90 transition-all shadow-[var(--shadow-glow)]"
                aria-label={`Demo: ${title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleProjectClick(project);
                }}
              >
                <ExternalLink className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="container py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 flex items-center gap-4">
            <Link
              href="/#projects"
              className="p-2 rounded-full bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-all"
              aria-label={t.projectDetail.backToProjects}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Link>
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 8).map((tech) => (
                <Badge key={tech} variant="outline" className="text-sm">
                  {tech}
                </Badge>
              ))}
              {project.stack.length > 8 && (
                <Badge variant="outline" className="text-sm">
                  +{project.stack.length - 8}
                </Badge>
              )}
            </div>
          </div>

          <LongDescription
            text={pick(language, project.longDescription, project.longDescriptionEn)}
            className="prose prose-invert mb-12 max-w-none text-[var(--fg-secondary)]"
          />

          {project.metrics.length > 0 && (
            <section className="mb-12" aria-labelledby="metrics-heading">
              <h2 id="metrics-heading" className="font-display text-2xl font-bold text-[var(--fg-primary)] mb-6">{t.projectDetail.impactMetrics}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.metrics.map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="p-6 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-subtle)]"
                  >
                    <div className="font-display text-3xl font-bold text-[var(--accent-primary)] mb-2">{pick(language, metric.value, metric.valueEn)}</div>
                    <div className="text-sm text-[var(--fg-secondary)] font-medium mb-1">{pick(language, metric.label, metric.labelEn)}</div>
                    <div className="text-xs text-[var(--fg-muted)]">{pick(language, metric.context, metric.contextEn)}</div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {projectGallery.length > 0 && (
            <section className="mb-12" aria-labelledby="gallery-heading">
              <h2 id="gallery-heading" className="font-display text-2xl font-bold text-[var(--fg-primary)] mb-6">{t.projectDetail.screenshots}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {projectGallery.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="aspect-video rounded-xl overflow-hidden border border-[var(--border-subtle)] group relative"
                  >
                    <Image
                      src={img}
                      alt={t.projects.screenshotAlt(title, i + 1)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          <section className="mb-12" aria-labelledby="links-heading">
            <h2 id="links-heading" className="font-display text-2xl font-bold text-[var(--fg-primary)] mb-6">{t.projectDetail.projectLinks}</h2>
            <div className="flex flex-wrap gap-4">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 rounded-lg bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] border border-[var(--border-subtle)] transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProjectClick(project);
                  }}
                >
                  <GitBranch className="h-5 w-5" aria-hidden="true" />
                  <span className="font-medium">{t.projects.viewCode}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 rounded-lg bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 transition-all shadow-[var(--shadow-glow)]"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProjectClick(project);
                  }}
                >
                  <ExternalLink className="h-5 w-5" aria-hidden="true" />
                  <span className="font-medium">{t.projects.viewDemo}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.caseStudy && (
                <a
                  href={project.links.caseStudy}
                  className="flex items-center gap-3 px-6 py-3 rounded-lg border border-[var(--border-default)] text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all"
                >
                  <Code className="h-5 w-5" aria-hidden="true" />
                  <span className="font-medium">{t.projects.fullCaseStudy}</span>
                </a>
              )}
            </div>
          </section>

          <footer className="pt-8 border-t border-[var(--border-subtle)]">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] font-medium transition-colors"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              {t.projectDetail.backToAllProjects}
            </Link>
          </footer>
        </div>
      </div>
    </article>
  );
}