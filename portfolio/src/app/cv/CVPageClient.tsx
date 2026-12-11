"use client";

import { motion } from "framer-motion";
import { FileText, Download, ExternalLink, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { personal } from "@/content/personal";
import { trackCVDownload, trackExternalLinkClick } from "@/components/providers/AnalyticsProvider";
import { cn } from "@/lib/utils";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

const cvFiles = [
  {
    name: "CV ATS - Português (PDF)",
    description: "Otimizado para sistemas de rastreamento de candidatos (ATS). Formato PDF, 2 páginas.",
    href: "/cv/gabriel-ulick-cv-ats.pdf",
    download: "Gabriel_Ulick_Dalla_Bernardina_CV_PT.pdf",
    size: "~60 KB",
    format: "PDF",
    recommended: true,
  },
  {
    name: "CV ATS - Português (DOCX)",
    description: "Versão editável em Microsoft Word. Formato DOCX, 2 páginas.",
    href: "/cv/gabriel-ulick-cv-ats.docx",
    download: "Gabriel_Ulick_Dalla_Bernardina_CV_PT.docx",
    size: "~45 KB",
    format: "DOCX",
  },
  {
    name: "CV ATS - English (EN-US) (PDF)",
    description: "Optimized for applicant tracking systems (ATS). PDF format, 2 pages.",
    href: "/cv/gabriel-ulick-cv-ats-en.pdf",
    download: "Gabriel_Ulick_Dalla_Bernardina_CV_EN.pdf",
    size: "~59 KB",
    format: "PDF",
  },
  {
    name: "CV ATS - English (EN-US) (DOCX)",
    description: "Editable Microsoft Word version. DOCX format, 2 pages.",
    href: "/cv/gabriel-ulick-cv-ats-en.docx",
    download: "Gabriel_Ulick_Dalla_Bernardina_CV_EN.docx",
    size: "~40 KB",
    format: "DOCX",
  },
];

const handleDownload = (e: React.MouseEvent, file: typeof cvFiles[0], source: string) => {
  e.preventDefault();
  trackCVDownload(source);
  const link = document.createElement("a");
  link.href = file.href;
  link.download = file.download;
  link.click();
};

export default function CVPageClient() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md sticky top-0 z-[var(--z-sticky)]">
        <div className="container">
          <nav className="flex h-16 items-center justify-between" aria-label="Navegação CV">
            <Link
              href="/"
              className="font-display font-bold text-xl text-[var(--fg-primary)] hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded-md px-2 py-1"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              <span>GU<span className="text-[var(--accent-primary)]">DB</span></span>
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="https://www.linkedin.com/in/gabriel-ulick-dalla-bernardina/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] transition-colors text-sm"
                onClick={() => trackExternalLinkClick("https://www.linkedin.com/in/gabriel-ulick-dalla-bernardina/", "LinkedIn")}
              >
                LinkedIn
              </Link>
              <Link
                href="https://github.com/GabrielUlick"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] transition-colors text-sm"
                onClick={() => trackExternalLinkClick("https://github.com/GabrielUlick", "GitHub")}
              >
                GitHub
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-3xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] mb-6">
              <FileText className="h-10 w-10 text-white" aria-hidden="true" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--fg-primary)] mb-3">
              Download do Currículo
            </h1>
            <p className="text-[var(--fg-secondary)] text-lg">
              Versões otimizadas para ATS (Sistema de Rastreamento de Candidatos) em português e inglês, disponíveis em PDF e DOCX.
            </p>
          </div>

          <div className="space-y-4" role="list" aria-label="Arquivos de currículo disponíveis para download">
            {cvFiles.map((file, index) => (
              <motion.article
                key={file.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className={cn(
                  "card p-5 flex items-center justify-between gap-4 group relative overflow-hidden",
                  file.recommended && "ring-2 ring-[var(--accent-primary)]/30"
                )}
                role="listitem"
              >
                {file.recommended && (
                  <div className="absolute top-2 right-2" aria-hidden="true">
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-[var(--accent-primary)] text-[var(--fg-inverse)]">
                      Recomendado
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={cn("p-3 rounded-xl flex-shrink-0", file.format === "PDF" ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500")}>
                    <FileText className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[var(--fg-primary)] truncate">{file.name}</h3>
                    <p className="text-sm text-[var(--fg-secondary)]">{file.description}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-[var(--fg-muted)]">
                      <span>{file.format}</span>
                      <span>{file.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={(e) => handleDownload(e, file, `cv-page-${file.format.toLowerCase()}`)}
                    aria-label={`Baixar ${file.name}`}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Baixar</span>
                  </Button>
                  {file.href && (
                    <a
                      href={file.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)] transition-all"
                      aria-label={`Visualizar ${file.name} no navegador`}
                      onClick={(e) => trackExternalLinkClick(file.href!, `View: ${file.name}`)}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 p-6 card">
            <h3 className="font-display text-lg font-semibold text-[var(--fg-primary)] mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              O que torna este CV otimizado para ATS
            </h3>
            <ul className="space-y-3 text-[var(--fg-secondary)]">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Formatação limpa sem colunas, tabelas ou gráficos que confundem parsers</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Palavras-chave técnicas alinhadas com vagas de Fullstack/Java/Spring Boot/React</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Seções padronizadas: Resumo, Experiência, Habilidades, Projetos, Educação, Certificações</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Métricas quantificáveis em cada experiência (ex: -40% deploy time, +35% leads)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Fontes padrão do sistema (Inter) para renderização consistente</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Disponível em português e inglês, em PDF para envio e em DOCX editável</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded px-4 py-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar ao Portfólio
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-8">
        <div className="container text-center text-[var(--fg-muted)] text-sm">
          © <CopyrightYear /> Gabriel Ulick Dalla Bernardina. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}