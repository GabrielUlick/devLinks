"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Code, Database, Globe, Layers, Server, Smartphone, Zap, CheckCircle, ChevronDown, ChevronUp, Search, Filter } from "lucide-react";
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

export function Skills() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>(skillsData.categories.map(c => c.id));
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const filteredCategories = skillsData.categories.map((cat) => ({
    ...cat,
    skills: cat.skills.filter((skill) =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.skills.length > 0);

  const getRelatedProjects = (skillName: string) => {
    return projects.filter((p) => 
      p.stack.some((tech) => tech.toLowerCase().includes(skillName.toLowerCase())) ||
      p.title.toLowerCase().includes(skillName.toLowerCase())
    );
  };

  const handleSkillClick = (skillName: string) => {
    setSelectedSkill(selectedSkill === skillName ? null : skillName);
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const totalSkills = skillsData.categories.reduce((acc, cat) => acc + cat.skills.length, 0);
  const avgProficiency = skillsData.categories.reduce((acc, cat) => 
    acc + cat.skills.reduce((s, skill) => s + skill.level, 0), 0
  ) / totalSkills;

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Code className="h-4 w-4" aria-hidden="true" />
            Habilidades Técnicas
          </span>
          <h2 id="skills-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            <span className="text-[var(--accent-primary)]">{totalSkills}+ tecnologias</span> dominadas em profundidade
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            Proficiência medida em escala 1-5 (Especialista), com anos de experiência e projetos relacionados.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--fg-muted)]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Filtrar habilidades..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10 w-full"
                aria-label="Filtrar habilidades por nome"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 whitespace-nowrap"
              onClick={() => setExpandedCategories(
                expandedCategories.length === skillsData.categories.length
                  ? []
                  : skillsData.categories.map(c => c.id)
              )}
            >
              <Filter className="h-4 w-4" aria-hidden="true" />
              {expandedCategories.length === skillsData.categories.length ? "Recolher todos" : "Expandir todos"}
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-6 text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-1">
                {totalSkills}+
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Tecnologias</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Listadas no LinkedIn</div>
            </div>
            <div className="card p-6 text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent mb-1">
                {avgProficiency.toFixed(1)}
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Proficiência Média</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Escala 1-5 (Especialista)</div>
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
                {projects.length}+
              </div>
              <div className="text-[var(--fg-secondary)] font-medium">Projetos Relacionados</div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">Cross-referenciados</div>
            </div>
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.08} className="skills-stack">
          {filteredCategories.map((category, catIndex) => (
            <StaggerItem key={category.id}>
              <ScrollReveal delay={catIndex * 0.05}>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value={category.id}>
                      <AccordionTrigger className={cn(
                        "flex items-center gap-4 p-4 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl hover:border-[var(--accent-primary)]/50 transition-all",
                        expandedCategories.includes(category.id) && "border-[var(--accent-primary)]"
                      )}>
                        <div className={cn("p-3 rounded-xl bg-gradient-to-br", categoryColors[category.id], "text-white flex-shrink-0")}>
                          {(() => {
                            const Icon = categoryIcons[category.id];
                            return <Icon className="h-6 w-6" aria-hidden="true" />;
                          })()}
                        </div>
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-[var(--fg-primary)]">{categoryLabels[category.id]}</h3>
                        <p className="text-sm text-[var(--fg-muted)]">{category.skills.length} tecnologias</p>
                      </div>
                      <div className="flex items-center gap-2 text-[var(--fg-muted)]">
                        {expandedCategories.includes(category.id) ? (
                          <ChevronUp className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-5 w-5" aria-hidden="true" />
                        )}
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
                              "group relative p-4 rounded-lg transition-all",
                              selectedSkill === skill.name 
                                ? "bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/30" 
                                : "bg-[var(--bg-tertiary)]/50 hover:bg-[var(--bg-tertiary)] border border-transparent"
                            )}
                            onClick={() => handleSkillClick(skill.name)}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                              <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
                                <div className="flex items-center gap-2">
                                  <div className={cn(
                                    "w-2 h-2 rounded-full",
                                    skill.level >= 4 ? "bg-[var(--accent-primary)]" : "bg-[var(--fg-muted)]"
                                  )} aria-hidden="true" />
                                  <span className="font-medium text-[var(--fg-primary)] truncate">{skill.name}</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                                  <span className="font-mono">{skill.years} anos</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{skill.level}/5</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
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
                </Accordion>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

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