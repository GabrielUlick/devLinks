"use client";

import { useMemo, useState } from "react";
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
import { useLanguage } from "@/components/providers/LanguageProvider";
import { pick, type Dictionary } from "@/lib/i18n";

function createContactSchema(t: Dictionary) {
  return z.object({
    name: z.string().min(2, t.contact.validation.nameMin),
    email: z.string().email(t.contact.validation.emailInvalid),
    subject: z.string().min(5, t.contact.validation.subjectMin),
    message: z.string().min(20, t.contact.validation.messageMin),
    role: z.string().optional(),
    source: z.string().optional(),
    honeypot: z.string().optional(),
  });
}

type ContactFormData = z.infer<ReturnType<typeof createContactSchema>>;

export function Contact() {
  const { language, t } = useLanguage();
  const contactSchema = useMemo(() => createContactSchema(t), [t]);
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
      toast.success(t.contact.toastSuccess, {
        description: t.contact.toastSuccessDescription,
      });
    } catch {
      setSubmitStatus("error");
      toast.error(t.contact.toastError, {
        description: t.contact.toastErrorDescription,
      });
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "E-mail",
      value: personal.email,
      href: `mailto:${personal.email}`,
      description: t.contact.emailReply,
      color: "from-blue-500 to-cyan-500",
      content: (
        <>
          <div className={cn("p-3 rounded-xl bg-gradient-to-br", "from-blue-500 to-cyan-500", "text-white flex-shrink-0 group-hover:scale-110 transition-transform")}>
            <Mail className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-[var(--fg-primary)]">E-mail</h3>
            <p className="break-all text-[var(--fg-secondary)]">{personal.email}</p>
            <p className="text-xs text-[var(--fg-muted)]">{t.contact.emailReply}</p>
          </div>
        </>
      ),
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: personal.phone,
      href: `https://wa.me/${personal.phone.replace(/\D/g, "")}?text=${encodeURIComponent(t.contact.whatsappPrefill)}`,
      description: t.contact.whatsappFastest,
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
            <p className="text-xs text-[var(--fg-muted)]">{t.contact.whatsappFastest}</p>
          </div>
        </>
      ),
    },
    {
      icon: MapPin,
      label: t.contact.locationLabel,
      value: pick(language, personal.location, personal.locationEn),
      description: t.contact.remoteAvailable,
      color: "from-purple-500 to-pink-500",
      content: (
        <>
          <div className={cn("p-3 rounded-xl bg-gradient-to-br", "from-purple-500 to-pink-500", "text-white flex-shrink-0 group-hover:scale-110 transition-transform")}>
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-[var(--fg-primary)]">{t.contact.locationLabel}</h3>
            <p className="break-all text-[var(--fg-secondary)]">{pick(language, personal.location, personal.locationEn)}</p>
            <p className="text-xs text-[var(--fg-muted)]">{t.contact.remoteAvailable}</p>
          </div>
        </>
      ),
    },
    {
      icon: GitBranch,
      label: "GitHub",
      value: "github.com/GabrielUlick",
      href: personal.github,
      description: t.contact.githubDescription,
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
            <p className="text-xs text-[var(--fg-muted)]">{t.contact.githubDescription}</p>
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
            {t.contact.badge}
          </span>
          <h2 id="contact-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--fg-primary)] mb-4">
            {t.contact.headingStart} <span className="text-[var(--accent-primary)]">{t.contact.headingAccent}</span> {t.contact.headingRest}
          </h2>
          <p className="text-lg md:text-xl text-[var(--fg-secondary)] max-w-3xl mx-auto">
            {t.contact.subtitle}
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
                  {t.contact.cvCardTitle}
                </h3>
                <p className="text-[var(--fg-secondary)] mb-4">
                  {t.contact.cvCardText}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    className="flex-1 gap-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:from-[var(--accent-primary)]/90 hover:to-[var(--accent-secondary)]/90 shadow-[var(--shadow-glow)]"
                    onClick={(e) => {
                      e.preventDefault();
                      trackCVDownload("contact");
                      const link = document.createElement("a");
                      link.href = language === "en" ? "/cv/gabriel-ulick-cv-ats-en.pdf" : "/cv/gabriel-ulick-cv-ats.pdf";
                      link.download = language === "en" ? "Gabriel_Ulick_Dalla_Bernardina_CV_EN.pdf" : "Gabriel_Ulick_Dalla_Bernardina_CV.pdf";
                      link.click();
                    }}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.downloadPdf}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 gap-2"
                    onClick={(e) => {
                      e.preventDefault();
                      trackCVDownload("contact");
                      const link = document.createElement("a");
                      link.href = language === "en" ? "/cv/gabriel-ulick-cv-ats-en.docx" : "/cv/gabriel-ulick-cv-ats.docx";
                      link.download = language === "en" ? "Gabriel_Ulick_Dalla_Bernardina_CV_EN.docx" : "Gabriel_Ulick_Dalla_Bernardina_CV.docx";
                      link.click();
                    }}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.downloadDocx}</span>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal>
              <div className="card p-6 md:p-8 h-full">
                <h3 className="font-display text-xl font-semibold text-[var(--fg-primary)] mb-6">
                  {t.contact.formTitle}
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
                      <h3 className="font-display text-2xl font-bold text-[var(--fg-primary)] mb-2">{t.contact.sentTitle}</h3>
                      <p className="text-[var(--fg-secondary)] mb-6">{t.contact.sentText}</p>
                      <Button onClick={() => setSubmitStatus("idle")} variant="outline">
                        {t.contact.sendAnother}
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
                          <Label htmlFor="name">{t.contact.labelName}</Label>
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
                          <Label htmlFor="email">{t.contact.labelEmail}</Label>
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
                        <Label htmlFor="subject">{t.contact.labelSubject}</Label>
                        <Input
                          id="subject"
                          placeholder={t.contact.placeholderSubject}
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
                        <Label htmlFor="message">{t.contact.labelMessage}</Label>
                        <Textarea
                          id="message"
                          placeholder={t.contact.placeholderMessage}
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
                            {t.contact.sending}
                          </>
                        ) : (
                          <>
                            <Send className="h-5 w-5" aria-hidden="true" />
                            {t.contact.sendMessage}
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-[var(--fg-muted)] text-center">
                        {t.contact.privacyNote}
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
              {t.contact.availabilityTitle}
            </h3>
            <p className="text-[var(--fg-secondary)] mb-6 max-w-2xl mx-auto">
              {t.contact.availabilityText}
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[var(--accent-primary-dim)] border border-[var(--accent-primary)]/30">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" aria-hidden="true" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--accent-primary)]" aria-hidden="true" />
              </span>
              <span className="font-medium text-[var(--accent-primary)]">{t.contact.availabilityPill}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}