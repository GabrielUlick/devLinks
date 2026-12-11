"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronRight, ExternalLink, Code, Globe, Server, Smartphone, Brain, Star, Layers, Keyboard, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/content/projects/constants";
import skillsData from "@/content/skills/skills";
import certifications from "@/content/certifications/certifications";
import experiences from "@/content/experience/experiences";
import { personal } from "@/content/personal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { pick, type Dictionary, type Language } from "@/lib/i18n";

interface CommandItem {
  id: string;
  title: string;
  description: string;
  category: "projects" | "skills" | "certifications" | "experience" | "sections" | "links";
  subcategory?: string;
  href?: string;
  external?: boolean;
  keywords: string[];
  icon?: React.ComponentType<{ className?: string }>;
}

const projectCategoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  fullstack: Code,
  frontend: Globe,
  backend: Server,
  mobile: Smartphone,
  ai: Brain,
};

function buildItems(language: Language, t: Dictionary): CommandItem[] {
  const sectionItems: CommandItem[] = t.commandPalette.sections.map((section) => ({
    id: section.id,
    title: section.title,
    description: section.description,
    category: "sections" as const,
    href: `#${section.id}`,
    keywords: section.keywords,
  }));

  const projectItems: CommandItem[] = projects.map((p) => {
    const title = pick(language, p.title, p.titleEn);
    const role = pick(language, p.role, p.roleEn);
    return {
      id: `project-${p.id}`,
      title,
      description: `${role} • ${p.category} • ${p.stack.slice(0, 3).join(", ")}${p.stack.length > 3 ? "..." : ""}`,
      category: "projects" as const,
      subcategory: p.category,
      href: `/projects/${p.id}`,
      keywords: [p.title.toLowerCase(), title.toLowerCase(), p.category, p.role.toLowerCase(), role.toLowerCase(), ...p.stack.map((s) => s.toLowerCase()), ...(p.tags || [])],
      icon: projectCategoryIcons[p.category] || Code,
    };
  });

  const skillItems: CommandItem[] = skillsData.categories.flatMap((cat) =>
    cat.skills.map((skill) => ({
      id: `skill-${skill.name.toLowerCase().replace(/\s+/g, "-")}`,
      title: pick(language, skill.name, skill.nameEn),
      description: `${pick(language, cat.name, cat.nameEn)} • ${t.commandPalette.skillLevel(skill.level, skill.years)}`,
      category: "skills" as const,
      subcategory: cat.id,
      href: `#skills`,
      keywords: [skill.name.toLowerCase(), skill.nameEn.toLowerCase(), cat.name.toLowerCase(), cat.nameEn.toLowerCase(), `level-${skill.level}`, `${skill.years}anos`, `${skill.years}years`],
    }))
  );

  const certItems: CommandItem[] = certifications
    .filter((c) => !c.inProgress)
    .map((c) => ({
      id: `cert-${c.id}`,
      title: pick(language, c.name, c.nameEn),
      description: `${pick(language, c.issuer, c.issuerEn)} • ${c.category} • ${new Date(c.date).getFullYear()}`,
      category: "certifications" as const,
      subcategory: c.category,
      href: c.url || `#certifications`,
      external: Boolean(c.url),
      keywords: [c.name.toLowerCase(), c.nameEn.toLowerCase(), c.issuer.toLowerCase(), c.issuerEn.toLowerCase(), c.category, ...c.skills.map((s) => s.toLowerCase()), ...c.skillsEn.map((s) => s.toLowerCase())],
    }));

  const experienceItems: CommandItem[] = experiences.map((exp) => {
    const role = pick(language, exp.role, exp.roleEn);
    return {
      id: `exp-${exp.id}`,
      title: `${role} @ ${exp.company}`,
      description: `${pick(language, exp.type, exp.typeEn)} • ${pick(language, exp.location, exp.locationEn)} • ${exp.skills.slice(0, 4).join(", ")}${exp.skills.length > 4 ? "..." : ""}`,
      category: "experience" as const,
      href: `#experience`,
      keywords: [exp.role.toLowerCase(), role.toLowerCase(), exp.company.toLowerCase(), exp.type.toLowerCase(), exp.typeEn.toLowerCase(), ...exp.skills.map((s) => s.toLowerCase()), ...exp.skillsEn.map((s) => s.toLowerCase())],
    };
  });

  const linkItems: CommandItem[] = [
    { id: "github", title: "GitHub", description: "github.com/GabrielUlick", category: "links", href: personal.github, external: true, keywords: ["github", "repositorios", "codigo", "open source", "repositories", "code"] },
    { id: "linkedin", title: "LinkedIn", description: "linkedin.com/in/gabriel-ulick-dalla-bernardina", category: "links", href: personal.linkedin, external: true, keywords: ["linkedin", "perfil", "networking", "carreira", "profile", "career"] },
    { id: "email", title: "Email", description: "gabrieludb@hotmail.com", category: "links", href: `mailto:${personal.email}`, external: true, keywords: ["email", "contato", "mensagem", "contact", "message"] },
    { id: "whatsapp", title: "WhatsApp", description: "+55 27 99265-5609", category: "links", href: `https://wa.me/${personal.phone.replace(/\D/g, "")}`, external: true, keywords: ["whatsapp", "zap", "rapido", "chat", "fast"] },
    { id: "cv-pdf", title: "CV PDF (ATS)", description: t.commandPalette.cvDescription, category: "links", href: language === "en" ? "/cv/gabriel-ulick-cv-ats-en.pdf" : "/cv/gabriel-ulick-cv-ats.pdf", external: false, keywords: ["cv", "curriculo", "ats", "pdf", "download", "resume"] },
  ];

  return [
    ...sectionItems,
    ...projectItems,
    ...skillItems,
    ...certItems,
    ...experienceItems,
    ...linkItems,
  ];
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  projects: Code,
  skills: Layers,
  certifications: Star,
  experience: ChevronRight,
  sections: Globe,
  links: ExternalLink,
};

function fuzzyMatch(query: string, item: CommandItem): number {
  const q = query.toLowerCase().trim();
  if (!q) return 0;

  const title = item.title.toLowerCase();
  const desc = item.description.toLowerCase();
  const keywords = item.keywords.map(k => k.toLowerCase());

  // Exact title match
  if (title === q) return 1000;
  // Title starts with query
  if (title.startsWith(q)) return 800;
  // Title includes query
  if (title.includes(q)) return 600;
  // Description includes query
  if (desc.includes(q)) return 400;
  // Keyword exact match
  if (keywords.some(k => k === q)) return 700;
  // Keyword starts with query
  if (keywords.some(k => k.startsWith(q))) return 500;
  // Keyword includes query
  if (keywords.some(k => k.includes(q))) return 300;
  // Fuzzy: all chars in order
  let i = 0;
  for (const char of title) {
    if (char === q[i]) i++;
    if (i === q.length) break;
  }
  if (i === q.length) return 200;

  return 0;
}

export function CommandPalette() {
  const { language, t } = useLanguage();
  const categoryLabels = t.commandPalette.categoryLabels;
  const allItems = useMemo(() => buildItems(language, t), [language, t]);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    return allItems
      .map((item) => ({ item, score: fuzzyMatch(query, item) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map(({ item }) => item);
  }, [query, allItems]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      setQuery("");
      setSelectedIndex(0);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
      return;
    }
    if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      const item = filteredItems[selectedIndex];
      if (item.href) {
        if (item.external) {
          window.open(item.href, "_blank", "noopener,noreferrer");
        } else if (item.href.startsWith("#")) {
          const element = document.querySelector(item.href);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
          setIsOpen(false);
          setQuery("");
          setSelectedIndex(0);
        } else {
          window.location.href = item.href;
        }
      }
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      return;
    }
  }, [filteredItems, selectedIndex]);

  const openPalette = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  // Global keyboard shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const modifier = isMac ? e.metaKey : e.ctrlKey;
      
      if (modifier && e.key.toLowerCase() === "k") {
        // Don't open if user is typing in an input/textarea
        const active = document.activeElement as HTMLElement | null;
        if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.isContentEditable)) {
          return;
        }
        e.preventDefault();
        openPalette();
      }
      if (e.key === "Escape" && isOpen) {
        closePalette();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, openPalette, closePalette]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    if (isOpen && listRef.current) {
      const selectedElement = listRef.current.querySelector('[data-selected="true"]');
      selectedElement?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex, isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[var(--z-tooltip)] flex items-start justify-center pt-20 px-4"
        onClick={closePalette}
        role="dialog"
        aria-modal="true"
        aria-label={t.commandPalette.paletteAria}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Palette */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-full max-w-2xl bg-[var(--bg-card)] border border-[var(--border-default)] rounded-2xl shadow-[var(--shadow-lg)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Input */}
          <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 backdrop-blur-sm">
            <div className="flex items-center gap-3 relative">
              <Search className="h-5 w-5 text-[var(--fg-muted)] flex-shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.commandPalette.placeholder}
                className="flex-1 bg-transparent border-none outline-none text-[var(--fg-primary)] placeholder-[var(--fg-muted)] text-base font-mono"
                aria-label={t.commandPalette.searchAria}
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs text-[var(--fg-muted)] bg-[var(--bg-tertiary)] rounded font-mono">
                <Keyboard className="h-3 w-3" aria-hidden="true" />
                <span>⌘K</span>
              </kbd>
              <button
                onClick={closePalette}
                className="p-1 text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors"
                aria-label={t.commandPalette.closePalette}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Results */}
          <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2">
            {filteredItems.length === 0 && query && (
              <div className="px-4 py-8 text-center text-[var(--fg-muted)]">
                <Search className="h-8 w-8 mx-auto mb-2 opacity-50" aria-hidden="true" />
                <p>{t.commandPalette.noResultsFor} &ldquo;<span className="font-mono text-[var(--fg-primary)]">{query}</span>&rdquo;</p>
                <p className="text-xs mt-1">{t.commandPalette.tryTerms} &ldquo;spring boot&rdquo;, &ldquo;react&rdquo;, &ldquo;rag&rdquo;, &ldquo;docker&rdquo;</p>
              </div>
            )}

            {filteredItems.length === 0 && !query && (
              <div className="px-4 py-6 space-y-4">
                <p className="text-center text-[var(--fg-muted)] text-sm">
                  {t.commandPalette.browseHint}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.entries(categoryLabels).map(([key, label]) => {
                    const Icon = categoryIcons[key];
                    const count = allItems.filter(i => i.category === key).length;
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setQuery(key);
                          setSelectedIndex(0);
                        }}
                        className="p-3 text-left bg-[var(--bg-tertiary)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] rounded-xl transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span className="font-medium text-[var(--fg-primary)]">{label}</span>
                        </div>
                        <span className="text-xs text-[var(--fg-muted)]">{t.commandPalette.itemsCount(count)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {filteredItems.length > 0 && (
              <div className="space-y-1" role="listbox" aria-label={t.commandPalette.resultsAria}>
                {filteredItems.map((item, index) => {
                  const Icon = item.icon || categoryIcons[item.category];
                  const isSelected = index === selectedIndex;
                  
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02, duration: 0.15 }}
                      onClick={() => {
                        if (item.href) {
                          if (item.external) {
                            window.open(item.href, "_blank", "noopener,noreferrer");
                          } else if (item.href.startsWith("#")) {
                            const element = document.querySelector(item.href);
                            if (element) element.scrollIntoView({ behavior: "smooth" });
                          } else {
                            window.location.href = item.href;
                          }
                        }
                        closePalette();
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={cn(
                        "w-full px-3 py-3 rounded-xl text-left transition-all duration-150 flex items-center gap-3 group",
                        isSelected
                          ? "bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/30"
                          : "bg-transparent hover:bg-[var(--bg-tertiary)] border border-transparent"
                      )}
                      role="option"
                      aria-selected={isSelected}
                      data-selected={isSelected}
                    >
                      <div className={cn(
                        "p-2 rounded-lg flex-shrink-0",
                        isSelected
                          ? "bg-[var(--accent-primary)] text-[var(--fg-inverse)]"
                          : "bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] group-hover:text-[var(--accent-primary)]"
                      )}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "font-medium truncate",
                            isSelected ? "text-[var(--fg-primary)]" : "text-[var(--fg-primary)]"
                          )}>
                            {item.title}
                          </span>
                          <span className={cn(
                            "px-2 py-0.5 text-[10px] font-medium rounded-full uppercase tracking-wider",
                            item.category === "projects" && "bg-purple-500/20 text-purple-400",
                            item.category === "skills" && "bg-blue-500/20 text-blue-400",
                            item.category === "certifications" && "bg-amber-500/20 text-amber-400",
                            item.category === "experience" && "bg-green-500/20 text-green-400",
                            item.category === "sections" && "bg-gray-500/20 text-gray-400",
                            item.category === "links" && "bg-pink-500/20 text-pink-400",
                          )}>
                            {categoryLabels[item.category]}
                          </span>
                        </div>
                        <p className={cn(
                          "text-xs truncate mt-0.5",
                          isSelected ? "text-[var(--fg-secondary)]" : "text-[var(--fg-muted)]"
                        )}>
                          {item.description}
                        </p>
                        {item.subcategory && (
                          <span className="text-[10px] text-[var(--accent-primary)] font-mono mt-1 inline-block">
                            {item.subcategory}
                          </span>
                        )}
                      </div>
                      {item.external && (
                        <ExternalLink className={cn(
                          "h-4 w-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity",
                          isSelected ? "text-[var(--accent-primary)]" : "text-[var(--fg-muted)]"
                        )} aria-hidden="true" />
                      )}
                      {item.href?.startsWith("#") && !item.external && (
                        <ChevronRight className={cn(
                          "h-4 w-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity",
                          isSelected ? "text-[var(--accent-primary)]" : "text-[var(--fg-muted)]"
                        )} aria-hidden="true" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Hint */}
          <div className="px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-4 text-xs text-[var(--fg-muted)] font-mono">
              <kbd className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded">↑</kbd>
              <kbd className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded">↓</kbd>
              <span>{t.commandPalette.hintNavigate}</span>
              <kbd className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded">⏎</kbd>
              <span>{t.commandPalette.hintSelect}</span>
              <kbd className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded">⎋</kbd>
              <span>{t.commandPalette.hintClose}</span>
              <kbd className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded">⌘K</kbd>
              <span>{t.commandPalette.hintToggle}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}