"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Moon, Monitor, FileText, Zap, ArrowUpRight, Download, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { trackExternalLinkClick, trackCVDownload } from "@/components/providers/AnalyticsProvider";

const navigationHrefs = ["#hero", "#about", "#experience", "#projects", "#skills", "#certifications", "#contact"] as const;

export function Header() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { language, t } = useLanguage();
  const navigation = [
    { name: t.nav.home, href: navigationHrefs[0] },
    { name: t.nav.about, href: navigationHrefs[1] },
    { name: t.nav.experience, href: navigationHrefs[2] },
    { name: t.nav.projects, href: navigationHrefs[3] },
    { name: t.nav.skills, href: navigationHrefs[4] },
    { name: t.nav.certifications, href: navigationHrefs[5] },
    { name: t.nav.contact, href: navigationHrefs[6] },
  ];
  const cvHref = language === "en" ? "/cv/gabriel-ulick-cv-ats-en.pdf" : "/cv/gabriel-ulick-cv-ats.pdf";
  const cvDownloadName = language === "en" ? "Gabriel_Ulick_Dalla_Bernardina_CV_EN.pdf" : "Gabriel_Ulick_Dalla_Bernardina_CV.pdf";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      const sections = ["hero", "about", "experience", "projects", "skills", "certifications", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeOnDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    const media = window.matchMedia("(min-width: 768px)");
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  const getThemeIcon = () => {
    if (theme === "system") return <Monitor className="h-5 w-5" />;
    return resolvedTheme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />;
  };

  const getThemeLabel = () => {
    if (theme === "system") return t.header.themeSystem;
    return resolvedTheme === "dark" ? t.header.themeDark : t.header.themeLight;
  };

  const handleCVDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCVDownload("header");
    const link = document.createElement("a");
    link.href = cvHref;
    link.download = cvDownloadName;
    link.click();
  };

  return (
    <header
      className={cn(
        "site-header fixed top-0 left-0 right-0 z-[var(--z-sticky)] transition-all duration-300",
        scrolled
          ? "bg-[var(--bg-primary)]/90 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-md"
          : "bg-transparent"
      )}
      role="banner"
    >
      <div
        className={cn(
          "overflow-hidden bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)] transition-all duration-300",
          scrolled ? "max-h-0 opacity-0" : "max-h-32 opacity-100"
        )}
      >
        <div className="container recruiter-banner-inner flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium sm:text-sm">
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Zap className="h-4 w-4 shrink-0 animate-pulse" aria-hidden="true" />
            <strong>{t.header.available}</strong>
            <span className="hidden opacity-90 md:inline">— {t.header.bannerDetail}</span>
          </span>
          <nav aria-label={t.header.quickActions} className="flex items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-1 whitespace-nowrap py-1 font-semibold underline decoration-[var(--fg-inverse)]/40 underline-offset-4 transition-colors hover:decoration-[var(--fg-inverse)]"
              onClick={() => trackExternalLinkClick("#contact", "Recruiter Banner - Contact")}
            >
              {t.header.talkToMe}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="h-3.5 w-px bg-[var(--fg-inverse)]/40" />
            <a
              href={cvHref}
              download={cvDownloadName}
              className="inline-flex items-center gap-1 whitespace-nowrap py-1 font-semibold underline decoration-[var(--fg-inverse)]/40 underline-offset-4 transition-colors hover:decoration-[var(--fg-inverse)]"
              onClick={(e) => handleCVDownload(e)}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              CV (ATS)
            </a>
          </nav>
        </div>
      </div>
      <nav className="container site-nav" aria-label={t.header.mainNav}>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="site-brand font-display font-bold text-xl text-[var(--fg-primary)] hover:text-[var(--accent-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded-md px-2 py-1"
            aria-label={t.header.brandAria}
          >
            GU<span className="text-[var(--accent-primary)]">DB</span>
          </Link>

          <div className="site-nav-links hidden md:flex md:items-center md:gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "site-nav-link px-3 py-2 text-sm font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]",
                  activeSection === item.href.replace("#", "")
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                )}
                onClick={() => trackExternalLinkClick(item.href, item.name)}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 rounded-full"
                  aria-label={t.header.themeCurrent(getThemeLabel())}
                >
                  {getThemeIcon()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44 p-1.5 shadow-[var(--shadow-lg)]">
                <DropdownMenuItem
                  onClick={() => setTheme("dark")}
                  className={cn("min-h-11 px-3 py-2.5 text-base sm:text-sm", theme === "dark" && "bg-[var(--accent-primary-dim)] font-medium text-[var(--accent-primary)]")}
                >
                  <Moon className="mr-2 h-4 w-4" /> {t.header.themeDark}
                  {theme === "dark" && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setTheme("light")}
                  className={cn("min-h-11 px-3 py-2.5 text-base sm:text-sm", theme === "light" && "bg-[var(--accent-primary-dim)] font-medium text-[var(--accent-primary)]")}
                >
                  <Sun className="mr-2 h-4 w-4" /> {t.header.themeLight}
                  {theme === "light" && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setTheme("system")}
                  className={cn("min-h-11 px-3 py-2.5 text-base sm:text-sm", theme === "system" && "bg-[var(--accent-primary-dim)] font-medium text-[var(--accent-primary)]")}
                >
                  <Monitor className="mr-2 h-4 w-4" /> {t.header.themeSystem}
                  {theme === "system" && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              onClick={handleCVDownload}
              className="hidden sm:inline-flex gap-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-glow-strong)]"
              aria-label={t.header.downloadCVPdfAria}
            >
              <FileText className="h-4 w-4" />
              <span className="font-medium">{t.header.downloadCV}</span>
            </Button>

            <button
              className="grid min-h-11 min-w-11 place-items-center rounded-lg p-2 text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--fg-primary)] md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? t.header.closeMenu : t.header.openMenu}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "site-mobile-menu md:hidden overflow-x-hidden overflow-y-auto transition-all duration-300 ease-in-out border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]",
            mobileMenuOpen ? "max-h-[calc(100dvh-9rem)] opacity-100 py-4" : "max-h-0 opacity-0 py-0"
          )}
          role="navigation"
          aria-label={t.header.mobileMenu}
        >
          <div className="flex flex-col gap-1 px-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "px-3 py-3 text-base font-medium rounded-lg transition-colors",
                  activeSection === item.href.replace("#", "")
                    ? "bg-[var(--accent-primary-dim)] text-[var(--accent-primary)]"
                    : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-tertiary)]"
                )}
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackExternalLinkClick(item.href, item.name);
                }}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <Button
                onClick={handleCVDownload}
                className="w-full justify-center gap-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)]"
              >
                <FileText className="h-4 w-4" />
                <span className="font-medium">{t.header.downloadCV}</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}