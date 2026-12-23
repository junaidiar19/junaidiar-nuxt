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
  url: string
  image: string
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
    subtitle: string
    allFilter: string
  }
  articlesPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    title: string
    subtitle: string
    searchPlaceholder: string
    allCategories: string
    readArticle: string
    emptyState: string
    backToArticles: string
    publishedOn: string
  }
  toolsPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    title: string
    subtitle: string
    tabs: {
      json: string
      jwt: string
      caseConverter: string
    }
    json: {
      inputLabel: string
      outputLabel: string
      formatBtn: string
      minifyBtn: string
      copyBtn: string
      copied: string
      sampleBtn: string
      clearBtn: string
    }
    jwt: {
      inputLabel: string
      placeholder: string
      headerLabel: string
      payloadLabel: string
      sampleBtn: string
    }
    caseConverter: {
      inputLabel: string
      placeholder: string
      slugLabel: string
      snakeLabel: string
      camelLabel: string
      copyBtn: string
    }
  }
  contactPage: {
    seoTitle: string
    seoDescription: string
    badge: string
    title: string
    subtitle: string
    availabilityBadge: string
    locationLabel: string
    locationValue: string
    directChannelsTitle: string
    quickMessageTitle: string
    quickMessageSubtitle: string
    nameLabel: string
    namePlaceholder: string
    topicLabel: string
    topicPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    sendWhatsApp: string
    sendEmail: string
  }
}
