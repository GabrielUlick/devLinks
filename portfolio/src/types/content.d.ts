// Type declarations for JSON content files
declare module '@/content/personal' {
  export const personal: {
    name: string;
    headline: string;
    headlineEn: string;
    tagline: string;
    taglineEn: string;
    location: string;
    locationEn: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    website: string;
    devlinks: string;
    avatar: string;
    banner: string;
    bio: string;
    bioEn: string;
    currentFocus: string;
    currentFocusEn: string;
    goal: string;
    goalEn: string;
    quickStats: {
      yearsExperience: number;
      projectsCount: number;
      skillsCount: number;
      certificationsCount: number;
    };
    languages: Array<{
      name: string;
      nameEn: string;
      level: string;
      levelEn: string;
      score?: string;
    }>;
  };
  export const education: Array<{
    id: string;
    degree: string;
    degreeEn: string;
    institution: string;
    location: string;
    startDate: string;
    endDate: string | null;
    grade?: string;
    activities?: string[];
    activitiesEn?: string[];
    tcc?: {
      title: string;
      description: string;
      descriptionEn: string;
      grade: string;
      gradeEn: string;
      date: string;
    };
  }>;
}

declare module '@/content/experience/experiences' {
  const experiences: Array<{
    id: string;
    company: string;
    role: string;
    roleEn: string;
    type: string;
    typeEn: string;
    location: string;
    locationEn: string;
    startDate: string;
    endDate: string | null;
    current: boolean;
    description: string;
    descriptionEn: string;
    achievements: string[];
    achievementsEn: string[];
    metrics: Array<{
      label: string;
      labelEn: string;
      value: string;
      valueEn: string;
      context: string;
      contextEn: string;
    }>;
    skills: string[];
    skillsEn: string[];
    media: Array<{
      type: string;
      url: string;
      alt: string;
      altEn: string;
      caption: string;
      captionEn: string;
    }>;
  }>;
  export default experiences;
}

declare module '@/content/projects/projects' {
  const projects: Array<{
    id: string;
    title: string;
    titleEn: string;
    slug: string;
    status: string;
    role: string;
    roleEn: string;
    period: string;
    startDate: string;
    endDate: string | null;
    current: boolean;
    description: string;
    descriptionEn: string;
    longDescription: string;
    longDescriptionEn: string;
    stack: string[];
    metrics: Array<{
      label: string;
      labelEn: string;
      value: string;
      valueEn: string;
      context: string;
      contextEn: string;
    }>;
    links: {
      github: string;
      demo: string;
      caseStudy: string;
    };
    images: {
      hero: string;
      gallery: string[];
    };
    featured: boolean;
    category: string;
    tags: string[];
  }>;
  export default projects;
}

declare module '@/content/skills/skills' {
  const skillsData: {
    categories: Array<{
      id: string;
      name: string;
      nameEn: string;
      icon: string;
      color: string;
      skills: Array<{
        name: string;
        nameEn: string;
        level: number;
        years: number;
        projects: string[];
        studying?: boolean;
      }>;
    }>;
    proficiencyScale: Record<string, string>;
    proficiencyScaleEn: Record<string, string>;
  };
  export default skillsData;
}

declare module '@/content/certifications/certifications' {
  const certifications: Array<{
    id: string;
    name: string;
    nameEn: string;
    issuer: string;
    issuerEn: string;
    date: string;
    url: string;
    skills: string[];
    skillsEn: string[];
    category: string;
    featured: boolean;
    inProgress?: boolean;
  }>;
  export default certifications;
}
