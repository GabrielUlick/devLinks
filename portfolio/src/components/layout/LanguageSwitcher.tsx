"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/60 p-1",
        className
      )}
      role="group"
      aria-label={t.languageSwitcher.label}
    >
      <Globe className="ml-1.5 h-4 w-4 shrink-0 text-[var(--fg-muted)]" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage("pt-BR")}
        aria-pressed={language === "pt-BR"}
        aria-label={t.languageSwitcher.ptAria}
        className={cn(
          "min-h-9 min-w-10 rounded-full px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]",
          language === "pt-BR"
            ? "bg-[var(--accent-primary)] text-[var(--fg-inverse)]"
            : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
        )}
      >
        {t.languageSwitcher.pt}
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        aria-label={t.languageSwitcher.enAria}
        className={cn(
          "min-h-9 min-w-10 rounded-full px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]",
          language === "en"
            ? "bg-[var(--accent-primary)] text-[var(--fg-inverse)]"
            : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
        )}
      >
        {t.languageSwitcher.en}
      </button>
    </div>
  );
}
