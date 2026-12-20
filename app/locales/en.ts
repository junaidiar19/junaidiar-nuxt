import type { TranslationSchema } from '~/types/portfolio'

export const en: TranslationSchema = {
  seo: {
    title: 'Junaidi Abdul Rahman — Software Engineer, AI-Native Developer & Technical Leader',
    description:
      'Portfolio of Junaidi Abdul Rahman — Software Engineer, AI-Native Developer, and Technical Leader based in Yogyakarta, Indonesia. Building reliable web systems and helping teams deliver better software.',
    ogDescription:
      'Building reliable web systems, improving development workflows with AI, and helping technical teams move with clarity and speed.',
  },
  nav: {
    items: [
      { id: 'about', label: 'About' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'experiences', label: 'Experiences' },
      { id: 'projects', label: 'Projects' },
      { id: 'contact', label: 'Contact' },
    ],
    hireMe: 'Hire Me',
    langId: 'Bahasa',
    langEn: 'English',
    toggleMenu: 'Toggle navigation menu',
  },
  hero: {
    available: 'Available for New Projects',
    slides: [
      { title: 'Software Engineer', desc: 'Building ', accent: 'Reliable Systems' },
      { title: 'AI-Native Developer', desc: 'Working Faster ', accent: 'with AI' },
      { title: 'Technical Leader', desc: 'Helping Teams ', accent: 'Build Better' },
    ],
    intro:
      'I build reliable web systems, use AI to improve development workflows, and help technical teams deliver better software with clarity and speed.',
    ctaWork: "Let's Work Together",
    ctaPortfolio: 'View My Work',
    stayingIn: 'Currently Staying In',
    yearsExperience: 'Years Of\nExperience',
    projectsCompleted: 'Projects\nCompleted',
  },
  journey: {
    badge: 'ABOUT ME',
    title: 'From Programmer to Technical Leader.',
    originLabel: 'Origin',
    evolvingLabel: 'EVOLVING & MOVING',
    nowBaseLabel: 'Now Base',
    paragraph1:
      'My journey started as a programmer building systems from real-world needs. Over time, my focus evolved: not just writing code, but building software that is clear, reliable, and impactful.',
    paragraph2:
      'Today, I combine software engineering experience, AI-native development workflows, and technical leadership to help development move faster, cleaner, and with better direction.',
    quote: 'Build with Clarity, Lead with Direction.',
  },
  expertise: {
    badge: 'MY EXPERTISE',
    title: 'Three Pillars of How I Work',
    subtitle:
      'I focus on three core areas: building reliable software, working faster with AI, and helping technical teams move with better direction.',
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
    aiNative: {
      title: 'AI-Native Development',
      description:
        'I use AI as a natural part of the development workflow to accelerate research, coding, debugging, documentation, and review without losing engineering control.',
      cta: 'How I Work with AI',
    },
  },
  aiWorkflow: {
    badge: 'Next-Gen Workflow',
    titlePrefix: 'Build Faster, ',
    titleHighlight: 'Smarter ',
    titleSuffix: 'with AI.',
    subtitle:
      'I leverage AI not just as an assistant, but as a catalyst for productivity. Code becomes cleaner, better documented, and the process of learning new technologies becomes instant.',
    cards: {
      productivity: { title: 'Productivity', desc: 'Tasks completed 2x faster.' },
      cleanCode: { title: 'Clean Code', desc: 'Style and documentation consistency.' },
      fastLearner: { title: 'Fast Learner', desc: 'Adopt new tech in hours.' },
    },
    principlesBadge: 'Human-in-the-Loop Principles',
    principlesQuote:
      'AI generates suggestions, but the Engineer holds full control. I never trust 100% without rigorous verification.',
    pillars: {
      security: {
        title: 'Security',
        desc: 'Ensuring code is free from security vulnerabilities, injections, and credential leaks.',
      },
      bestPractice: {
        title: 'Best Practice',
        desc: 'Validating that DRY, SOLID, and Clean Architecture principles are strictly maintained.',
      },
      optimization: {
        title: 'Optimization',
        desc: 'Auditing database queries, frontend performance, and algorithm logic efficiency.',
      },
    },
    footerNote: 'Always performing manual Code Reviews on every line of AI-generated code.',
  },
  activities: {
    badge: 'BEYOND THE CODE',
    title: 'Activity Gallery',
    subtitle: 'Professional moments beyond coding that shape my mindset.',
    prevAria: 'Previous activity',
    nextAria: 'Next activity',
  },
  experiences: {
    title: 'Work Experiences',
    subtitle: 'My professional journey in building systems and leading teams.',
    swipeHint: 'Swipe to see more',
    prevAria: 'Previous experience',
    nextAria: 'Next experience',
  },
  projects: {
    badge: 'CASE STUDIES',
    title: 'Featured Projects',
    challengeLabel: 'Core Challenge',
    solutionLabel: 'Solution & Architecture',
    visitLabel: 'VISIT PROJECT',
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
  },
  footer: {
    tagline:
      "Building tomorrow's digital solutions with engineering precision and an artistic touch.",
    nav: {
      about: 'About',
      expertise: 'Expertise',
      projects: 'Projects',
      contact: 'Contact',
    },
    rightsReserved: 'All Rights Reserved.',
    craftedWith: 'Crafted with',
  },
  floatingCta: {
    kicker: 'ASK ME ANYTHING',
    label: 'Chat Now',
  },
}
