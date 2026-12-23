import type { TranslationSchema } from '~/types/portfolio'

export const id: TranslationSchema = {
  seo: {
    title: 'Junaidi Abdul Rahman — Software Engineer, Backend Developer & Technical Leader',
    description:
      'Portofolio Junaidi Abdul Rahman — Software Engineer, Backend Developer, dan Technical Leader yang berbasis di Banjarmasin, Kalimantan Selatan, Indonesia. Membangun sistem web yang andal dan membantu tim menghasilkan software lebih baik.',
    ogDescription:
      'Membangun sistem web yang andal, merancang arsitektur backend yang skalabel, dan membantu tim teknis bergerak lebih cepat serta terarah.',
  },
  nav: {
    items: [
      { to: '/', label: 'Beranda' },
      { to: '/about', label: 'Tentang' },
      { to: '/projects', label: 'Proyek' },
      { to: '/tools', label: 'Tools' },
      { to: '/articles', label: 'Artikel' },
      { to: '/contact', label: 'Kontak' },
    ],
    hireMe: 'Hubungi Saya',
    langId: 'Bahasa',
    langEn: 'English',
    toggleMenu: 'Buka menu navigasi',
  },
  hero: {
    available: 'Tersedia untuk Proyek Baru',
    greeting: 'Halo, saya Junaidi A. Rahman 👋',
    slides: [
      { title: 'Software Engineer', desc: 'Membangun Sistem ', accent: 'Andal' },
      { title: 'Backend Developer', desc: 'Merancang API ', accent: 'yang Skalabel' },
      { title: 'Technical Leader', desc: 'Membantu Tim ', accent: 'Bekerja Terarah' },
    ],
    intro:
      'Saya membangun sistem web yang andal, merancang arsitektur backend yang skalabel, dan membantu tim teknis bekerja lebih rapi, cepat, dan terarah.',
    ctaWork: 'Bekerjasama',
    ctaPortfolio: 'Lihat Portofolio',
    stayingIn: 'Sedang Berada Di',
    yearsExperience: 'Tahun\nPengalaman',
    projectsCompleted: 'Proyek\nSelesai',
    hubs: {
      showcase: { title: 'Showcase', desc: 'Sistem produksi & studi kasus' },
      tools: { title: 'Dev Tools', desc: 'Utilitas cepat sisi klien' },
      articles: { title: 'Artikel', desc: 'Catatan engineering & leadership' },
    },
  },
  journey: {
    badge: 'TENTANG SAYA',
    titlePrefix: 'Menulis Kode, Mengeksplorasi Ide, ',
    titleHighlight: 'Membangun Dampak.',
    coreTag: '<core_expertise />',
    pillars: {
      backend: { title: 'Backend Engineering', desc: 'API andal, logika bisnis & integritas data' },
      architecture: { title: 'System Architecture', desc: 'Struktur modular, skalabel & terintegrasi' },
      fullstack: { title: 'Full Stack Developer', desc: 'Eksekusi utuh dari database hingga antarmuka' },
    },
    paragraph1:
      'Perjalanan saya dimulai dari menulis kode untuk menyelesaikan masalah nyata—dan sejak itu saya tidak pernah berhenti belajar. Saya senang mengeksplorasi teknologi baru, menyempurnakan cara kerja sistem, dan mewujudkan ide menjadi produk yang bermanfaat.',
    paragraph2:
      'Digerakkan oleh rasa ingin tahu dan ketertarikan pada inovasi, saya terus bereksperimen dengan arsitektur backend, workflow modern, serta berbagai cara baru untuk membangun solusi yang berdampak.',
    quote: 'Systems Built to Scale. Teams Built to Ship.',
    readMore: 'Baca Cerita & Pengalaman Lengkap',
  },
  expertise: {
    badge: 'KEAHLIAN SAYA',
    title: 'Empat Pilar Cara Saya Bekerja',
    subtitle:
      'Saya berfokus pada empat hal utama: membangun backend yang andal, merancang arsitektur skalabel, menciptakan antarmuka rapi, dan memimpin tim teknis.',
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
  },
  aiWorkflow: {
    badge: 'Produktivitas dengan AI',
    titlePrefix: 'Bekerja Lebih Cepat & Rapi ',
    titleHighlight: 'dengan AI',
    titleSuffix: '.',
    subtitle:
      'Saya memakai AI sebagai partner kerja harian—membantu mempercepat riset, penulisan kode berulang, debugging, dan dokumentasi, sementara kendali penuh tetap di tangan saya.',
    cards: {
      productivity: { title: 'Eksekusi Lebih Cepat', desc: 'Hemat waktu untuk tugas yang berulang.' },
      cleanCode: { title: 'Kode & Dokumen Rapi', desc: 'Struktur dan dokumentasi lebih konsisten.' },
      fastLearner: { title: 'Eksplorasi Cepat', desc: 'Lebih cepat memahami API atau tools baru.' },
    },
    principlesBadge: 'Quality Control & Testing',
    principlesQuote:
      'AI mempercepat implementasi, sementara quality control dan testing yang disiplin memastikan sistem benar-benar andal.',
    pillars: {
      security: {
        title: 'Cek Keamanan',
        desc: 'Memastikan tidak ada celah keamanan, injeksi, atau data sensitif bocor.',
      },
      bestPractice: {
        title: 'Kualitas Kode',
        desc: 'Menjaga struktur kode tetap rapi, jelas, dan mudah dirawat tim.',
      },
      optimization: {
        title: 'Performa',
        desc: 'Memeriksa efisiensi query database, kecepatan web, dan alur logika.',
      },
    },
    footerNote: 'Fokus pada quality control, testing, dan pengujian skenario nyata sebelum rilis.',
  },
  activities: {
    badge: 'DI LUAR DUNIA CODING',
    title: 'Galeri Aktivitas',
    subtitle: 'Momen profesional di luar coding—presentasi, workshop, mentoring, dan kolaborasi yang membentuk mindset saya.',
    hoverHint: 'Arahkan kursor ke kolom untuk pause & lihat detail',
    prevAria: 'Aktivitas sebelumnya',
    nextAria: 'Aktivitas berikutnya',
  },
  experiences: {
    badge: 'JEJAK KARIER',
    title: 'Pengalaman Kerja',
    subtitle: 'Perjalanan profesional saya dalam membangun sistem dan memimpin tim.',
    presentLabel: 'Saat Ini',
    awardsBadge: 'PENGHARGAAN',
  },
  projects: {
    badge: 'STUDI KASUS',
    title: 'Proyek Pilihan',
    challengeLabel: 'Tantangan Utama',
    solutionLabel: 'Arsitektur & Solusi',
    impactLabel: 'Dampak Utama',
    visitLabel: 'LIHAT PROYEK',
    viewAll: 'Lihat Semua Proyek',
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
    contactPage: 'Ke Halaman Kontak',
  },
  footer: {
    tagline:
      'Membangun solusi digital masa depan dengan presisi engineering dan sentuhan artistik.',
    rightsReserved: 'Semua Hak Dilindungi.',
    craftedWith: 'Dibuat dengan',
  },
  floatingCta: {
    kicker: 'TANYA SAYA',
    label: 'Chat Sekarang',
  },
  homeArticles: {
    badge: 'TULISAN & CATATAN',
    title: 'Artikel Terbaru',
    subtitle: 'Catatan praktis seputar backend engineering, kepemimpinan teknis, dan produktivitas developer.',
    readAll: 'Lihat Semua Artikel',
    readArticle: 'Baca Artikel',
  },
  aboutPage: {
    seoTitle: 'Tentang Saya — Junaidi Abdul Rahman',
    seoDescription:
      'Mengenal Junaidi Abdul Rahman: Software Engineer, Backend Developer, dan Technical Leader yang berbasis di Banjarmasin, Kalimantan Selatan, Indonesia.',
    badge: 'TENTANG SAYA',
    title: 'Membangun Sistem, Memimpin Tim, Berbagi Pengetahuan.',
    subtitle:
      'Software Engineer, Backend Developer, dan Technical Leader berpengalaman membangun platform EdTech, enterprise, dan SaaS.',
    locationLabel: 'Berbasis Di',
    locationValue: 'Banjarmasin, Kalimantan Selatan, Indonesia',
    focusLabel: 'Fokus Utama',
    focusValue: 'Arsitektur Backend & Kepemimpinan Teknis',
    photoPrimaryCaption: 'Banjarmasin, Kalimantan Selatan — Engineering & Leadership',
    photoSecondaryCaption: 'Terus bertumbuh melalui komunitas, mentoring, dan eksekusi nyata',
    storyHeading: 'Cerita di Balik Kode',
    storyParagraphs: [
      'Saya mulai menulis kode sejak 2018 dari rasa ingin tahu sederhana tentang bagaimana software dapat menyelesaikan masalah operasional nyata. Seiring waktu, perjalanan ini berkembang ke arah memimpin tim engineering, merancang ekosistem SSO terpadu, dan membimbing puluhan developer muda.',
      'Melalui peran sebagai Head of Programmer di Digitaliz, Technical Leader di guruinovatif.id, Mentor di MSIB Kemendikbud RI, hingga General Manager di Spinotek, saya belajar bahwa software yang hebat lahir dari arsitektur yang jelas, eksekusi disiplin, dan komunikasi tim yang solid.',
      'Di luar membangun sistem, saya aktif menulis panduan teknis, mempresentasikan solusi kepada mitra institusi, serta terus memperkaya wawasan dari buku kepemimpinan, strategi, dan teknologi.',
    ],
    ctaProjects: 'Lihat Proyek',
    ctaContact: 'Hubungi Saya',
    techStackBadge: 'PERANGKAT TEKNIS',
    techStackTitle: 'Teknologi & Infrastruktur yang Saya Gunakan',
    techStackSubtitle: 'Mulai dari framework backend dan database hingga infrastruktur cloud serta pipeline CI/CD.',
  },
  projectsPage: {
    seoTitle: 'Proyek & Studi Kasus — Junaidi Abdul Rahman',
    seoDescription:
      'Jelajahi seluruh proyek dan studi kasus software engineering oleh Junaidi Abdul Rahman di bidang EdTech, Manajemen Armada Industri, dan Kolaborasi Tim.',
    badge: 'PORTOFOLIO',
    title: 'Semua Proyek & Studi Kasus',
    subtitle:
      'Kumpulan lengkap sistem yang pernah saya rancang, pimpin, dan bangun—mulai dari tantangan bisnis, solusi teknis, hingga dampak terukur.',
    allFilter: 'Semua Proyek',
  },
  articlesPage: {
    seoTitle: 'Artikel & Wawasan — Junaidi Abdul Rahman',
    seoDescription:
      'Baca artikel praktis seputar Backend Engineering, arsitektur Laravel, Technical Leadership, dan produktivitas developer dengan AI.',
    badge: 'ARTIKEL',
    title: 'Catatan & Wawasan Engineering',
    subtitle:
      'Pemikiran praktis, pelajaran arsitektur, dan pengalaman kepemimpinan teknis yang ditulis agar bermanfaat bagi sesama developer dan builder.',
    searchPlaceholder: 'Cari artikel berdasarkan judul atau topik...',
    allCategories: 'Semua',
    readArticle: 'Baca Artikel',
    emptyState: 'Belum ada artikel yang sesuai dengan pencarian atau kategori yang dipilih.',
    backToArticles: 'Kembali ke Semua Artikel',
    publishedOn: 'Diterbitkan',
  },
  toolsPage: {
    seoTitle: 'Developer Tools — Junaidi Abdul Rahman',
    seoDescription:
      'Utilitas developer gratis yang berjalan 100% di browser: JSON Formatter & Validator, JWT Decoder, dan Slug/Case Converter.',
    badge: 'DEV TOOLS',
    title: 'Utilitas Praktis untuk Developer.',
    subtitle:
      'Alat bantu ringan tanpa tracking yang berjalan 100% lokal di browser Anda untuk mempercepat debugging dan formatting harian.',
    tabs: {
      json: 'JSON Formatter',
      jwt: 'JWT Decoder',
      caseConverter: 'Case & Slug',
    },
    json: {
      inputLabel: 'Input JSON Mentah',
      outputLabel: 'Hasil Format',
      formatBtn: 'Format (2 spasi)',
      minifyBtn: 'Minify',
      copyBtn: 'Salin Hasil',
      copied: 'Tersalin!',
      sampleBtn: 'Muat Contoh',
      clearBtn: 'Bersihkan',
    },
    jwt: {
      inputLabel: 'Token JWT',
      placeholder: 'Tempel token JWT eyJhbGci... di sini',
      headerLabel: 'Header',
      payloadLabel: 'Payload',
      sampleBtn: 'Muat Contoh JWT',
    },
    caseConverter: {
      inputLabel: 'Teks Input',
      placeholder: 'cth. Modular Backend Architecture in Laravel',
      slugLabel: 'URL Slug (kebab-case)',
      snakeLabel: 'snake_case',
      camelLabel: 'camelCase',
      copyBtn: 'Salin',
    },
  },
  contactPage: {
    seoTitle: 'Kontak — Junaidi Abdul Rahman',
    seoDescription:
      'Hubungi Junaidi Abdul Rahman untuk konsultasi software engineering, arsitektur backend, kepemimpinan teknis, atau kolaborasi proyek.',
    badge: 'HUBUNGI SAYA',
    title: 'Mari Diskusikan Sistem Anda Berikutnya.',
    subtitle:
      'Jika Anda membutuhkan bantuan merancang arsitektur backend yang skalabel, memimpin eksekusi teknis, atau berkolaborasi membangun produk digital, silakan hubungi saya.',
    availabilityBadge: 'Terbuka untuk Konsultasi & Kolaborasi',
    locationLabel: 'Berbasis Di',
    locationValue: 'Banjarmasin, Kalimantan Selatan, Indonesia (Terbuka untuk Remote)',
    directChannelsTitle: 'Kanal Langsung',
    quickMessageTitle: 'Buat Pesan Cepat',
    quickMessageSubtitle:
      'Tulis ringkasan kebutuhan Anda di bawah ini dan kirim langsung lewat WhatsApp atau Email.',
    nameLabel: 'Nama Anda',
    namePlaceholder: 'cth. Budi Santoso',
    topicLabel: 'Topik / Proyek',
    topicPlaceholder: 'cth. Konsultasi Arsitektur Backend',
    messageLabel: 'Pesan',
    messagePlaceholder: 'Ceritakan singkat tujuan, timeline, atau tantangan sistem Anda...',
    sendWhatsApp: 'Kirim via WhatsApp',
    sendEmail: 'Kirim via Email',
  },
}
