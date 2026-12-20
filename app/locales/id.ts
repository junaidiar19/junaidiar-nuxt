import type { TranslationSchema } from '~/types/portfolio'

export const id: TranslationSchema = {
  seo: {
    title: 'Junaidi Abdul Rahman — Software Engineer, AI-Native Developer & Technical Leader',
    description:
      'Portofolio Junaidi Abdul Rahman — Software Engineer, AI-Native Developer, dan Technical Leader yang berbasis di Yogyakarta, Indonesia. Membangun sistem web yang andal dan membantu tim menghasilkan software lebih baik.',
    ogDescription:
      'Membangun sistem web yang andal, meningkatkan workflow development dengan AI, dan membantu tim teknis bergerak lebih cepat serta terarah.',
  },
  nav: {
    items: [
      { id: 'about', label: 'Tentang' },
      { id: 'expertise', label: 'Keahlian' },
      { id: 'experiences', label: 'Pengalaman' },
      { id: 'projects', label: 'Proyek' },
      { id: 'contact', label: 'Kontak' },
    ],
    hireMe: 'Hubungi Saya',
    langId: 'Bahasa',
    langEn: 'English',
    toggleMenu: 'Buka menu navigasi',
  },
  hero: {
    available: 'Tersedia untuk Proyek Baru',
    slides: [
      { title: 'Software Engineer', desc: 'Membangun Sistem ', accent: 'Andal' },
      { title: 'AI-Native Developer', desc: 'Bekerja Lebih Cepat ', accent: 'dengan AI' },
      { title: 'Technical Leader', desc: 'Membantu Tim ', accent: 'Bekerja Terarah' },
    ],
    intro:
      'Saya membangun sistem web yang andal, memanfaatkan AI dalam proses development, dan membantu tim teknis bekerja lebih rapi, cepat, dan terarah.',
    ctaWork: 'Bekerjasama',
    ctaPortfolio: 'Lihat Portofolio',
    stayingIn: 'Sedang Berada Di',
    yearsExperience: 'Tahun\nPengalaman',
    projectsCompleted: 'Proyek\nSelesai',
  },
  journey: {
    badge: 'TENTANG SAYA',
    title: 'Dari Programmer ke Technical Leader.',
    originLabel: 'Asal',
    evolvingLabel: 'BERTUMBUH & BERGERAK',
    nowBaseLabel: 'Saat Ini',
    paragraph1:
      'Saya memulai perjalanan sebagai programmer yang terbiasa membangun sistem dari kebutuhan nyata. Seiring waktu, fokus saya berkembang: bukan hanya menulis kode, tapi membangun software yang jelas, andal, dan berdampak.',
    paragraph2:
      'Hari ini saya memadukan pengalaman software engineering, cara kerja AI-native, dan kepemimpinan teknis untuk membantu proses development berjalan lebih cepat, rapi, dan terarah.',
    quote: 'Build with Clarity, Lead with Direction.',
  },
  expertise: {
    badge: 'KEAHLIAN SAYA',
    title: 'Tiga Pilar Cara Saya Bekerja',
    subtitle:
      'Saya berfokus pada tiga hal utama: membangun software yang andal, bekerja lebih cepat dengan AI, dan membantu tim teknis bergerak lebih terarah.',
    yearsLabel: 'Tahun Pengalaman',
    projectsLabel: 'Proyek Selesai',
    backend: {
      title: 'Backend Engineering',
      description:
        'Membangun backend, API, dan fondasi sistem yang andal, aman, dan tetap nyaman dirawat seiring bertambahnya kompleksitas produk.',
      tags: ['PHP 8.x', 'Laravel', 'MySQL', 'Redis'],
    },
    architecture: {
      title: 'System Architecture',
      description:
        'Menyusun struktur sistem yang modular, terintegrasi, dan skalabel agar kebutuhan bisnis hari ini tetap siap berkembang di tahap berikutnya.',
      tags: ['SSO Systems', 'Modular Design', 'API Design'],
    },
    frontend: {
      title: 'Modern Frontend',
      description:
        'Membangun antarmuka yang rapi, responsif, dan mudah digunakan agar pengalaman pengguna terasa jelas sejak interaksi pertama.',
      tags: ['Vue.js', 'Nuxt.js', 'Livewire', 'Tailwind'],
    },
    leadership: {
      title: 'Engineering Leadership',
      description:
        'Membantu tim teknis bekerja lebih terarah lewat mentoring, code review, perencanaan, SOP, dan keputusan engineering yang lebih konsisten.',
      tags: ['Team Management', 'Scrum/Agile', 'Strategic Planning'],
    },
    aiNative: {
      title: 'AI-Native Development',
      description:
        'Saya menggunakan AI sebagai bagian natural dari workflow development untuk mempercepat riset, coding, debugging, dokumentasi, dan review tanpa melepas kontrol engineering.',
      cta: 'Lihat Cara Saya Bekerja dengan AI',
    },
  },
  aiWorkflow: {
    badge: 'Workflow Masa Depan',
    titlePrefix: 'Membangun Lebih Cepat, ',
    titleHighlight: 'Lebih Cerdas ',
    titleSuffix: 'dengan AI.',
    subtitle:
      'Saya memanfaatkan AI tidak hanya sebagai pembantu, tetapi sebagai katalisator untuk produktivitas. Coding menjadi lebih rapi, terdokumentasi, dan proses belajar teknologi baru menjadi jauh lebih instan.',
    cards: {
      productivity: { title: 'Produktivitas', desc: 'Penyelesaian tugas 2x lebih cepat.' },
      cleanCode: { title: 'Kode Rapi', desc: 'Konsistensi gaya dan dokumentasi.' },
      fastLearner: { title: 'Pembelajar Cepat', desc: 'Adopsi teknologi baru dalam hitungan jam.' },
    },
    principlesBadge: 'Prinsip Anti-Blind-Trust',
    principlesQuote:
      'AI menghasilkan saran, tapi Engineer yang memegang kendali penuh. Saya tidak pernah percaya 100% tanpa verifikasi ketat.',
    pillars: {
      security: {
        title: 'Keamanan (Security)',
        desc: 'Memastikan kode bebas dari celah keamanan, injeksi, dan kebocoran kredensial.',
      },
      bestPractice: {
        title: 'Best Practice',
        desc: 'Memvalidasi prinsip DRY, SOLID, dan Clean Architecture tetap terjaga dengan baik.',
      },
      optimization: {
        title: 'Optimasi (Optimization)',
        desc: 'Melakukan audit pada query database, performa frontend, dan efisiensi logika algoritma.',
      },
    },
    footerNote: 'Selalu melakukan Code Review manual pada setiap baris kode hasil AI.',
  },
  activities: {
    badge: 'DI LUAR DUNIA CODING',
    title: 'Galeri Aktivitas',
    subtitle: 'Momen profesional di luar coding yang membentuk mindset saya.',
    prevAria: 'Aktivitas sebelumnya',
    nextAria: 'Aktivitas berikutnya',
  },
  experiences: {
    title: 'Pengalaman Kerja',
    subtitle: 'Perjalanan profesional saya dalam membangun sistem dan memimpin tim.',
    swipeHint: 'Geser untuk melihat lainnya',
    prevAria: 'Pengalaman sebelumnya',
    nextAria: 'Pengalaman berikutnya',
  },
  projects: {
    badge: 'STUDI KASUS',
    title: 'Proyek Pilihan',
    challengeLabel: 'Tantangan Utama',
    solutionLabel: 'Arsitektur & Solusi',
    visitLabel: 'LIHAT PROYEK',
  },
  bookshelf: {
    badge: 'PERTUMBUHAN DIRI',
    titlePrefix: 'Mindset & ',
    titleHighlight: 'Growth Library',
    subtitle:
      'Daftar buku yang membentuk perspektif saya tentang kepemimpinan, strategi bisnis, psikologi uang, dan efisiensi kerja.',
    continuousLearning: 'Belajar Tanpa Henti',
  },
  cta: {
    badge: 'MULAI KOLABORASI',
    title: 'Siap Membangun Sistem yang Berdampak?',
    subtitle:
      'Saya selalu terbuka untuk mendiskusikan tantangan bisnis Anda dan bagaimana teknologi dapat menyelesaikannya secara elegan dan terukur.',
    emailMe: 'Email Saya',
    whatsappMe: 'Hubungi WhatsApp',
  },
  footer: {
    tagline:
      'Membangun solusi digital masa depan dengan presisi engineering dan sentuhan artistik.',
    nav: {
      about: 'Tentang',
      expertise: 'Keahlian',
      projects: 'Proyek',
      contact: 'Kontak',
    },
    rightsReserved: 'Semua Hak Dilindungi.',
    craftedWith: 'Dibuat dengan',
  },
  floatingCta: {
    kicker: 'TANYA SAYA',
    label: 'Chat Sekarang',
  },
}
