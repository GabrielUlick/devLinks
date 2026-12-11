"use client";

import Link from "next/link";
import { GitBranch, Link2, Mail, Phone, MapPin, Globe, FileText, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { trackExternalLinkClick, trackCVDownload } from "@/components/providers/AnalyticsProvider";
import { personal } from "@/content/personal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { CopyrightYear } from "./CopyrightYear";

export function Footer() {
  const { language, t } = useLanguage();

  const handleCVDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCVDownload("footer");
    const link = document.createElement("a");
    link.href = language === "en" ? "/cv/gabriel-ulick-cv-ats-en.pdf" : "/cv/gabriel-ulick-cv-ats.pdf";
    link.download = language === "en" ? "Gabriel_Ulick_Dalla_Bernardina_CV_EN.pdf" : "Gabriel_Ulick_Dalla_Bernardina_CV.pdf";
    link.click();
  };

  const socialLinks = [
    { name: "GitHub", href: personal.github, icon: GitBranch, label: t.footer.socialGithub },
    { name: "LinkedIn", href: personal.linkedin, icon: Link2, label: t.footer.socialLinkedin },
    { name: "E-mail", href: `mailto:${personal.email}`, icon: Mail, label: t.footer.socialEmail },
    { name: "WhatsApp", href: `https://wa.me/${personal.phone.replace(/\D/g, "")}?text=${encodeURIComponent(t.contact.whatsappPrefill)}`, icon: Phone, label: t.footer.socialWhatsapp },
  ];

  const footerLinks = [
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.experience, href: "#experience" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.certifications, href: "#certifications" },
    { name: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]" role="contentinfo">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-secondary)] to-[var(--bg-primary)] opacity-50" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 6V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" aria-hidden="true" />

      <div className="container relative py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1 max-w-xs">
            <Link href="/" className="font-display font-bold text-2xl text-[var(--fg-primary)] hover:text-[var(--accent-primary)] transition-colors inline-block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded-md px-1 py-1">
              GU<span className="text-[var(--accent-primary)]">DB</span>
            </Link>
            <p className="text-[var(--fg-secondary)] text-sm leading-relaxed mb-6">
              {pick(language, personal.tagline, personal.taglineEn)}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cn(
                    "group inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--bg-tertiary)] text-[var(--fg-secondary)]",
                    "hover:bg-[var(--accent-primary)] hover:text-[var(--fg-inverse)] hover:border-[var(--accent-primary)]",
                    "border border-[var(--border-subtle)] transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                  )}
                  aria-label={social.label}
                  onClick={() => trackExternalLinkClick(social.href, social.name)}
                >
                  <social.icon className="h-5 w-5 transition-transform group-hover:scale-110" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[var(--fg-primary)] mb-4">{t.footer.navigationTitle}</h3>
            <nav aria-label={t.footer.footerNavAria}>
              <ul className="space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded px-1.5 py-1"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" aria-hidden="true" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[var(--fg-primary)] mb-4">{t.footer.contactTitle}</h3>
            <address className="not-italic space-y-3 text-sm text-[var(--fg-secondary)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex-shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{pick(language, personal.location, personal.locationEn)}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex-shrink-0">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a href={`mailto:${personal.email}`} className="hover:text-[var(--accent-primary)] transition-colors" onClick={() => trackExternalLinkClick(`mailto:${personal.email}`, "E-mail")}>
                  {personal.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex-shrink-0">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <a href={`https://wa.me/${personal.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors" onClick={() => trackExternalLinkClick(`https://wa.me/${personal.phone.replace(/\D/g, "")}`, "WhatsApp")}>
                  {personal.phone}
                </a>
              </div>
              {personal.website && (
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex-shrink-0">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a href={personal.website} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors" onClick={() => trackExternalLinkClick(personal.website, "Website")}>
                    {personal.website.replace("https://", "")}
                  </a>
                </div>
              )}
            </address>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[var(--fg-primary)] mb-4">{t.footer.resourcesTitle}</h3>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="group w-full justify-start gap-2 text-left hover:bg-[var(--accent-primary-dim)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                onClick={handleCVDownload}
              >
                <FileText className="h-4 w-4" />
                <span>{t.footer.downloadCvPdf}</span>
                <ArrowUpRight className="h-3.5 w-3.5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" aria-hidden="true" />
              </Button>
              <Link
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded px-1.5 py-1"
                onClick={() => trackExternalLinkClick(personal.github, "GitHub")}
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.viewGithubRepos}</span>
              </Link>
              <Link
                href={personal.devlinks}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded px-1.5 py-1"
                onClick={() => trackExternalLinkClick(personal.devlinks, "DevLinks Antigo")}
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.devlinksPrevious}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 pt-8 border-t border-[var(--border-subtle)] relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--accent-primary)]/5 to-transparent opacity-50" aria-hidden="true" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-[var(--fg-muted)] text-sm">
              © <CopyrightYear /> Gabriel Ulick Dalla Bernardina. {t.footer.rightsReserved}
              <span className="inline-flex items-center gap-1 ml-4">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--accent-primary)]">{t.footer.builtWith}</span>
              </span>
            </p>
          </div>
          <p className="mt-6 text-[var(--fg-muted)] text-xs text-center md:text-left max-w-2xl">
            {t.footer.builtWithLong}
          </p>
        </div>
      </div>
    </footer>
  );
}