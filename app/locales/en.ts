import type { TranslationSchema } from '~/types/portfolio'

export const en: TranslationSchema = {
  seo: {
    title: 'Junaidi Abdul Rahman — Software Engineer, Backend Developer & Technical Leader',
    description:
      'Portfolio of Junaidi Abdul Rahman — Software Engineer, Backend Developer, and Technical Leader based in Banjarmasin, South Kalimantan, Indonesia. Building reliable web systems and helping teams deliver better software.',
    ogDescription:
      'Building reliable web systems, scaling backend architectures, and helping technical teams move with clarity and speed.',
  },
  nav: {
    items: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About' },
      { to: '/projects', label: 'Projects' },
      { to: '/tools', label: 'Tools' },
      { to: '/articles', label: 'Articles' },
      { to: '/contact', label: 'Contact' },
    ],
    hireMe: 'Hire Me',
    langId: 'Bahasa',
    langEn: 'English',
    toggleMenu: 'Toggle navigation menu',
  },
  hero: {
    available: 'Available for New Projects',
    greeting: "Hi, I'm Junaidi A. Rahman 👋",
    slides: [
      { title: 'Software Engineer', desc: 'Building ', accent: 'Reliable Systems' },
      { title: 'Backend Developer', desc: 'Designing ', accent: 'Scalable APIs' },
      { title: 'Technical Leader', desc: 'Helping Teams ', accent: 'Build Better' },
    ],
    intro:
      'I build reliable web systems, architect scalable backend solutions, and help technical teams deliver better software with clarity and speed.',
    ctaWork: "Let's Work Together",
    ctaPortfolio: 'View My Work',
    stayingIn: 'Currently Staying In',
    yearsExperience: 'Years Of\nExperience',
    projectsCompleted: 'Projects\nCompleted',
    hubs: {
      showcase: { title: 'Showcase', desc: 'Production systems & case studies' },
      tools: { title: 'Dev Tools', desc: 'Fast, client-side utilities' },
      articles: { title: 'Articles', desc: 'Engineering & leadership notes' },
    },
  },
  journey: {
    badge: 'ABOUT ME',
    titlePrefix: 'Writing Code, Exploring Ideas, ',
    titleHighlight: 'Building Impact.',
    coreTag: '<core_expertise />',
    pillars: {
      backend: { title: 'Backend Engineering', desc: 'Reliable APIs, business logic & data integrity' },
      architecture: { title: 'System Architecture', desc: 'Modular, scalable & integrated platforms' },
      fullstack: { title: 'Full Stack Developer', desc: 'End-to-end delivery from database to UI' },
    },
    paragraph1:
      'My journey started with writing code to solve real-world problems—and I have never stopped learning since. I enjoy exploring new technologies, refining how systems work, and turning ideas into practical products.',
    paragraph2:
      'Driven by curiosity and a love for innovation, I continuously experiment with backend architectures, modern workflows, and new ways to build software that creates real value.',
    quote: 'Systems Built to Scale. Teams Built to Ship.',
    readMore: 'Read Full Story & Experiences',
  },
  expertise: {
    badge: 'MY EXPERTISE',
    title: 'Four Pillars of How I Work',
    subtitle:
      'I focus on four core areas: engineering reliable backends, designing scalable architectures, building clean interfaces, and leading technical teams.',
    yearsLabel: 'Years Experience',
    projectsLabel: 'Projects Delivered',
    backend: {
      title: 'Backend Engineering',
      description:
        'Building backend systems and APIs that stay reliable, secure, and maintainable as products grow in complexity.',
      tags: ['PHP 8.x', 'Laravel', 'MySQL', 'Redis'],
    },
    architecture: {
      title: 'System Architecture',
      description:
        "Designing modular, integrated, and scalable system structures so today's business needs remain ready for the next stage of growth.",
      tags: ['SSO Systems', 'Modular Design', 'API Design'],
    },
    frontend: {
      title: 'Modern Frontend',
      description:
        'Creating interfaces that are clean, responsive, and easy to use so the user experience feels clear from the first interaction.',
      tags: ['Vue.js', 'Nuxt.js', 'Livewire', 'Tailwind'],
    },
    leadership: {
      title: 'Engineering Leadership',
      description:
        'Helping technical teams work with better direction through mentoring, code review, planning, SOPs, and more consistent engineering decisions.',
      tags: ['Team Management', 'Scrum/Agile', 'Strategic Planning'],
    },
  },
  aiWorkflow: {
    badge: 'AI-Assisted Productivity',
    titlePrefix: 'Work Smarter & Faster ',
    titleHighlight: 'with AI',
    titleSuffix: '.',
    subtitle:
      'I use AI as a daily coding partner—helping speed up research, repetitive boilerplate, debugging, and documentation while keeping full control over the final code.',
    cards: {
      productivity: { title: 'Faster Delivery', desc: 'Spend less time on repetitive tasks.' },
      cleanCode: { title: 'Consistent Docs', desc: 'Cleaner structure and documentation.' },
      fastLearner: { title: 'Quick Exploration', desc: 'Pick up new tools and APIs faster.' },
    },
    principlesBadge: 'Quality Control & Testing',
    principlesQuote:
      'AI accelerates implementation, while disciplined quality control and testing ensure the system is actually reliable.',
    pillars: {
      security: {
        title: 'Security Checks',
        desc: 'Make sure there are no vulnerabilities, injection risks, or leaked secrets.',
      },
      bestPractice: {
        title: 'Code Quality',
        desc: 'Keep the architecture clean, readable, and easy to maintain.',
      },
      optimization: {
        title: 'Performance',
        desc: 'Check database queries, app speed, and logic efficiency.',
      },
    },
    footerNote: 'Focused on strict quality control, testing, and real-world edge cases before shipping.',
  },
  activities: {
    badge: 'BEYOND THE CODE',
    title: 'Activity Gallery',
    subtitle: 'Professional moments beyond coding—presentations, workshops, mentoring, and community milestones that shape my mindset.',
    hoverHint: 'Hover any column to pause & inspect',
    prevAria: 'Previous activity',
    nextAria: 'Next activity',
  },
  experiences: {
    badge: 'CAREER TIMELINE',
    title: 'Work Experiences',
    subtitle: 'My professional journey in building systems and leading teams.',
    presentLabel: 'Current',
    awardsBadge: 'HONORS & AWARDS',
  },
  projects: {
    badge: 'CASE STUDIES',
    title: 'Featured Projects',
    challengeLabel: 'Core Challenge',
    solutionLabel: 'Solution & Architecture',
    impactLabel: 'Key Impact',
    visitLabel: 'VISIT PROJECT',
    viewAll: 'View All Projects',
    viewDetails: 'View Details',
    closeLabel: 'Close',
  },
  bookshelf: {
    badge: 'SELF GROWTH',
    titlePrefix: 'Mindset & ',
    titleHighlight: 'Growth Library',
    subtitle:
      'A curated list of books that shaped my perspective on leadership, business strategy, money psychology, and work efficiency.',
    continuousLearning: 'Continuous Learning',
  },
  cta: {
    badge: 'START COLLABORATION',
    title: 'Ready to Build an Impactful System?',
    subtitle:
      "I'm always open to discussing your business challenges and how technology can solve them elegantly and scalably.",
    emailMe: 'Email Me',
    whatsappMe: 'Contact WhatsApp',
    contactPage: 'Go to Contact Page',
  },
  footer: {
    tagline:
      "Building tomorrow's digital solutions with engineering precision and an artistic touch.",
    rightsReserved: 'All Rights Reserved.',
    craftedWith: 'Crafted with',
  },
  floatingCta: {
    kicker: 'ASK ME ANYTHING',
    label: 'Chat Now',
  },
  homeArticles: {
    badge: 'WRITINGS & NOTES',
    title: 'Latest Articles',
    subtitle: 'Practical notes on backend engineering, technical leadership, and engineering productivity.',
    readAll: 'Browse All Articles',
    readArticle: 'Read Article',
  },
  aboutPage: {
    seoTitle: 'About Me — Junaidi Abdul Rahman',
    seoDescription:
      'Learn about Junaidi Abdul Rahman: Software Engineer, Backend Developer, and Technical Leader based in Banjarmasin, South Kalimantan, Indonesia.',
    badge: 'ABOUT ME',
    title: 'Building Systems, Leading Teams, Sharing Knowledge.',
    subtitle:
      'Software Engineer, Backend Developer, and Technical Leader with hands-on experience delivering EdTech, enterprise, and SaaS web platforms.',
    locationLabel: 'Based In',
    locationValue: 'Banjarmasin, South Kalimantan, Indonesia',
    focusLabel: 'Core Focus',
    focusValue: 'Backend Architecture & Technical Leadership',
    photoPrimaryCaption: 'Banjarmasin, South Kalimantan — Engineering & Leadership',
    photoSecondaryCaption: 'Continuous growth through community, mentoring, and real-world delivery',
    storyHeading: 'The Story Behind the Code',
    storyParagraphs: [
      'I started coding in 2018 with a simple curiosity about how software solves real operational problems. Over the years, that curiosity grew into leading engineering teams, designing unified SSO ecosystems, and mentoring dozens of young developers.',
      'Across roles as Head of Programmer at Digitaliz, Technical Leader at guruinovatif.id, Mentor at MSIB Kemendikbud RI, and General Manager at Spinotek, I have learned that great software is born from clear architecture, disciplined execution, and strong team communication.',
      'Outside of building systems, I actively write technical guides, present solutions to institutional partners, and continuously learn from books on leadership, strategy, and technology.',
    ],
    ctaProjects: 'Explore Projects',
    ctaContact: 'Get in Touch',
    techStackBadge: 'TECHNICAL TOOLKIT',
    techStackTitle: 'Technologies & Infrastructure I Work With',
    techStackSubtitle: 'From backend frameworks and databases to cloud infrastructure and CI/CD pipelines.',
  },
  projectsPage: {
    seoTitle: 'Projects & Case Studies — Junaidi Abdul Rahman',
    seoDescription:
      'Explore all software engineering and architecture case studies built by Junaidi Abdul Rahman across EdTech, Industrial Fleet Management, and Team Collaboration.',
    badge: 'PORTFOLIO',
    title: 'All Projects & Case Studies',
    titlePrefix: 'Systems Built to ',
    titleHighlight: 'Scale & Ship.',
    subtitle:
      'A complete look at the systems I have architected, led, and delivered—highlighting the real business challenges, technical solutions, and measurable impact.',
    allFilter: 'All Projects',
    statsProjectsLabel: 'Case Studies',
    statsCategoriesLabel: 'Domains',
    terminalStatus: 'production_ready',
  },
  articlesPage: {
    seoTitle: 'Articles & Insights — Junaidi Abdul Rahman',
    seoDescription:
      'Read practical articles on Backend Engineering, Laravel architecture, Technical Leadership, and AI-assisted developer productivity.',
    badge: 'ARTICLES',
    title: 'Engineering Notes & Insights',
    subtitle:
      'Practical thoughts, architectural lessons, and leadership experiences written to be useful for fellow developers and builders.',
    searchPlaceholder: 'Search articles by title or topic...',
    allCategories: 'All',
    readArticle: 'Read Article',
    emptyState: 'No articles matched your search or selected category.',
    backToArticles: 'Back to All Articles',
    publishedOn: 'Published',
  },
  toolsPage: {
    seoTitle: 'Everyday Tools — Junaidi Abdul Rahman',
    seoDescription:
      'Free practical utilities for everyone: QR Code Generator, WhatsApp Link Generator, Password Generator, Image Compressor, Word Counter, and Pomodoro Timer.',
    badge: 'TOOLS',
    titlePrefix: 'Everyday Tools, ',
    titleHighlight: 'Ready to Use.',
    subtitle:
      'Fast, practical, and zero-tracking utilities built to be genuinely useful for your daily work and activities.',
    copyBtn: 'Copy',
    copied: 'Copied!',
    clearBtn: 'Clear',
    sampleBtn: 'Sample',
    tabs: {
      qr: 'QR Code',
      whatsapp: 'WA Link',
      password: 'Password',
      image: 'Compress Image',
      wordCounter: 'Word Counter',
      pomodoro: 'Focus Timer',
    },
    qr: {
      inputLabel: 'URL or Text',
      placeholder: 'https://junaidiar.com or any text...',
      styleLabel: 'Color Theme',
      downloadPng: 'Download PNG',
      downloadSvg: 'Download SVG',
      emptyHint: 'Type a URL or text to generate your QR code.',
    },
    whatsapp: {
      phoneLabel: 'WhatsApp Number',
      phonePlaceholder: 'e.g. 0812-3456-7890 or 62812...',
      formattedLabel: 'Normalized',
      messageLabel: 'Pre-filled Message (Optional)',
      messagePlaceholder: 'Hi! I would like to ask about...',
      templatesLabel: 'Quick Templates',
      previewLabel: 'Generated Link & Bubble Preview',
      openBtn: 'Open WhatsApp',
      makeQrBtn: 'Make QR',
    },
    password: {
      lengthLabel: 'Length',
      optionsLabel: 'Include Characters',
      uppercase: 'A-Z',
      lowercase: 'a-z',
      numbers: '0-9',
      symbols: '!@#$',
      regenerateBtn: 'Regenerate',
      strengthLabel: 'Strength',
      strengths: {
        weak: 'Weak',
        medium: 'Medium',
        strong: 'Strong',
        veryStrong: 'Very Strong',
      },
    },
    image: {
      dropzoneTitle: 'Drop an image here, or click to browse',
      dropzoneHint: 'Supports PNG, JPG, WebP — processed locally in your browser',
      changeBtn: 'Change Image',
      qualityLabel: 'Quality',
      formatLabel: 'Output Format',
      maxWidthLabel: 'Max Width',
      originalSize: 'Original',
      compressedSize: 'Compressed',
      savedLabel: 'Saved',
      downloadBtn: 'Download Compressed',
    },
    wordCounter: {
      inputLabel: 'Your Text',
      placeholder: 'Paste or start typing your article, caption, or essay here...',
      words: 'Words',
      characters: 'Characters',
      noSpaces: 'No Spaces',
      sentences: 'Sentences',
      paragraphs: 'Paragraphs',
      readingTime: 'Reading Time',
      speakingTime: 'Speaking Time',
      minuteUnit: 'min',
    },
    pomodoro: {
      focusMode: 'Focus',
      shortBreak: 'Short Break',
      longBreak: 'Long Break',
      startBtn: 'Start Focus',
      pauseBtn: 'Pause',
      resetBtn: 'Reset',
      sessionsLabel: 'Completed Sessions',
      readyHint: 'Stay in flow with 25-minute deep work sprints.',
    },
  },
  contactPage: {
    seoTitle: 'Say Hello — Junaidi Abdul Rahman',
    seoDescription:
      'Say hello to Junaidi Abdul Rahman — open to chatting about web projects, backend architecture, tech sharing, or collaboration.',
    badge: 'SAY HELLO',
    titlePrefix: "Let's Talk Ideas, Code, or ",
    titleHighlight: 'Coffee.',
    subtitle:
      'Always happy to chat about web projects, backend architecture, or just swapping tech stories.',
    availabilityBadge: 'Open for Projects & Tech Chats',
    locationLabel: 'Based In',
    locationValue: 'Banjarmasin, ID (Remote Friendly)',
    whatsappCta: 'Chat on WhatsApp',
    copyEmail: 'Copy Email',
    copiedEmail: 'Email Copied!',
  },
}
