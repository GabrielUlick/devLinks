"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { GitBranch, ExternalLink, Code, ChevronRight, Star } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem, HoverLift } from "@/components/animations/ScrollReveal";
import { LongDescription } from "@/components/sections/LongDescription";
import { cn, formatDateRange } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { projects, categories, categoryColors, localProjectAssets } from "@/content/projects/constants";
import { trackExternalLinkClick, trackProjectView } from "@/components/providers/AnalyticsProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { intlLocale, pick } from "@/lib/i18n";

const handleProjectClick = (project: typeof projects[0]) => {
  trackProjectView(project.id, project.title);
  if (project.links.demo) {
    trackExternalLinkClick(project.links.demo, `Demo: ${project.title}`);
  }
  if (project.links.github) {
    trackExternalLinkClick(project.links.github, `GitHub: ${project.title}`);
  }
};

export function Projects() {
  const { language, t } = useLanguage();
  const locale = intlLocale(language);
  const categoryName = (id: string) => {
    const category = categories.find((c) => c.id === id);
    return category ? pick(language, category.name, category.nameEn) : id;
  };
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("featured");
  const [userChangedCategory, setUserChangedCategory] = useState(false);
  
  // Initialize expandedProject from URL param to avoid effect setState
  const initialProject = searchParams.get("project");
  const [expandedProject, setExpandedProject] = useState<string | null>(
    initialProject && projects.some(p => p.id === initialProject) ? initialProject : null
  );

  // Derive effective category: if project expanded from URL, use its category; otherwise use activeCategory
  const effectiveCategory = expandedProject && !userChangedCategory
    ? (() => {
        const project = projects.find(p => p.id === expandedProject);
        if (!project) return "featured";
        return project.category !== "featured" ? project.category : "featured";
      })()
    : activeCategory;

  const filteredProjects = useMemo(() => {
    if (effectiveCategory === "all") return projects;
    if (effectiveCategory === "featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.category === effectiveCategory);
  }, [effectiveCategory]);

  // Update URL when modal opens/closes
  const handleOpenProject = (projectId: string) => {
    setExpandedProject(projectId);
    setUserChangedCategory(false);
    const params = new URLSearchParams(searchParams.toString());
    params.set("project", projectId);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const handleCloseProject = () => {
    setExpandedProject(null);
    const params = new URLSearchParams(searchParams.toString());
    params.delete("project");
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setUserChangedCategory(true);
  };

  return (
    <section id="projects" className="section bg-[var(--bg-secondary)] overflow-x-clip" aria-labelledby="projects-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Code className="h-4 w-4" aria-hidden="true" />
            {t.projects.badge}
          </span>
          <h2 id="projects-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            <span className="text-[var(--accent-primary)]">{t.projects.headingCount(projects.length)}</span> {t.projects.headingRest}
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            {t.projects.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <Tabs value={effectiveCategory} onValueChange={handleCategoryChange} className="w-full">
            {/* Mobile Select */}
            <div className="mb-4 lg:hidden">
              <label htmlFor="project-category-select" className="visually-hidden">
                {t.projects.filterLabel}
              </label>
              <select
                id="project-category-select"
                value={effectiveCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] bg-no-repeat bg-right px-4 py-3 pr-10 text-base font-medium text-[var(--fg-primary)]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 1rem center',
                }}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {pick(language, cat.name, cat.nameEn)}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop Tabs */}
            <TabsList className="hidden lg:grid lg:grid-cols-8 gap-2 bg-[var(--bg-tertiary)] p-1 rounded-xl border border-[var(--border-subtle)]">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-all duration-200",
                    "data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-[var(--fg-inverse)] data-[state=active]:shadow-md",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                  )}
                >
                  <cat.icon className="h-4 w-4 mr-1.5" aria-hidden="true" />
                  {pick(language, cat.name, cat.nameEn)}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value={effectiveCategory} className="mt-8">
              <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <StaggerContainer staggerDelay={0.08} className="project-grid">
                {filteredProjects.map((project) => (
                  <StaggerItem key={project.id}>
                    <HoverLift lift={6} glow={project.featured} className="group">
                      <article className={cn("card h-full overflow-hidden relative", project.featured && "project-card-featured")}>
                        <div className="relative aspect-video overflow-hidden bg-[var(--bg-tertiary)]">
                          <ProjectCover project={project} />
                          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          <div className="absolute top-3 left-3 right-3 flex justify-end">
                            <div className="flex gap-1 justify-end">
                              {project.links.github && (
                                <a
                                  href={project.links.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="grid min-h-11 min-w-11 place-items-center rounded-full bg-[var(--bg-primary)]/80 backdrop-blur-sm text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-all"
                                  aria-label={`GitHub: ${pick(language, project.title, project.titleEn)}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleProjectClick(project);
                                  }}
                                >
                                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                                </a>
                              )}
                              {project.links.demo && (
                                <a
                                  href={project.links.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="grid min-h-11 min-w-11 place-items-center rounded-full bg-[var(--bg-primary)]/80 backdrop-blur-sm text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-all"
                                  aria-label={`Demo: ${pick(language, project.title, project.titleEn)}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleProjectClick(project);
                                  }}
                                >
                                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge className={cn("text-xs", categoryColors[project.category] || "")}>
                              {project.featured && <Star className="h-3 w-3 mr-1" aria-hidden="true" />}
                              {categoryName(project.category)}
                            </Badge>
                            {project.status === "in-progress" && (
                              <Badge variant="secondary" className="text-xs bg-[var(--accent-warm)]/10 text-[var(--accent-warm)] border-[var(--accent-warm)]/20">
                                {t.projects.inProgress}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div>
                              <h3 className="font-display text-xl font-bold text-[var(--fg-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                                {pick(language, project.title, project.titleEn)}
                              </h3>
                              <p className="text-sm text-[var(--fg-muted)]">{pick(language, project.role, project.roleEn)} · {formatDateRange(project.startDate, project.endDate, locale)}</p>
                            </div>
                          </div>

                          <p className="text-[var(--fg-secondary)] text-sm mb-4 line-clamp-3">{pick(language, project.description, project.descriptionEn)}</p>

                          <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label={t.projects.technologiesAria}>
                            {project.stack.slice(0, 6).map((tech) => (
                              <Badge key={tech} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                            {project.stack.length > 6 && (
                              <Badge variant="outline" className="text-xs">
                                +{project.stack.length - 6}
                              </Badge>
                            )}
                          </div>

                          {project.metrics.length > 0 && (
                            <div className="border-t border-[var(--border-subtle)] pt-4 mb-4">
                              <div className="grid grid-cols-2 gap-3">
                                {project.metrics.slice(0, 2).map((metric, i) => (
                                  <div key={i} className="p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)]">
                                    <div className="font-display text-lg font-bold text-[var(--accent-primary)]">{pick(language, metric.value, metric.valueEn)}</div>
                                    <div className="text-xs text-[var(--fg-secondary)]">{pick(language, metric.label, metric.labelEn)}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-center gap-2 group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (expandedProject === project.id) {
                                handleCloseProject();
                              } else {
                                handleOpenProject(project.id);
                              }
                            }}
                          >
                            {expandedProject === project.id ? (
                              <>
                                <ChevronRight className="h-4 w-4 rotate-90" aria-hidden="true" />
                                {t.projects.collapse}
                              </>
                            ) : (
                              <>
                                {t.projects.viewDetails}
                                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                              </>
                            )}
                          </Button>
                        </div>
                      </article>
                    </HoverLift>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {filteredProjects.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-[var(--fg-secondary)]">{t.projects.empty}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      </Tabs>
    </ScrollReveal>

    {expandedProject && (
          <ProjectDetailModal
            project={projects.find((p) => p.id === expandedProject)!}
            onClose={handleCloseProject}
          />
        )}
      </div>
    </section>
  );
}

function ProjectCover({ project }: { project: typeof projects[0] }) {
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
        <strong>{title}</strong>
        <span className="project-cover-signature">{t.projects.coverSignature}</span>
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
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
    />
  );
}

function ProjectDetailModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  const { language, t } = useLanguage();
  const locale = intlLocale(language);
  const categoryName = (id: string) => {
    const category = categories.find((c) => c.id === id);
    return category ? pick(language, category.name, category.nameEn) : id;
  };
  const title = pick(language, project.title, project.titleEn);
  const projectGallery = localProjectAssets[project.id]?.gallery ?? [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-[var(--bg-card)] border border-[var(--border-default)] rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-[var(--bg-tertiary)]">
          <ProjectCover project={project} />
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 grid min-h-11 min-w-11 place-items-center rounded-full bg-[var(--bg-primary)]/80 backdrop-blur-sm text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-primary)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          aria-label={t.projects.closeDetails}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className={cn(categoryColors[project.category] || "")}>
                  {project.featured && <Star className="h-3 w-3 mr-1" aria-hidden="true" />}
                  {categoryName(project.category)}
                </Badge>
                {project.status === "in-progress" && (
                  <Badge variant="secondary" className="bg-[var(--accent-warm)]/10 text-[var(--accent-warm)] border-[var(--accent-warm)]/20">
                    {t.projects.inProgress}
                </Badge>
                )}
              </div>
              <h2 id="project-detail-title" className="font-display text-2xl md:text-3xl font-bold text-[var(--fg-primary)]">
                {title}
              </h2>
              <p className="text-[var(--fg-secondary)]">{pick(language, project.role, project.roleEn)} · {formatDateRange(project.startDate, project.endDate, locale)}</p>
            </div>
          </div>

          <LongDescription
            text={pick(language, project.longDescription, project.longDescriptionEn)}
            className="prose prose-invert mb-6 max-w-none text-[var(--fg-secondary)]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {project.metrics.map((metric, i) => (
              <div key={i} className="p-4 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-subtle)] text-center">
                <div className="font-display text-2xl font-bold text-[var(--accent-primary)] mb-1">{pick(language, metric.value, metric.valueEn)}</div>
                <div className="text-sm text-[var(--fg-secondary)]">{pick(language, metric.label, metric.labelEn)}</div>
                <div className="text-xs text-[var(--fg-muted)] mt-1">{pick(language, metric.context, metric.contextEn)}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label={t.projects.techStackAria}>
            {project.stack.map((tech) => (
              <Badge key={tech} variant="outline">{tech}</Badge>
            ))}
          </div>

          {projectGallery.length > 0 && (
            <div className="mb-6">
              <h3 className="font-medium text-[var(--fg-primary)] mb-3">{t.projects.screenshots}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {projectGallery.map((img, i) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden border border-[var(--border-subtle)] group relative">
                    <Image
                      src={img}
                      alt={t.projects.screenshotAlt(title, i + 1)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--border-subtle)]">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] border border-[var(--border-subtle)] transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  handleProjectClick(project);
                }}
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>{t.projects.viewCode}</span>
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  handleProjectClick(project);
                }}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{t.projects.viewDemo}</span>
              </a>
            )}
            {project.links.caseStudy && (
              <a
                href={project.links.caseStudy}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-default)] text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all"
              >
                <Code className="h-4 w-4" aria-hidden="true" />
                <span>{t.projects.fullCaseStudy}</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}