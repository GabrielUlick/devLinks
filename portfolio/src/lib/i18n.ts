export type Language = "pt-BR" | "en";

export const LANGUAGE_STORAGE_KEY = "language";
export const LANGUAGE_EVENT = "portfolio-language-change";

export function intlLocale(language: Language): string {
  return language === "en" ? "en-US" : "pt-BR";
}

/** Returns the English value when the active language is English and a translation exists. */
export function pick<T>(language: Language, pt: T, en: T | undefined): T {
  return language === "en" && en !== undefined ? en : pt;
}

export interface Dictionary {
  skipLink: string;
  languageSwitcher: {
    label: string;
    pt: string;
    en: string;
    ptAria: string;
    enAria: string;
  };
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    skills: string;
    certifications: string;
    contact: string;
  };
  header: {
    available: string;
    bannerDetail: string;
    talkToMe: string;
    quickActions: string;
    mainNav: string;
    brandAria: string;
    themeCurrent: (label: string) => string;
    themeDark: string;
    themeLight: string;
    themeSystem: string;
    downloadCV: string;
    downloadCVPdfAria: string;
    openMenu: string;
    closeMenu: string;
    mobileMenu: string;
  };
  hero: {
    greetingMorning: string;
    greetingAfternoon: string;
    greetingEvening: string;
    eyebrow: string;
    introLead: string;
    introBackend: string;
    introFrontend: string;
    introCloud: string;
    introNowLabel: string;
    introNow: string;
    techStackAria: string;
    aiCategoryLabel: string;
    downloadCvAts: string;
    exploreProjects: string;
    getInTouch: string;
    socialsAria: string;
    statsAria: string;
    statYears: string;
    statProjects: string;
    statCertifications: string;
    portraitAlt: string;
    profileIndex: string;
    profileTag: string;
    nowLabel: string;
    country: string;
    scrollCue: string;
  };
  about: {
    badge: string;
    headingStart: string;
    headingAccent1: string;
    headingMiddle: string;
    headingAccent2: string;
    highlights: Array<{ title: string; description: string }>;
    educationTitle: string;
    gradeLabel: string;
    present: string;
    languagesTitle: string;
    metricsTitle: string;
    metrics: Array<{ label: string; description: string }>;
    focusTitle: string;
    focusChips: string[];
  };
  experience: {
    badge: string;
    headingAccent: string;
    headingRest: string;
    subtitle: string;
    technologiesAria: string;
    more: (count: number) => string;
    keyContributions: string;
    impactMetrics: string;
    projectMedia: string;
    viewDetails: string;
    hideDetails: string;
  };
  projects: {
    badge: string;
    headingCount: (count: number) => string;
    headingRest: string;
    subtitle: string;
    filterLabel: string;
    inProgress: string;
    technologiesAria: string;
    techStackAria: string;
    viewDetails: string;
    collapse: string;
    empty: string;
    coverAria: (title: string) => string;
    coverKicker: string;
    coverSignature: string;
    closeDetails: string;
    screenshots: string;
    screenshotAlt: (title: string, index: number) => string;
    viewCode: string;
    viewDemo: string;
    fullCaseStudy: string;
  };
  projectDetail: {
    backToProjects: string;
    backToAllProjects: string;
    impactMetrics: string;
    screenshots: string;
    projectLinks: string;
  };
  skills: {
    badge: string;
    headingAccent: string;
    headingRest: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    clearFilter: string;
    collapseAll: string;
    expandAll: string;
    resultsCount: (count: number) => string;
    statTechnologies: string;
    statTechnologiesSub: string;
    statAvgProficiency: string;
    statAvgProficiencySub: string;
    statCategories: string;
    statCategoriesSub: string;
    statRelatedProjects: string;
    statRelatedProjectsSub: string;
    technologiesCount: (count: number) => string;
    studyingBadge: string;
    years: (years: number) => string;
    more: (count: number) => string;
    noneFound: (query: string) => string;
    scaleTitle: string;
    levelNames: string[];
  };
  certifications: {
    badge: string;
    headingCount: (count: number) => string;
    headingRest: string;
    subtitle: string;
    filterAria: string;
    filterAll: string;
    filterFeatured: string;
    filterInProgress: string;
    categoryLabels: Record<string, string>;
    featuredBadge: string;
    featuredTitle: string;
    inProgressBadge: string;
    viewCredential: string;
    empty: string;
    ongoingTitle: string;
    ongoingSubtitle: string;
  };
  contact: {
    validation: {
      nameMin: string;
      emailInvalid: string;
      subjectMin: string;
      messageMin: string;
    };
    toastSuccess: string;
    toastSuccessDescription: string;
    toastError: string;
    toastErrorDescription: string;
    emailReply: string;
    whatsappFastest: string;
    whatsappPrefill: string;
    locationLabel: string;
    remoteAvailable: string;
    githubDescription: string;
    badge: string;
    headingStart: string;
    headingAccent: string;
    headingRest: string;
    subtitle: string;
    cvCardTitle: string;
    cvCardText: string;
    downloadPdf: string;
    downloadDocx: string;
    formTitle: string;
    sentTitle: string;
    sentText: string;
    sendAnother: string;
    labelName: string;
    labelEmail: string;
    labelSubject: string;
    labelMessage: string;
    placeholderSubject: string;
    placeholderMessage: string;
    sending: string;
    sendMessage: string;
    privacyNote: string;
    availabilityTitle: string;
    availabilityText: string;
    availabilityPill: string;
  };
  footer: {
    socialGithub: string;
    socialLinkedin: string;
    socialEmail: string;
    socialWhatsapp: string;
    navigationTitle: string;
    footerNavAria: string;
    contactTitle: string;
    resourcesTitle: string;
    downloadCvPdf: string;
    viewGithubRepos: string;
    devlinksPrevious: string;
    rightsReserved: string;
    builtWith: string;
    builtWithLong: string;
  };
  cvPage: {
    navAria: string;
    title: string;
    subtitle: string;
    listAria: string;
    recommended: string;
    download: string;
    downloadAria: (name: string) => string;
    viewAria: (name: string) => string;
    files: {
      ptPdfName: string;
      ptPdfDescription: string;
      ptDocxName: string;
      ptDocxDescription: string;
      enPdfName: string;
      enPdfDescription: string;
      enDocxName: string;
      enDocxDescription: string;
    };
    atsTitle: string;
    atsBullets: string[];
    backToPortfolio: string;
  };
  commandPalette: {
    sections: Array<{ id: string; title: string; description: string; keywords: string[] }>;
    categoryLabels: Record<string, string>;
    skillLevel: (level: number, years: number) => string;
    cvDescription: string;
    paletteAria: string;
    placeholder: string;
    searchAria: string;
    closePalette: string;
    noResultsFor: string;
    tryTerms: string;
    browseHint: string;
    itemsCount: (count: number) => string;
    resultsAria: string;
    hintNavigate: string;
    hintSelect: string;
    hintClose: string;
    hintToggle: string;
  };
}

const ptBR: Dictionary = {
  skipLink: "Pular para o conteúdo principal",
  languageSwitcher: {
    label: "Idioma",
    pt: "PT",
    en: "EN",
    ptAria: "Português (Brasil)",
    enAria: "English",
  },
  nav: {
    home: "Início",
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    skills: "Habilidades",
    certifications: "Certificações",
    contact: "Contato",
  },
  header: {
    available: "Disponível para oportunidades",
    bannerDetail: "Início imediato | Remoto (Brasil) | CLT/PJ",
    talkToMe: "Falar comigo",
    quickActions: "Ações rápidas",
    mainNav: "Navegação principal",
    brandAria: "Gabriel Ulick Dalla Bernardina - Início",
    themeCurrent: (label) => `Tema atual: ${label}. Clique para alterar.`,
    themeDark: "Escuro",
    themeLight: "Claro",
    themeSystem: "Sistema",
    downloadCV: "Baixar CV",
    downloadCVPdfAria: "Baixar CV em PDF",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    mobileMenu: "Menu mobile",
  },
  hero: {
    greetingMorning: "Bom dia",
    greetingAfternoon: "Boa tarde",
    greetingEvening: "Boa noite",
    eyebrow: "Engenharia de Software Fullstack",
    introLead: "3+ anos entregando sistemas fullstack de ponta a ponta.",
    introBackend: "Java 21, Spring Boot 3, Spring Modulith, RabbitMQ, PostgreSQL/SQL Server.",
    introFrontend: "React 18, Next.js 15 (App Router, Server Components), Angular 18, TypeScript, Tailwind.",
    introCloud: "Docker, AWS, GitHub Actions, Vercel.",
    introNowLabel: "Agora:",
    introNow: "especialização em IA aplicada — agentes de IA e integração de LLMs via APIs; estudos em RAG, LangGraph e MCP.",
    techStackAria: "Stack tecnológico completo",
    aiCategoryLabel: "IA Aplicada (estudos)",
    downloadCvAts: "Baixar CV (ATS)",
    exploreProjects: "Explorar projetos",
    getInTouch: "Entrar em contato",
    socialsAria: "Redes sociais",
    statsAria: "Resumo profissional",
    statYears: "anos de experiência",
    statProjects: "projetos",
    statCertifications: "certificações",
    portraitAlt: "Retrato de Gabriel Ulick Dalla Bernardina",
    profileIndex: "01 / PERFIL",
    profileTag: "PERFIL · GU.",
    nowLabel: "AGORA",
    country: "Brasil",
    scrollCue: "Conheça meu trabalho",
  },
  about: {
    badge: "Sobre Mim",
    headingStart: "Desenvolvedor Fullstack com foco em",
    headingAccent1: "qualidade de código",
    headingMiddle: "e",
    headingAccent2: "impacto mensurável",
    highlights: [
      {
        title: "Backend Engineering",
        description: "Java 21, Spring Boot 3, Spring Modulith, RabbitMQ, PostgreSQL/SQL Server, Hibernate/JPA, JWT/OAuth, Swagger/OpenAPI. Arquitetura modular, mensageria assíncrona, observabilidade, testes JUnit/Mockito.",
      },
      {
        title: "Frontend Engineering",
        description: "React 18, Next.js 15 (App Router, Server Components, ISR), Angular 18, TypeScript, Tailwind CSS, Framer Motion. Performance (Core Web Vitals), SEO, DX, component libraries, state management (NgRx, React Context).",
      },
      {
        title: "Data & Cloud-Native",
        description: "PostgreSQL (advanced indexing, partitioning), Redis, Docker, Docker Compose, AWS (Lambda, CloudWatch, S3, EC2), GitHub Actions CI/CD, Vercel, Nginx, Linux/Shell. Deploy automatizado, pipelines -40% tempo.",
      },
      {
        title: "IA Aplicada (em especialização)",
        description: "Agentes de IA e code assistants no fluxo diário de desenvolvimento; integração de LLMs via APIs. Estudos em andamento: RAG (LangChain, LlamaIndex), embeddings, vector DBs (Pinecone, Chroma, pgvector), agentes com LangGraph, MCP e avaliação (RAGAS, PromptFoo).",
      },
    ],
    educationTitle: "Formação Acadêmica",
    gradeLabel: "Nota",
    present: "Presente",
    languagesTitle: "Idiomas",
    metricsTitle: "Resultados Mensuráveis",
    metrics: [
      { label: "Otimização de Consultas", description: "Endpoints de listagem Spring Boot otimizados com projeções JPA e indexação (Basis)" },
      { label: "Tempo de Deploy", description: "Pipelines Docker + GitHub Actions CI/CD (SIAD)" },
      { label: "Captação de Leads", description: "Landing page Next.js com foco em performance e SEO (SIAD)" },
      { label: "Erros de Integração", description: "Integrações entre sistemas com tratamento de erros e retentativas (SIAD)" },
      { label: "Mobile Offline-First", description: "App de vendas offline-first com SQLite local e sincronização com a API (SIAD)" },
      { label: "Nota do TCC", description: "E-commerce fullstack: Next.js + Spring Boot + PostgreSQL + Stripe + Docker (IFES)" },
    ],
    focusTitle: "Foco Atual de Estudos",
    focusChips: ["RAG", "LangChain", "Agentes de IA", "MCP", "Engenharia de Prompts", "LLMs", "Embeddings", "Vector Search", "LLMOps"],
  },
  experience: {
    badge: "Experiência Profissional",
    headingAccent: "3+ anos",
    headingRest: "construindo sistemas escaláveis",
    subtitle: "De estagiário a desenvolvedor júnior, entregando valor em setor público, SaaS, e-commerce e mobile.",
    technologiesAria: "Tecnologias utilizadas",
    more: (count) => `+${count} mais`,
    keyContributions: "Principais Contribuições",
    impactMetrics: "Métricas de Impacto",
    projectMedia: "Mídia do Projeto",
    viewDetails: "Ver detalhes",
    hideDetails: "Recolher detalhes",
  },
  projects: {
    badge: "Projetos",
    headingCount: (count) => `${count} projetos`,
    headingRest: "entregues em produção e estudo",
    subtitle: "De e-commerce completo a agentes de IA, passando por mobile offline-first e automações.",
    filterLabel: "Filtrar projetos por categoria",
    inProgress: "Em andamento",
    technologiesAria: "Tecnologias",
    techStackAria: "Stack tecnológico",
    viewDetails: "Ver detalhes",
    collapse: "Recolher",
    empty: "Nenhum projeto encontrado nesta categoria.",
    coverAria: (title) => `${title} — capa editorial do projeto`,
    coverKicker: "ARQUIVO",
    coverSignature: "GABRIEL ULICK · PROJETOS",
    closeDetails: "Fechar detalhes do projeto",
    screenshots: "Capturas de Tela",
    screenshotAlt: (title, index) => `${title} - captura ${index}`,
    viewCode: "Ver código no GitHub",
    viewDemo: "Ver demonstração",
    fullCaseStudy: "Case study completo",
  },
  projectDetail: {
    backToProjects: "Voltar para projetos",
    backToAllProjects: "Voltar para todos os projetos",
    impactMetrics: "Métricas de Impacto",
    screenshots: "Capturas de Tela",
    projectLinks: "Links do Projeto",
  },
  skills: {
    badge: "Habilidades Técnicas",
    headingAccent: "Tecnologias",
    headingRest: "com que trabalho e estudo",
    subtitle: "Proficiência em escala 1–5, com anos de experiência e projetos relacionados. Os itens de IA estão em especialização em andamento.",
    searchPlaceholder: "Filtrar habilidades...",
    searchAria: "Filtrar habilidades por nome",
    clearFilter: "Limpar filtro",
    collapseAll: "Recolher todos",
    expandAll: "Expandir todos",
    resultsCount: (count) => `${count} ${count === 1 ? "habilidade encontrada" : "habilidades encontradas"}`,
    statTechnologies: "Tecnologias",
    statTechnologiesSub: "Trabalho e estudo",
    statAvgProficiency: "Proficiência Média",
    statAvgProficiencySub: "Escala 1–5",
    statCategories: "Categorias",
    statCategoriesSub: "Áreas de especialização",
    statRelatedProjects: "Projetos Relacionados",
    statRelatedProjectsSub: "Cross-referenciados",
    technologiesCount: (count) => `${count} tecnologias`,
    studyingBadge: "em especialização",
    years: (years) => (years === 1 ? "1 ano" : `${years.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} anos`),
    more: (count) => `+${count} mais`,
    noneFound: (query) => `Nenhuma habilidade encontrada para “${query}”.`,
    scaleTitle: "Escala de Proficiência",
    levelNames: ["Iniciante", "Júnior", "Pleno", "Sênior", "Especialista"],
  },
  certifications: {
    badge: "Certificações e Estudos",
    headingCount: (count) => `${count}+ certificações`,
    headingRest: "verificadas + estudos contínuos",
    subtitle: "Compromisso com aprendizado contínuo e validação de competências técnicas.",
    filterAria: "Filtrar certificações",
    filterAll: "Todas",
    filterFeatured: "Destaque",
    filterInProgress: "Em andamento",
    categoryLabels: {
      testing: "Testes",
      messaging: "Mensageria",
      devops: "DevOps & Cloud",
      backend: "Backend",
      mobile: "Mobile",
      ai: "IA/ML",
    },
    featuredBadge: "Destaque",
    featuredTitle: "Certificação em destaque",
    inProgressBadge: "Em andamento",
    viewCredential: "Ver credencial",
    empty: "Nenhuma certificação encontrada com este filtro.",
    ongoingTitle: "Estudos Contínuos Atuais",
    ongoingSubtitle: "Mantendo-me atualizado com as tecnologias mais relevantes para desenvolvimento moderno e IA aplicada.",
  },
  contact: {
    validation: {
      nameMin: "Nome deve ter pelo menos 2 caracteres",
      emailInvalid: "E-mail inválido",
      subjectMin: "Assunto deve ter pelo menos 5 caracteres",
      messageMin: "Mensagem deve ter pelo menos 20 caracteres",
    },
    toastSuccess: "Mensagem enviada com sucesso!",
    toastSuccessDescription: "Responderei o mais breve possível.",
    toastError: "Erro ao enviar mensagem",
    toastErrorDescription: "Tente novamente ou entre em contato diretamente por e-mail/WhatsApp.",
    emailReply: "Respondo em até 24h úteis",
    whatsappFastest: "Resposta mais rápida",
    whatsappPrefill: "Olá, vim pelo seu portfólio 😊",
    locationLabel: "Localização",
    remoteAvailable: "Disponível para trabalho remoto",
    githubDescription: "Código aberto e projetos",
    badge: "Entre em Contato",
    headingStart: "Vamos",
    headingAccent: "conversar",
    headingRest: "sobre seu próximo projeto",
    subtitle: "Estou aberto a novas oportunidades, colaborações e desafios técnicos interessantes.",
    cvCardTitle: "Baixar Currículo",
    cvCardText: "Versão otimizada para ATS (Sistema de Rastreamento de Candidatos), em PDF e DOCX.",
    downloadPdf: "Baixar PDF (ATS)",
    downloadDocx: "Baixar DOCX",
    formTitle: "Enviar Mensagem Direta",
    sentTitle: "Mensagem Enviada!",
    sentText: "Obrigado por entrar em contato. Responderei o mais breve possível.",
    sendAnother: "Enviar outra mensagem",
    labelName: "Nome completo *",
    labelEmail: "E-mail *",
    labelSubject: "Assunto *",
    labelMessage: "Mensagem *",
    placeholderSubject: "Oportunidade de trabalho / Colaboração / Dúvida técnica",
    placeholderMessage: "Conte-me sobre sua oportunidade, projeto ou dúvida...",
    sending: "Enviando...",
    sendMessage: "Enviar Mensagem",
    privacyNote: "Ao enviar, você concorda com o processamento dos seus dados para fins de contato.",
    availabilityTitle: "Disponibilidade Atual",
    availabilityText: "Atualmente atuando como Desenvolvedor de Software Júnior na Basis Tecnologia, mas sempre aberto a conversar sobre oportunidades alinhadas com meus objetivos de crescimento em Java/Spring Boot, qualidade de código e IA aplicada.",
    availabilityPill: "Aberto a conversas e networking",
  },
  footer: {
    socialGithub: "Ver repositórios no GitHub",
    socialLinkedin: "Conectar no LinkedIn",
    socialEmail: "Enviar e-mail",
    socialWhatsapp: "Chamar no WhatsApp",
    navigationTitle: "Navegação",
    footerNavAria: "Links de navegação do rodapé",
    contactTitle: "Contato",
    resourcesTitle: "Recursos",
    downloadCvPdf: "Baixar CV (PDF)",
    viewGithubRepos: "Ver repositórios no GitHub",
    devlinksPrevious: "DevLinks (versão anterior)",
    rightsReserved: "Todos os direitos reservados.",
    builtWith: "Feito com Next.js 15",
    builtWithLong: "Desenvolvido com Next.js 15, TypeScript, Tailwind CSS v4 e Framer Motion. Hospedado na Vercel.",
  },
  cvPage: {
    navAria: "Navegação CV",
    title: "Download do Currículo",
    subtitle: "Versões otimizadas para ATS (Sistema de Rastreamento de Candidatos) em português e inglês, disponíveis em PDF e DOCX.",
    listAria: "Arquivos de currículo disponíveis para download",
    recommended: "Recomendado",
    download: "Baixar",
    downloadAria: (name) => `Baixar ${name}`,
    viewAria: (name) => `Visualizar ${name} no navegador`,
    files: {
      ptPdfName: "CV ATS - Português (PDF)",
      ptPdfDescription: "Otimizado para sistemas de rastreamento de candidatos (ATS). Formato PDF, 2 páginas.",
      ptDocxName: "CV ATS - Português (DOCX)",
      ptDocxDescription: "Versão editável em Microsoft Word. Formato DOCX, 2 páginas.",
      enPdfName: "CV ATS - English (EN-US) (PDF)",
      enPdfDescription: "Optimized for applicant tracking systems (ATS). PDF format, 2 pages.",
      enDocxName: "CV ATS - English (EN-US) (DOCX)",
      enDocxDescription: "Editable Microsoft Word version. DOCX format, 2 pages.",
    },
    atsTitle: "O que torna este CV otimizado para ATS",
    atsBullets: [
      "Formatação limpa sem colunas, tabelas ou gráficos que confundem parsers",
      "Palavras-chave técnicas alinhadas com vagas de Fullstack/Java/Spring Boot/React",
      "Seções padronizadas: Resumo, Experiência, Habilidades, Projetos, Educação, Certificações",
      "Métricas quantificáveis em cada experiência (ex: -40% deploy time, +35% leads)",
      "Fontes padrão do sistema (Inter) para renderização consistente",
      "Disponível em português e inglês, em PDF para envio e em DOCX editável",
    ],
    backToPortfolio: "Voltar ao Portfólio",
  },
  commandPalette: {
    sections: [
      { id: "hero", title: "Início", description: "Hero section com stack completo", keywords: ["inicio", "home", "hero", "apresentacao", "presentation"] },
      { id: "about", title: "Sobre Mim", description: "Highlights técnicos, formação, métricas", keywords: ["sobre", "about", "bio", "formacao", "metricas", "education", "metrics"] },
      { id: "experience", title: "Experiência", description: "Timeline: Basis, SIAD, Escopo, Top Brands, Vulpe", keywords: ["experiencia", "trabalho", "carreira", "basis", "siad", "experience", "career", "work"] },
      { id: "projects", title: "Projetos", description: "15 projetos fullstack, mobile, IA", keywords: ["projetos", "projects", "portfolio", "cases"] },
      { id: "skills", title: "Habilidades", description: "71+ tecnologias organizadas por categoria", keywords: ["habilidades", "skills", "tecnologias", "stack", "technologies"] },
      { id: "certifications", title: "Certificações", description: "8+ certificações verificadas + estudos contínuos", keywords: ["certificacoes", "certificados", "cursos", "udemy", "certifications", "courses"] },
      { id: "contact", title: "Contato", description: "Email, WhatsApp, LinkedIn, GitHub, formulário", keywords: ["contato", "contact", "email", "whatsapp", "linkedin"] },
    ],
    categoryLabels: {
      projects: "Projetos",
      skills: "Habilidades",
      certifications: "Certificações",
      experience: "Experiência",
      sections: "Seções",
      links: "Links",
    },
    skillLevel: (level, years) => `Nível ${level}/5 • ${years} anos`,
    cvDescription: "Download currículo otimizado para ATS",
    paletteAria: "Paleta de comandos",
    placeholder: "Digite para buscar projetos, skills, seções... (⌘K para fechar)",
    searchAria: "Buscar comandos",
    closePalette: "Fechar paleta",
    noResultsFor: "Nenhum resultado para",
    tryTerms: "Tente termos como:",
    browseHint: "Digite para buscar ou navegue pelas categorias abaixo",
    itemsCount: (count) => `${count} itens`,
    resultsAria: "Resultados da busca",
    hintNavigate: "Navegar",
    hintSelect: "Selecionar",
    hintClose: "Fechar",
    hintToggle: "Abrir/Fechar",
  },
};

const en: Dictionary = {
  skipLink: "Skip to main content",
  languageSwitcher: {
    label: "Language",
    pt: "PT",
    en: "EN",
    ptAria: "Português (Brasil)",
    enAria: "English",
  },
  nav: {
    home: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    certifications: "Certifications",
    contact: "Contact",
  },
  header: {
    available: "Available for opportunities",
    bannerDetail: "Immediate start | Remote (Brazil) | CLT/PJ",
    talkToMe: "Talk to me",
    quickActions: "Quick actions",
    mainNav: "Main navigation",
    brandAria: "Gabriel Ulick Dalla Bernardina - Home",
    themeCurrent: (label) => `Current theme: ${label}. Click to change.`,
    themeDark: "Dark",
    themeLight: "Light",
    themeSystem: "System",
    downloadCV: "Download CV",
    downloadCVPdfAria: "Download CV as PDF",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileMenu: "Mobile menu",
  },
  hero: {
    greetingMorning: "Good morning",
    greetingAfternoon: "Good afternoon",
    greetingEvening: "Good evening",
    eyebrow: "Fullstack Software Engineering",
    introLead: "3+ years delivering end-to-end fullstack systems.",
    introBackend: "Java 21, Spring Boot 3, Spring Modulith, RabbitMQ, PostgreSQL/SQL Server.",
    introFrontend: "React 18, Next.js 15 (App Router, Server Components), Angular 18, TypeScript, Tailwind.",
    introCloud: "Docker, AWS, GitHub Actions, Vercel.",
    introNowLabel: "Now:",
    introNow: "specializing in applied AI — AI agents and LLM integration via APIs; ongoing studies in RAG, LangGraph, and MCP.",
    techStackAria: "Full tech stack",
    aiCategoryLabel: "Applied AI (studies)",
    downloadCvAts: "Download CV (ATS)",
    exploreProjects: "Explore projects",
    getInTouch: "Get in touch",
    socialsAria: "Social links",
    statsAria: "Professional summary",
    statYears: "years of experience",
    statProjects: "projects",
    statCertifications: "certifications",
    portraitAlt: "Portrait of Gabriel Ulick Dalla Bernardina",
    profileIndex: "01 / PROFILE",
    profileTag: "PROFILE · GU.",
    nowLabel: "NOW",
    country: "Brazil",
    scrollCue: "See my work",
  },
  about: {
    badge: "About Me",
    headingStart: "Fullstack Developer focused on",
    headingAccent1: "code quality",
    headingMiddle: "and",
    headingAccent2: "measurable impact",
    highlights: [
      {
        title: "Backend Engineering",
        description: "Java 21, Spring Boot 3, Spring Modulith, RabbitMQ, PostgreSQL/SQL Server, Hibernate/JPA, JWT/OAuth, Swagger/OpenAPI. Modular architecture, asynchronous messaging, observability, JUnit/Mockito testing.",
      },
      {
        title: "Frontend Engineering",
        description: "React 18, Next.js 15 (App Router, Server Components, ISR), Angular 18, TypeScript, Tailwind CSS, Framer Motion. Performance (Core Web Vitals), SEO, DX, component libraries, state management (NgRx, React Context).",
      },
      {
        title: "Data & Cloud-Native",
        description: "PostgreSQL (advanced indexing, partitioning), Redis, Docker, Docker Compose, AWS (Lambda, CloudWatch, S3, EC2), GitHub Actions CI/CD, Vercel, Nginx, Linux/Shell. Automated deploys, pipelines with -40% time.",
      },
      {
        title: "Applied AI (specializing)",
        description: "AI agents and code assistants in the daily development workflow; LLM integration via APIs. Ongoing studies: RAG (LangChain, LlamaIndex), embeddings, vector DBs (Pinecone, Chroma, pgvector), LangGraph agents, MCP, and evaluation (RAGAS, PromptFoo).",
      },
    ],
    educationTitle: "Education",
    gradeLabel: "Grade",
    present: "Present",
    languagesTitle: "Languages",
    metricsTitle: "Measurable Results",
    metrics: [
      { label: "Query Optimization", description: "Spring Boot listing endpoints optimized with JPA projections and indexing (Basis)" },
      { label: "Deploy Time", description: "Docker + GitHub Actions CI/CD pipelines (SIAD)" },
      { label: "Lead Generation", description: "Next.js landing page focused on performance and SEO (SIAD)" },
      { label: "Integration Errors", description: "System integrations with error handling and retries (SIAD)" },
      { label: "Mobile Offline-First", description: "Offline-first sales app with local SQLite and API synchronization (SIAD)" },
      { label: "Capstone Grade", description: "Fullstack e-commerce: Next.js + Spring Boot + PostgreSQL + Stripe + Docker (IFES)" },
    ],
    focusTitle: "Current Study Focus",
    focusChips: ["RAG", "LangChain", "AI Agents", "MCP", "Prompt Engineering", "LLMs", "Embeddings", "Vector Search", "LLMOps"],
  },
  experience: {
    badge: "Professional Experience",
    headingAccent: "3+ years",
    headingRest: "building scalable systems",
    subtitle: "From intern to junior developer, delivering value across public sector, SaaS, e-commerce, and mobile.",
    technologiesAria: "Technologies used",
    more: (count) => `+${count} more`,
    keyContributions: "Key Contributions",
    impactMetrics: "Impact Metrics",
    projectMedia: "Project Media",
    viewDetails: "View details",
    hideDetails: "Hide details",
  },
  projects: {
    badge: "Projects",
    headingCount: (count) => `${count} projects`,
    headingRest: "delivered in production and study",
    subtitle: "From a complete e-commerce platform to AI agents, including offline-first mobile and automations.",
    filterLabel: "Filter projects by category",
    inProgress: "In progress",
    technologiesAria: "Technologies",
    techStackAria: "Tech stack",
    viewDetails: "View details",
    collapse: "Collapse",
    empty: "No projects found in this category.",
    coverAria: (title) => `${title} — editorial project cover`,
    coverKicker: "ARCHIVE",
    coverSignature: "GABRIEL ULICK · PROJECTS",
    closeDetails: "Close project details",
    screenshots: "Screenshots",
    screenshotAlt: (title, index) => `${title} - screenshot ${index}`,
    viewCode: "View code on GitHub",
    viewDemo: "View demo",
    fullCaseStudy: "Full case study",
  },
  projectDetail: {
    backToProjects: "Back to projects",
    backToAllProjects: "Back to all projects",
    impactMetrics: "Impact Metrics",
    screenshots: "Screenshots",
    projectLinks: "Project Links",
  },
  skills: {
    badge: "Technical Skills",
    headingAccent: "Technologies",
    headingRest: "I work and study with",
    subtitle: "Proficiency on a 1–5 scale, with years of experience and related projects. AI items are an ongoing specialization.",
    searchPlaceholder: "Filter skills...",
    searchAria: "Filter skills by name",
    clearFilter: "Clear filter",
    collapseAll: "Collapse all",
    expandAll: "Expand all",
    resultsCount: (count) => `${count} ${count === 1 ? "skill found" : "skills found"}`,
    statTechnologies: "Technologies",
    statTechnologiesSub: "Work & study",
    statAvgProficiency: "Average Proficiency",
    statAvgProficiencySub: "1–5 scale",
    statCategories: "Categories",
    statCategoriesSub: "Areas of specialization",
    statRelatedProjects: "Related Projects",
    statRelatedProjectsSub: "Cross-referenced",
    technologiesCount: (count) => `${count} technologies`,
    studyingBadge: "specializing",
    years: (years) => (years === 1 ? "1 year" : `${years.toLocaleString("en-US", { maximumFractionDigits: 1 })} years`),
    more: (count) => `+${count} more`,
    noneFound: (query) => `No skills found for “${query}”.`,
    scaleTitle: "Proficiency Scale",
    levelNames: ["Beginner", "Junior", "Mid-level", "Senior", "Specialist"],
  },
  certifications: {
    badge: "Certifications & Studies",
    headingCount: (count) => `${count}+ certifications`,
    headingRest: "verified + ongoing studies",
    subtitle: "Commitment to continuous learning and validation of technical skills.",
    filterAria: "Filter certifications",
    filterAll: "All",
    filterFeatured: "Featured",
    filterInProgress: "In progress",
    categoryLabels: {
      testing: "Testing",
      messaging: "Messaging",
      devops: "DevOps & Cloud",
      backend: "Backend",
      mobile: "Mobile",
      ai: "AI/ML",
    },
    featuredBadge: "Featured",
    featuredTitle: "Featured certification",
    inProgressBadge: "In progress",
    viewCredential: "View credential",
    empty: "No certifications found with this filter.",
    ongoingTitle: "Current Ongoing Studies",
    ongoingSubtitle: "Staying up to date with the most relevant technologies for modern development and applied AI.",
  },
  contact: {
    validation: {
      nameMin: "Name must be at least 2 characters",
      emailInvalid: "Invalid email",
      subjectMin: "Subject must be at least 5 characters",
      messageMin: "Message must be at least 20 characters",
    },
    toastSuccess: "Message sent successfully!",
    toastSuccessDescription: "I'll get back to you as soon as possible.",
    toastError: "Error sending message",
    toastErrorDescription: "Please try again or contact me directly by email/WhatsApp.",
    emailReply: "I reply within 24 business hours",
    whatsappFastest: "Fastest response",
    whatsappPrefill: "Hi, I found you through your portfolio 😊",
    locationLabel: "Location",
    remoteAvailable: "Available for remote work",
    githubDescription: "Open source and projects",
    badge: "Get in Touch",
    headingStart: "Let's",
    headingAccent: "talk",
    headingRest: "about your next project",
    subtitle: "I'm open to new opportunities, collaborations, and interesting technical challenges.",
    cvCardTitle: "Download CV",
    cvCardText: "ATS-optimized version (Applicant Tracking System), in PDF and DOCX.",
    downloadPdf: "Download PDF (ATS)",
    downloadDocx: "Download DOCX",
    formTitle: "Send a Direct Message",
    sentTitle: "Message Sent!",
    sentText: "Thanks for reaching out. I'll get back to you as soon as possible.",
    sendAnother: "Send another message",
    labelName: "Full name *",
    labelEmail: "Email *",
    labelSubject: "Subject *",
    labelMessage: "Message *",
    placeholderSubject: "Job opportunity / Collaboration / Technical question",
    placeholderMessage: "Tell me about your opportunity, project, or question...",
    sending: "Sending...",
    sendMessage: "Send Message",
    privacyNote: "By submitting, you agree to the processing of your data for contact purposes.",
    availabilityTitle: "Current Availability",
    availabilityText: "Currently working as a Junior Software Developer at Basis Tecnologia, but always open to talking about opportunities aligned with my growth goals in Java/Spring Boot, code quality, and applied AI.",
    availabilityPill: "Open to conversations and networking",
  },
  footer: {
    socialGithub: "View GitHub repositories",
    socialLinkedin: "Connect on LinkedIn",
    socialEmail: "Send email",
    socialWhatsapp: "Message on WhatsApp",
    navigationTitle: "Navigation",
    footerNavAria: "Footer navigation links",
    contactTitle: "Contact",
    resourcesTitle: "Resources",
    downloadCvPdf: "Download CV (PDF)",
    viewGithubRepos: "View GitHub repositories",
    devlinksPrevious: "DevLinks (previous version)",
    rightsReserved: "All rights reserved.",
    builtWith: "Built with Next.js 15",
    builtWithLong: "Built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion. Hosted on Vercel.",
  },
  cvPage: {
    navAria: "CV navigation",
    title: "CV Download",
    subtitle: "ATS-optimized versions (Applicant Tracking System) in Portuguese and English, available in PDF and DOCX.",
    listAria: "CV files available for download",
    recommended: "Recommended",
    download: "Download",
    downloadAria: (name) => `Download ${name}`,
    viewAria: (name) => `View ${name} in browser`,
    files: {
      ptPdfName: "ATS CV - Portuguese (PDF)",
      ptPdfDescription: "Optimized for applicant tracking systems (ATS). PDF format, 2 pages.",
      ptDocxName: "ATS CV - Portuguese (DOCX)",
      ptDocxDescription: "Editable Microsoft Word version. DOCX format, 2 pages.",
      enPdfName: "ATS CV - English (EN-US) (PDF)",
      enPdfDescription: "Optimized for applicant tracking systems (ATS). PDF format, 2 pages.",
      enDocxName: "ATS CV - English (EN-US) (DOCX)",
      enDocxDescription: "Editable Microsoft Word version. DOCX format, 2 pages.",
    },
    atsTitle: "What makes this CV ATS-optimized",
    atsBullets: [
      "Clean formatting with no columns, tables, or graphics that confuse parsers",
      "Technical keywords aligned with Fullstack/Java/Spring Boot/React roles",
      "Standard sections: Summary, Experience, Skills, Projects, Education, Certifications",
      "Quantifiable metrics in every experience (e.g., -40% deploy time, +35% leads)",
      "Standard system fonts (Inter) for consistent rendering",
      "Available in Portuguese and English, in PDF for sending and editable DOCX",
    ],
    backToPortfolio: "Back to Portfolio",
  },
  commandPalette: {
    sections: [
      { id: "hero", title: "Home", description: "Hero section with full stack", keywords: ["inicio", "home", "hero", "apresentacao", "presentation"] },
      { id: "about", title: "About Me", description: "Technical highlights, education, metrics", keywords: ["sobre", "about", "bio", "formacao", "metricas", "education", "metrics"] },
      { id: "experience", title: "Experience", description: "Timeline: Basis, SIAD, Escopo, Top Brands, Vulpe", keywords: ["experiencia", "trabalho", "carreira", "basis", "siad", "experience", "career", "work"] },
      { id: "projects", title: "Projects", description: "15 fullstack, mobile, and AI projects", keywords: ["projetos", "projects", "portfolio", "cases"] },
      { id: "skills", title: "Skills", description: "71+ technologies organized by category", keywords: ["habilidades", "skills", "tecnologias", "stack", "technologies"] },
      { id: "certifications", title: "Certifications", description: "8+ verified certifications + ongoing studies", keywords: ["certificacoes", "certificados", "cursos", "udemy", "certifications", "courses"] },
      { id: "contact", title: "Contact", description: "Email, WhatsApp, LinkedIn, GitHub, form", keywords: ["contato", "contact", "email", "whatsapp", "linkedin"] },
    ],
    categoryLabels: {
      projects: "Projects",
      skills: "Skills",
      certifications: "Certifications",
      experience: "Experience",
      sections: "Sections",
      links: "Links",
    },
    skillLevel: (level, years) => `Level ${level}/5 • ${years} ${years === 1 ? "year" : "years"}`,
    cvDescription: "Download ATS-optimized CV",
    paletteAria: "Command palette",
    placeholder: "Type to search projects, skills, sections... (⌘K to close)",
    searchAria: "Search commands",
    closePalette: "Close palette",
    noResultsFor: "No results for",
    tryTerms: "Try terms like:",
    browseHint: "Type to search or browse the categories below",
    itemsCount: (count) => `${count} items`,
    resultsAria: "Search results",
    hintNavigate: "Navigate",
    hintSelect: "Select",
    hintClose: "Close",
    hintToggle: "Open/Close",
  },
};

export const dictionaries: Record<Language, Dictionary> = {
  "pt-BR": ptBR,
  en,
};
