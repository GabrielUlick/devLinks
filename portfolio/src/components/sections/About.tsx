"use client";

import { motion } from "framer-motion";
import { Target, TrendingUp, Lightbulb, Brain, Code, Server, Globe, Database, Award, GraduationCap } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";
import { personal, education } from "@/content/personal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { intlLocale, pick } from "@/lib/i18n";

const highlightStyles = [
  { icon: Server, color: "from-green-500 to-emerald-500" },
  { icon: Globe, color: "from-blue-500 to-cyan-500" },
  { icon: Database, color: "from-orange-500 to-red-500" },
  { icon: Brain, color: "from-purple-500 to-pink-500" },
];

const metricStyles = [
  { value: "−5s", icon: TrendingUp },
  { value: "-40%", icon: Code },
  { value: "+35%", icon: Target },
  { value: "-30%", icon: Award },
  { value: "SQLite + Sync", icon: TrendingUp },
  { value: "10/10", icon: Award },
];

function parseContentDate(value: string): Date {
  const [year, month = "1", day = "1"] = value.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day), 12);
}

export function About() {
  const { language, t } = useLanguage();
  const locale = intlLocale(language);
  const highlights = highlightStyles.map((style, index) => ({
    ...style,
    title: t.about.highlights[index].title,
    description: t.about.highlights[index].description,
  }));
  const metrics = metricStyles.map((style, index) => ({
    ...style,
    label: t.about.metrics[index].label,
    description: t.about.metrics[index].description,
  }));

  return (
    <section id="about" className="section bg-[var(--bg-secondary)]" aria-labelledby="about-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <Target className="h-4 w-4" aria-hidden="true" />
            {t.about.badge}
          </span>
          <h2 id="about-heading" className="about-heading font-display text-3xl md:text-4xl font-bold text-[var(--fg-primary)] max-w-4xl mx-auto mb-4">
            {t.about.headingStart} <span className="text-[var(--accent-primary)]">{t.about.headingAccent1}</span> {t.about.headingMiddle} <span className="text-[var(--accent-primary)]">{t.about.headingAccent2}</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto leading-relaxed">
            {pick(language, personal.bio, personal.bioEn)}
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
              {t.about.educationTitle}
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={edu.id} className={cn("relative pl-6 pb-6 border-l-2 border-[var(--border-subtle)] last:border-0 last:pb-0", index > 0 && "mt-6 pt-6")}>
                  <div className="absolute left-0 top-0 w-4 h-4 rounded-full bg-[var(--accent-primary)] border-4 border-[var(--bg-primary)] -ml-2" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-[var(--fg-primary)]">{pick(language, edu.degree, edu.degreeEn)}</h4>
                      <p className="text-[var(--fg-secondary)]">{edu.institution}</p>
                      <p className="text-sm text-[var(--fg-muted)]">{edu.location} · {parseContentDate(edu.startDate).getFullYear()} – {edu.endDate ? parseContentDate(edu.endDate).getFullYear() : t.about.present}</p>
                    </div>
                  </div>
                  {edu.grade && (
                    <p className="mt-2 text-sm text-[var(--accent-primary)] font-medium">{t.about.gradeLabel}: {language === "en" ? edu.grade.replace(",", ".") : edu.grade}</p>
                  )}
                  {edu.tcc && (
                    <div className="mt-4 p-4 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)]">
                      <h5 className="font-medium text-[var(--fg-primary)] mb-1">{edu.tcc.title}</h5>
                      <p className="text-sm text-[var(--fg-secondary)]">{pick(language, edu.tcc.description, edu.tcc.descriptionEn)}</p>
                      <p className="mt-2 text-sm text-[var(--accent-primary)] font-medium">{pick(language, edu.tcc.grade, edu.tcc.gradeEn)} · {parseContentDate(edu.tcc.date).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}</p>
                    </div>
                  )}
                  {edu.activities && edu.activities.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(language === "en" && edu.activitiesEn ? edu.activitiesEn : edu.activities).map((activity, i) => (
                        <span key={i} className="badge badge-primary text-xs">{activity}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <h4 className="font-semibold text-[var(--fg-primary)] mb-3">{t.about.languagesTitle}</h4>
              <div className="flex flex-wrap gap-2">
                {personal.languages.map((lang) => (
                  <span key={lang.name} className="badge badge-primary text-xs">
                    {pick(language, lang.name, lang.nameEn)} — {pick(language, lang.level, lang.levelEn)}{lang.score ? ` (${lang.score})` : ""}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-6 flex items-center gap-2 text-center">
            <Award className="h-6 w-6 text-[var(--accent-primary)]" aria-hidden="true" />
            {t.about.metricsTitle}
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
              {t.about.focusTitle}
            </h3>
            <p className="text-[var(--fg-secondary)] mb-6">{pick(language, personal.currentFocus, personal.currentFocusEn)}</p>
            <div className="flex flex-wrap gap-2">
              {t.about.focusChips.map((skill) => (
                <span key={skill} className="badge badge-primary">{skill}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}