"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Moon, Monitor, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { trackExternalLinkClick, trackCVDownload } from "@/components/providers/AnalyticsProvider";

const navigation = [
  { name: "Início", href: "#hero" },
  { name: "Sobre", href: "#about" },
  { name: "Experiência", href: "#experience" },
  { name: "Projetos", href: "#projects" },
  { name: "Habilidades", href: "#skills" },
  { name: "Certificações", href: "#certifications" },
  { name: "Contato", href: "#contact" },
];

export function Header() {
  const { theme, resolvedTheme, setTheme } = useTheme();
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

  const getThemeIcon = () => {
    if (theme === "system") return <Monitor className="h-5 w-5" />;
    return resolvedTheme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />;
  };

  const getThemeLabel = () => {
    if (theme === "system") return "Sistema";
    return resolvedTheme === "dark" ? "Escuro" : "Claro";
  };

  const handleCVDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCVDownload("header");
    const link = document.createElement("a");
    link.href = "/cv/gabriel-ulick-cv-ats.pdf";
    link.download = "Gabriel_Ulick_Dalla_Bernardina_CV.pdf";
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
      <nav className="container site-nav" aria-label="Navegação principal">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="site-brand font-display font-bold text-xl text-[var(--fg-primary)] hover:text-[var(--accent-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded-md px-2 py-1"
            aria-label="Gabriel Ulick Dalla Bernardina - Início"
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full"
                  aria-label={`Tema atual: ${getThemeLabel()}. Clique para alterar.`}
                >
                  {getThemeIcon()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={() => setTheme("dark")} className={theme === "dark" ? "bg-[var(--accent-primary-dim)]" : ""}>
                  <Moon className="mr-2 h-4 w-4" /> Escuro
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("light")} className={theme === "light" ? "bg-[var(--accent-primary-dim)]" : ""}>
                  <Sun className="mr-2 h-4 w-4" /> Claro
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setTheme("system")} className={theme === "system" ? "bg-[var(--accent-primary-dim)]" : ""}>
                  <Monitor className="mr-2 h-4 w-4" /> Sistema
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              onClick={handleCVDownload}
              className="hidden sm:inline-flex gap-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--fg-inverse)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-glow-strong)]"
              aria-label="Baixar CV em PDF"
            >
              <FileText className="h-4 w-4" />
              <span className="font-medium">Baixar CV</span>
            </Button>

            <button
              className="md:hidden p-2 rounded-lg text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "site-mobile-menu md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]",
            mobileMenuOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
          )}
          role="navigation"
          aria-label="Menu mobile"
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
                <span className="font-medium">Baixar CV</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}