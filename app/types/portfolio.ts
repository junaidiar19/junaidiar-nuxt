export type Locale = 'id' | 'en'

export interface Localized<T> {
  id: T
  en: T
}

export interface ContactInfo {
  whatsapp: string
  whatsappUrl: string
  email: string
  linkedin: string
  instagram: string
  github: string
}

export interface ExperienceRole {
  title: string
  period: Localized<string>
  points: Localized<string[]>
}

export interface Experience {
  company: string
  companyDesc?: Localized<string>
  period: Localized<string>
  location?: Localized<string>
  logo: string
  roles: ExperienceRole[]
}

export interface Award {
  title: Localized<string>
  issuer: string
  year: string
}

export interface Project {
  title: string
  tag: string
  featured?: boolean
  date?: string
  year?: string
  stack?: string[]
  url: string
  image: string
  images?: string[]
  problem: Localized<string>
  solution: Localized<string>
  impact: Localized<string[]>
}

export interface Activity {
  image: string
  title: Localized<string>
}

export interface Book {
  title: string
  author: string
  color: string
  category: string
}

export interface HeroSlide {
  title: string
  desc: string
  accent: string
  suffix?: string
}

export interface NavItem {
  to: '/' | '/about' | '/projects' | '/tools' | '/articles' | '/contact'
  label: string
}

export interface ExpertisePillar {
  title: string
  description: string
  tags?: string[]
}

export interface TranslationSchema {
  seo: {
    title: string
    description: string
    ogDescription: string
  }
  nav: {
    items: NavItem[]
    hireMe: string
    langId: string
    langEn: string
    toggleMenu: string
  }
  hero: {
    available: string
    greeting: string
    slides: HeroSlide[]
    intro: string
    ctaWork: string
    ctaPortfolio: string
    stayingIn: string
    yearsExperience: string
    projectsCompleted: string
    badges: {
      webApp: string
      customSystem: string
      dashboard: string
    }
    hubs: {
      showcase: { title: string; desc: string }
      tools: { title: string; desc: string }
      articles: { title: string; desc: string }
    }
  }
  journey: {
    badge: string
    titlePrefix: string
    titleHighlight: string
    coreTag: string
    pillars: {
      backend: { title: string; desc: string }
      architecture: { title: string; desc: string }
      fullstack: { title: string; desc: string }
    }
    paragraph1: string
    paragraph2: string
    quote: string
    readMore: string
  }
  expertise: {
    badge: string
    title: string
    subtitle: string
    yearsLabel: string
    projectsLabel: string
    backend: ExpertisePillar
    architecture: ExpertisePillar
    frontend: ExpertisePillar
    leadership: ExpertisePillar
  }
  aiWorkflow: {
    badge: string
    titlePrefix: string
    titleHighlight: string
    titleSuffix: string
    subtitle: string
    cards: {
      productivity: { title: string; desc: string }
      cleanCode: { title: string; desc: string }
      fastLearner: { title: string; desc: string }
    }
    principlesBadge: string
    principlesQuote: string
    pillars: {
      security: { title: string; desc: string }
      bestPractice: { title: string; desc: string }
      optimization: { title: string; desc: string }
    }
    footerNote: string
  }
  activities: {
    badge: string
    title: string
    subtitle: string
    hoverHint: string
    prevAria: string
    nextAria: string
  }
  experiences: {
    badge: string
    title: string
    subtitle: string
    presentLabel: string
    awardsBadge: string
  }
  projects: {
    badge: string
    title: string
    challengeLabel: string
    solutionLabel: string
    impactLabel: string
    visitLabel: string
    viewAll: string
    viewDetails: string
    closeLabel: string
  }
  bookshelf: {
    badge: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    continuousLearning: string
  }
  cta: {
    badge: string
    title: string
    subtitle: string
    emailMe: string
    whatsappMe: string
    contactPage: string
  }
  footer: {
    tagline: string
    rightsReserved: string
    craftedWith: string
  }
  floatingCta: {
    kicker: string
    label: string
  }
  homeArticles: {
    badge: string
    title: string
    subtitle: string
    readAll: string
    readArticle: string
  }
  aboutPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    title: string
    subtitle: string
    locationLabel: string
    locationValue: string
    focusLabel: string
    focusValue: string
    photoPrimaryCaption: string
    photoSecondaryCaption: string
    storyHeading: string
    storyParagraphs: string[]
    ctaProjects: string
    ctaContact: string
    techStackBadge: string
    techStackTitle: string
    techStackSubtitle: string
  }
  projectsPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    title: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    allFilter: string
    statsProjectsLabel: string
    statsCategoriesLabel: string
    terminalStatus: string
    featuredTitle: string
    featuredBadge: string
    archiveTitle: string
    searchPlaceholder: string
    allYears: string
    sortNewest: string
    sortOldest: string
    loadMore: string
    showAll: string
    showingPrefix: string
    showingOf: string
    showingSuffix: string
    noResults: string
    resetFilters: string
    prevProject: string
    nextProject: string
  }
  articlesPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    title: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    searchPlaceholder: string
    allCategories: string
    readArticle: string
    emptyState: string
    backToArticles: string
    publishedOn: string
    featuredBadge: string
    sortNewest: string
    sortOldest: string
    pageLabel: string
    ofLabel: string
    tocTitle: string
    copyLink: string
    linkCopied: string
    prevArticle: string
    nextArticle: string
  }
  toolsPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    copyBtn: string
    copied: string
    clearBtn: string
    sampleBtn: string
    tabs: {
      qr: string
      whatsapp: string
      password: string
      image: string
      wordCounter: string
      pomodoro: string
    }
    qr: {
      inputLabel: string
      placeholder: string
      styleLabel: string
      downloadPng: string
      downloadSvg: string
      emptyHint: string
    }
    whatsapp: {
      phoneLabel: string
      phonePlaceholder: string
      formattedLabel: string
      messageLabel: string
      messagePlaceholder: string
      templatesLabel: string
      previewLabel: string
      openBtn: string
      makeQrBtn: string
    }
    password: {
      lengthLabel: string
      optionsLabel: string
      uppercase: string
      lowercase: string
      numbers: string
      symbols: string
      regenerateBtn: string
      strengthLabel: string
      strengths: {
        weak: string
        medium: string
        strong: string
        veryStrong: string
      }
    }
    image: {
      dropzoneTitle: string
      dropzoneHint: string
      changeBtn: string
      qualityLabel: string
      formatLabel: string
      maxWidthLabel: string
      originalSize: string
      compressedSize: string
      savedLabel: string
      downloadBtn: string
    }
    wordCounter: {
      inputLabel: string
      placeholder: string
      words: string
      characters: string
      noSpaces: string
      sentences: string
      paragraphs: string
      readingTime: string
      speakingTime: string
      minuteUnit: string
    }
    pomodoro: {
      focusMode: string
      shortBreak: string
      longBreak: string
      startBtn: string
      pauseBtn: string
      resetBtn: string
      sessionsLabel: string
      readyHint: string
    }
  }
  contactPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    availabilityBadge: string
    locationLabel: string
    locationValue: string
    whatsappCta: string
    copyEmail: string
    copiedEmail: string
  }
}
