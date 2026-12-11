"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Code, Database, Globe, Layers, Server, Smartphone, Zap, CheckCircle, ChevronUp, Search, Filter, X } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import skillsData from "@/content/skills/skills";
import projects from "@/content/projects/projects";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Globe,
  backend: Server,
  mobile: Smartphone,
  databases: Database,
  messaging: Zap,
  devops: Layers,
  testing: CheckCircle,
  ai: Brain,
  soft: Brain,
};

const categoryColors: Record<string, string> = {
  frontend: "from-blue-500 to-cyan-500",
  backend: "from-green-500 to-emerald-500",
  mobile: "from-purple-500 to-pink-500",
  databases: "from-orange-500 to-red-500",
  messaging: "from-indigo-500 to-blue-500",
  devops: "from-gray-500 to-slate-500",
  testing: "from-teal-500 to-cyan-500",
  ai: "from-pink-500 to-rose-500",
  soft: "from-amber-500 to-yellow-500",
};

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  mobile: "Mobile",
  databases: "Bancos de Dados",
  messaging: "Mensageria",
  devops: "DevOps & Cloud",
  testing: "Testes",
  ai: "IA Aplicada",
  soft: "Habilidades Complementares",
};

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function Skills() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>(skillsData.categories.map(c => c.id));
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const isSearching = normalize(searchQuery).trim().length > 0;

  const filteredCategories = skillsData.categories.map((cat) => {
    if (!isSearching) return cat;
    const query = normalize(searchQuery).trim();
    const categoryMatches =
      normalize(cat.id).includes(query) || normalize(categoryLabels[cat.id] ?? "").includes(query);
    return {
      ...cat,
      skills: categoryMatches
        ? cat.skills
        : cat.skills.filter((skill) => normalize(skill.name).includes(query)),
    };
  }).filter((cat) => cat.skills.length > 0);

  // While searching, matching categories are always expanded so results are visible.
  const effectiveExpanded = isSearching
    ? filteredCategories.map((c) => c.id)
    : expandedCategories;

  const getRelatedProjects = (skillName: string) => {
    return projects.filter((p) => 
      p.stack.some((tech) => tech.toLowerCase().includes(skillName.toLowerCase())) ||
      p.title.toLowerCase().includes(skillName.toLowerCase())
    );
  };

  const handleSkillClick = (skillName: string) => {
    setSelectedSkill(selectedSkill === skillName ? null : skillName);
  };

  const totalSkills = skillsData.categories.reduce((acc, cat) => acc + cat.skills.length, 0);
  const filteredCount = filteredCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  const allExpanded = expandedCategories.length === skillsData.categories.length;
  const avgProficiency = skillsData.categories.reduce((acc, cat) => 
    acc + cat.skills.reduce((s, skill) => s + skill.level, 0), 0
  ) / totalSkills;

  return (
    <section id="skills" className="section overflow-x-clip" aria-labelledby="skills-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Code className="h-4 w-4" aria-hidden="true" />
            Habilidades Técnicas
          </span>
          <h2 id="skills-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            <span className="text-[var(--accent-primary)]">Tecnologias</span> com que trabalho e estudo
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            Proficiência em escala 1–5, com anos de experiência e projetos relacionados. Os itens de IA estão em especialização em andamento.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--fg-muted)]" aria-hidden="true" />
              <input
                id="skills-search"
                type="search"
                placeholder="Filtrar habilidades..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn("input input-with-icon w-full [&::-webkit-search-cancel-button]:hidden", searchQuery && "input-with-clear")}
                aria-label="Filtrar habilidades por nome"
                aria-controls="skills-results"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Limpar filtro"
                  className="absolute right-2 top-1/2 grid min-h-9 min-w-9 -translate-y-1/2 place-items-center rounded-full text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--fg-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 whitespace-nowrap"
              onClick={() => {
                if (isSearching) {
                  setSearchQuery("");
                  return;
                }
                setExpandedCategories(allExpanded ? [] : skillsData.categories.map(c => c.id));
              }}
            >
              <Filter className="h-4 w-4" aria-hidden="true" />
              {isSearching ? "Limpar filtro" : allExpanded ? "Recolher todos" : "Expandir todos"}
            </Button>
          </div>
          <p className="mt-3 text-center text-sm text-[var(--fg-muted)]" aria-live="polite">
            {isSearching
              ? filteredCount > 0
                ? `${filteredCount} ${filteredCount === 1 ? "habilidade encontrada" : "habilidades encontradas"}`
                : ""
              : ""}
          </p>
        </ScrollReveal>

        <ScrollReveal className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-6 text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-1">
                {totalSkills}
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Tecnologias</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Trabalho e estudo</div>
            </div>
            <div className="card p-6 text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-1">
                {avgProficiency.toFixed(1)}
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Proficiência Média</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Escala 1–5</div>
            </div>
            <div className="card p-6 text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-1">
                {skillsData.categories.length}
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Categorias</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Áreas de especialização</div>
            </div>
            <div className="card p-6 text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-1">
                {projects.length}
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Projetos Relacionados</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Cross-referenciados</div>
            </div>
          </div>
        </ScrollReveal>

        <div id="skills-results">
        <Accordion
          type="multiple"
          value={effectiveExpanded}
          onValueChange={(value) => {
            if (!isSearching) setExpandedCategories(value);
          }}
          className="w-full"
        >
        <StaggerContainer staggerDelay={0.08} className="skills-stack">
          {filteredCategories.map((category, catIndex) => (
            <StaggerItem key={category.id} className="min-w-0">
              <ScrollReveal delay={catIndex * 0.05}>
                  <AccordionItem value={category.id} className="border-b-0">
                      <AccordionTrigger className={cn(
                        "flex items-center gap-4 p-4 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl hover:border-[var(--accent-primary)]/50 transition-all hover:no-underline",
                        effectiveExpanded.includes(category.id) && "border-[var(--accent-primary)]"
                      )}>
                        <div className={cn("p-3 rounded-xl bg-gradient-to-br", categoryColors[category.id], "text-white flex-shrink-0")}>
                          {(() => {
                            const Icon = categoryIcons[category.id];
                            return <Icon className="h-6 w-6" aria-hidden="true" />;
                          })()}
                        </div>
                      <div className="flex-1 min-w-0 text-left">
                        <h3 className="font-semibold text-[var(--fg-primary)] truncate">{categoryLabels[category.id]}</h3>
                        <p className="text-sm text-[var(--fg-muted)]">{category.skills.length} tecnologias</p>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4">
                      <div className="ml-3 space-y-3 border-l-2 border-[var(--border-subtle)] pl-3 sm:ml-9 sm:pl-10">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: skillIndex * 0.03, duration: 0.3 }}
                            className={cn(
                              "group relative p-4 rounded-lg transition-all min-w-0 overflow-hidden",
                              selectedSkill === skill.name 
                                ? "bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/30" 
                                : "bg-[var(--bg-tertiary)]/50 hover:bg-[var(--bg-tertiary)] border border-transparent"
                            )}
                            onClick={() => handleSkillClick(skill.name)}
                            role="button"
                            tabIndex={0}
                            aria-expanded={selectedSkill === skill.name}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleSkillClick(skill.name);
                              }
                            }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                              <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer overflow-hidden">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className={cn(
                                    "w-2 h-2 rounded-full shrink-0",
                                    skill.level >= 4 ? "bg-[var(--accent-primary)]" : "bg-[var(--fg-muted)]"
                                  )} aria-hidden="true" />
                                  <span className="font-medium text-[var(--fg-primary)] truncate min-w-0">{skill.name}</span>
                                  {skill.studying && (
                                    <Badge variant="secondary" className="text-[10px] whitespace-nowrap shrink-0">em especialização</Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-[var(--fg-muted)] shrink-0 whitespace-nowrap">
                                  <span className="font-mono">{skill.years === 1 ? "1 ano" : `${String(skill.years).replace(".", ",")} anos`}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{skill.level}/5</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <div className="hidden sm:block w-32 h-2 bg-[var(--bg-primary)] rounded-full overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(skill.level / 5) * 100}%` }}
                                    transition={{ delay: 0.3 + skillIndex * 0.03, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                                    className={cn(
                                      "h-full rounded-full bg-gradient-to-r",
                                      categoryColors[category.id]
                                    )} aria-hidden="true"
                                  />
                                </div>
                                {selectedSkill === skill.name && (
                                  <ChevronUp className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                                )}
                              </div>
                            </div>

                            <AnimatePresence>
                              {selectedSkill === skill.name && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-4 pt-4 border-t border-[var(--border-subtle)]"
                                >
                                  <div className="flex flex-wrap gap-2">
                                    {getRelatedProjects(skill.name).slice(0, 5).map((proj) => (
                                      <Badge key={proj.id} variant="outline" className="text-xs cursor-pointer hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]">
                                        {proj.title}
                                      </Badge>
                                    ))}
                                    {getRelatedProjects(skill.name).length > 5 && (
                                      <Badge variant="secondary" className="text-xs">
                                        +{getRelatedProjects(skill.name).length - 5} mais
                                      </Badge>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>
        </Accordion>

        {filteredCategories.length === 0 && (
          <div className="card p-8 text-center" role="status">
            <Search className="mx-auto mb-3 h-8 w-8 text-[var(--fg-muted)]" aria-hidden="true" />
            <p className="mb-4 text-[var(--fg-secondary)]">
              Nenhuma habilidade encontrada para “{searchQuery}”.
            </p>
            <Button variant="outline" size="sm" onClick={() => setSearchQuery("")}>
              Limpar filtro
            </Button>
          </div>
        )}
        </div>

        <ScrollReveal className="mt-12">
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-4 flex items-center gap-2">
              <Brain className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
              Escala de Proficiência
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {Object.entries(skillsData.proficiencyScale).map(([level, desc]) => (
                <div key={level} className="p-4 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-subtle)] text-center group">
                  <div className="font-display text-3xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-2">
                    {level}/5
                  </div>
                  <div className="text-sm font-medium text-[var(--fg-primary)] mb-1">
                    {["Iniciante", "Júnior", "Pleno", "Sênior", "Especialista"][parseInt(level) - 1]}
                  </div>
                  <div className="text-xs text-[var(--fg-secondary)]">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}