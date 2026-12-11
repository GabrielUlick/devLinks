"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, GitBranch, Link2, Send, Loader2, CheckCircle, AlertCircle, MessageSquare, FileText } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { personal } from "@/content/personal";
import { trackContactForm, trackExternalLinkClick, trackCVDownload } from "@/components/providers/AnalyticsProvider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  subject: z.string().min(5, "Assunto deve ter pelo menos 5 caracteres"),
  message: z.string().min(20, "Mensagem deve ter pelo menos 20 caracteres"),
  role: z.string().optional(),
  source: z.string().optional(),
  honeypot: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      role: "",
      source: "portfolio",
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    if (data.honeypot) return; // Honeypot anti-spam
    
    setSubmitStatus("submitting");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Erro ao enviar");

      setSubmitStatus("success");
      reset();
      trackContactForm(data.source || "portfolio", data.role);
      toast.success("Mensagem enviada com sucesso!", {
        description: "Responderei o mais breve possível.",
      });
    } catch {
      setSubmitStatus("error");
      toast.error("Erro ao enviar mensagem", {
        description: "Tente novamente ou entre em contato diretamente por e-mail/WhatsApp.",
      });
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "E-mail",
      value: personal.email,
      href: `mailto:${personal.email}`,
      description: "Respondo em até 24h úteis",
      color: "from-blue-500 to-cyan-500",
      content: (
        <>
          <div className={cn("p-3 rounded-xl bg-gradient-to-br", "from-blue-500 to-cyan-500", "text-white flex-shrink-0 group-hover:scale-110 transition-transform")}>
            <Mail className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-[var(--fg-primary)]">E-mail</h3>
            <p className="break-all text-[var(--fg-secondary)]">{personal.email}</p>
            <p className="text-xs text-[var(--fg-muted)]">Respondo em até 24h úteis</p>
          </div>
        </>
      ),
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: personal.phone,
      href: `https://wa.me/${personal.phone.replace(/\D/g, "")}?text=Olá%2C%20vim%20pelo%20seu%20portfólio%20😊`,
      description: "Resposta mais rápida",
      color: "from-green-500 to-emerald-500",
      external: true,
      content: (
        <>
          <div className={cn("p-3 rounded-xl bg-gradient-to-br", "from-green-500 to-emerald-500", "text-white flex-shrink-0 group-hover:scale-110 transition-transform")}>
            <Phone className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-[var(--fg-primary)]">WhatsApp</h3>
              <svg className="h-4 w-4 text-[var(--fg-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </div>
            <p className="break-all text-[var(--fg-secondary)]">{personal.phone}</p>
            <p className="text-xs text-[var(--fg-muted)]">Resposta mais rápida</p>
          </div>
        </>
      ),
    },
    {
      icon: MapPin,
      label: "Localização",
      value: personal.location,
      description: "Disponível para trabalho remoto",
      color: "from-purple-500 to-pink-500",
      content: (
        <>
          <div className={cn("p-3 rounded-xl bg-gradient-to-br", "from-purple-500 to-pink-500", "text-white flex-shrink-0 group-hover:scale-110 transition-transform")}>
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-[var(--fg-primary)]">Localização</h3>
            <p className="break-all text-[var(--fg-secondary)]">{personal.location}</p>
            <p className="text-xs text-[var(--fg-muted)]">Disponível para trabalho remoto</p>
          </div>
        </>
      ),
    },
    {
      icon: GitBranch,
      label: "GitHub",
      value: "github.com/GabrielUlick",
      href: personal.github,
      description: "Código aberto e projetos",
      color: "from-gray-500 to-slate-500",
      external: true,
      content: (
        <>
          <div className={cn("p-3 rounded-xl bg-gradient-to-br", "from-gray-500 to-slate-500", "text-white flex-shrink-0 group-hover:scale-110 transition-transform")}>
            <GitBranch className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-[var(--fg-primary)]">GitHub</h3>
              <svg className="h-4 w-4 text-[var(--fg-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </div>
            <p className="break-all text-[var(--fg-secondary)]">github.com/GabrielUlick</p>
            <p className="text-xs text-[var(--fg-muted)]">Código aberto e projetos</p>
          </div>
        </>
      ),
    },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary-dim)] text-[var(--accent-primary)] text-sm font-medium border border-[var(--accent-primary)]/30 mb-4">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Entre em Contato
          </span>
          <h2 id="contact-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            Vamos <span className="text-[var(--accent-primary)]">conversar</span> sobre seu próximo projeto
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            Estou aberto a novas oportunidades, colaborações e desafios técnicos interessantes.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <ScrollReveal className="mb-8">
              <StaggerContainer staggerDelay={0.08} className="contact-methods">
                {contactMethods.map((method, index) => (
                  <StaggerItem key={method.label}>
                    <ScrollReveal delay={index * 0.1} direction="left">
                      {method.href ? (
                        <a
                          href={method.href}
                          target={method.external ? "_blank" : undefined}
                          rel={method.external ? "noopener noreferrer" : undefined}
                          className="group flex items-center gap-4 p-5 card hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-card-hover)] transition-all duration-300"
                          onClick={() => trackExternalLinkClick(method.href!, method.label)}
                        >
                          {method.content}
                        </a>
                      ) : (
                        <div className="group flex items-center gap-4 p-5 card">
                          {method.content}
                        </div>
                      )}
                    </ScrollReveal>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ScrollReveal>

            <ScrollReveal className="mt-8">
              <div className="card p-6">
                <h3 className="font-display text-xl font-semibold text-[var(--fg-primary)] mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  Baixar Currículo
                </h3>
                <p className="text-[var(--fg-secondary)] mb-4">
                  Versão otimizada para ATS (Sistema de Rastreamento de Candidatos), em PDF e DOCX.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    className="flex-1 gap-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 shadow-[var(--shadow-glow)]"
                    onClick={(e) => {
                      e.preventDefault();
                      trackCVDownload("contact");
                      const link = document.createElement("a");
                      link.href = "/cv/gabriel-ulick-cv-ats.pdf";
                      link.download = "Gabriel_Ulick_Dalla_Bernardina_CV.pdf";
                      link.click();
                    }}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Baixar PDF (ATS)</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 gap-2"
                    onClick={(e) => {
                      e.preventDefault();
                      trackCVDownload("contact");
                      const link = document.createElement("a");
                      link.href = "/cv/gabriel-ulick-cv-ats.docx";
                      link.download = "Gabriel_Ulick_Dalla_Bernardina_CV.docx";
                      link.click();
                    }}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Baixar DOCX</span>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal>
              <div className="card p-6 md:p-8 h-full">
                <h3 className="font-display text-xl font-semibold text-[var(--fg-primary)] mb-6">
                  Enviar Mensagem Direta
                </h3>

                <AnimatePresence mode="wait">
                  {submitStatus === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-center py-12"
                    >
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 text-green-500 mb-4">
                        <CheckCircle className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[var(--fg-primary)] mb-2">Mensagem Enviada!</h3>
                      <p className="text-[var(--fg-secondary)] mb-6">Obrigado por entrar em contato. Responderei o mais breve possível.</p>
                      <Button onClick={() => setSubmitStatus("idle")} variant="outline">
                        Enviar outra mensagem
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <Label htmlFor="name">Nome completo *</Label>
                          <Input
                            id="name"
                            placeholder="Gabriel Ulick Dalla Bernardina"
                            {...register("name")}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? "name-error" : undefined}
                          />
                          {errors.name && (
                            <p id="name-error" className="mt-1 text-sm text-[var(--accent-error)]" role="alert">
                              {errors.name.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="email">E-mail *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="gabriel@example.com"
                            {...register("email")}
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? "email-error" : undefined}
                          />
                          {errors.email && (
                            <p id="email-error" className="mt-1 text-sm text-[var(--accent-error)]" role="alert">
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="subject">Assunto *</Label>
                        <Input
                          id="subject"
                          placeholder="Oportunidade de trabalho / Colaboração / Dúvida técnica"
                          {...register("subject")}
                          aria-invalid={!!errors.subject}
                          aria-describedby={errors.subject ? "subject-error" : undefined}
                        />
                        {errors.subject && (
                          <p id="subject-error" className="mt-1 text-sm text-[var(--accent-error)]" role="alert">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="message">Mensagem *</Label>
                        <Textarea
                          id="message"
                          placeholder="Conte-me sobre sua oportunidade, projeto ou dúvida..."
                          rows={5}
                          {...register("message")}
                          aria-invalid={!!errors.message}
                          aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && (
                          <p id="message-error" className="mt-1 text-sm text-[var(--accent-error)]" role="alert">
                            {errors.message.message}
                          </p>
                        )}
                      </div>

                      <input type="hidden" {...register("role")} />
                      <input type="hidden" {...register("source")} />
                      <input type="hidden" {...register("honeypot")} tabIndex={-1} autoComplete="off" />

                      <Button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3 gap-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-glow-strong)] disabled:opacity-50"
                        disabled={submitStatus === "submitting"}
                      >
                        {submitStatus === "submitting" ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="h-5 w-5" aria-hidden="true" />
                            Enviar Mensagem
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-[var(--fg-muted)] text-center">
                        Ao enviar, você concorda com o processamento dos seus dados para fins de contato.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal className="mt-16">
          <div className="card p-6 md:p-8 text-center">
            <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] mb-2">
              Disponibilidade Atual
            </h3>
            <p className="text-[var(--fg-secondary)] mb-6 max-w-2xl mx-auto">
              Atualmente atuando como Desenvolvedor de Software Júnior na Basis Tecnologia, mas sempre aberto a conversar sobre oportunidades alinhadas com meus objetivos de crescimento em Java/Spring Boot, qualidade de código e IA aplicada.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/30">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" aria-hidden="true" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--accent-primary)]" aria-hidden="true" />
              </span>
              <span className="font-medium text-[var(--accent-primary)]">Aberto a conversas e networking</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}