import type { Activity, Award, Book, ContactInfo, Experience, Project } from '~/types/portfolio'

export const PORTFOLIO_START_YEAR = 2018

export const CONTACT: ContactInfo = {
  whatsapp: '082352106596',
  whatsappUrl: 'https://wa.me/6282352106596',
  email: 'junaidiar.fcb@gmail.com',
  linkedin: 'https://www.linkedin.com/in/junaidi-abdul-rahman-207b27151/',
  instagram: 'https://www.instagram.com/junaidiar19/',
  github: 'https://github.com/junaidiar19',
}

export const EXPERIENCES: Experience[] = [
  {
    company: 'PT Spektrum Inovasi Teknologi (Spinotek)',
    companyDesc: {
      id: 'Software House & Solusi Digital Berbasis Data',
      en: 'Technology Startup & Data-Driven Digital Solutions',
    },
    period: {
      id: 'Agustus 2025 – Desember 2026 (1 tahun 5 bulan)',
      en: 'Aug 2025 – Dec 2026 (1 yr 5 mos)',
    },
    location: {
      id: 'Yogyakarta',
      en: 'Yogyakarta',
    },
    logo: '/img/logo/spinotek.png',
    roles: [
      {
        title: 'General Manager',
        period: {
          id: 'Agustus 2025 – Desember 2026 · 1 tahun 5 bulan',
          en: 'Aug 2025 – Dec 2026 · 1 yr 5 mos',
        },
        points: {
          id: [
            'Memimpin startup teknologi penyedia solusi digital dan sistem berbasis data untuk kebutuhan bisnis.',
            'Bertanggung jawab atas strategi bisnis, arah pengembangan produk, akuisisi klien, hingga manajemen operasional tim.',
            'Menginisiasi dan mengembangkan produk aplikasi web seperti Board (manajemen proyek), Flow, Spinofy (sistem POS), dan platform Company Profile.',
            'Mendorong otomatisasi proses bisnis, solusi analitik data, serta memastikan keselarasan antara kebutuhan klien dan eksekusi teknis.',
          ],
          en: [
            'Led a technology startup delivering digital solutions and data-driven systems for business needs.',
            'Owned business strategy, product direction, client acquisition, and end-to-end team operations.',
            'Initiated and built web products including Board (project management), Flow, Spinofy (POS system), and Company Profile platforms.',
            'Drove business process automation, data analytics solutions, and alignment between client requirements and technical execution.',
          ],
        },
      },
    ],
  },
  {
    company: 'Digitaliz Yayasan Hasnur Centre',
    companyDesc: {
      id: 'Digital Support & Software Engineering Organization',
      en: 'Digital Support & Software Engineering Organization',
    },
    period: {
      id: 'April 2019 – Desember 2026 (7 tahun 9 bulan)',
      en: 'Apr 2019 – Dec 2026 (7 yrs 9 mos)',
    },
    location: {
      id: 'Banjarmasin & Yogyakarta',
      en: 'Banjarmasin & Yogyakarta',
    },
    logo: '/img/logo/digitaliz.png',
    roles: [
      {
        title: 'DevOps Manager & ELA Developer',
        period: {
          id: 'Januari 2025 – Desember 2026 · 2 tahun',
          en: 'Jan 2025 – Dec 2026 · 2 yrs',
        },
        points: {
          id: [
            'Mengelola infrastruktur cloud, otomatisasi deployment (CI/CD), keamanan sistem, dan keandalan server untuk aplikasi skala besar.',
            'Memimpin pengembangan platform ELA (Entry Level Assessment) by Guruinovatif, mulai dari arsitektur asesmen hingga optimasi performa.',
          ],
          en: [
            'Managed cloud infrastructure, deployment automation (CI/CD), system security, and server reliability for large-scale applications.',
            'Led development of the ELA (Entry Level Assessment) platform by Guruinovatif, from assessment architecture to performance optimization.',
          ],
        },
      },
      {
        title: 'Head of Programmer',
        period: {
          id: 'November 2021 – Desember 2026 · 5 tahun 2 bulan',
          en: 'Nov 2021 – Dec 2026 · 5 yrs 2 mos',
        },
        points: {
          id: [
            'Memimpin tim developer, merancang arsitektur perangkat lunak, dan memberikan konsultasi TI untuk meningkatkan kualitas proyek.',
            'Mengelola riset & pengembangan (R&D), otomatisasi proses, serta infrastruktur (GCP, AWS, Docker, GitHub Actions, Laravel, Vue, MySQL, MongoDB).',
          ],
          en: [
            'Led the developer team, designed software architecture, and provided IT consulting to elevate project quality.',
            'Managed R&D initiatives, process automation, and infrastructure (GCP, AWS, Docker, GitHub Actions, Laravel, Vue, MySQL, MongoDB).',
          ],
        },
      },
      {
        title: 'Programmer',
        period: {
          id: 'November 2019 – Oktober 2021 · 2 tahun',
          en: 'Nov 2019 – Oct 2021 · 2 yrs',
        },
        points: {
          id: [
            'Merancang, membangun, dan memelihara berbagai aplikasi web skala institusi menggunakan Laravel dan MySQL.',
            'Meraih penghargaan Best Employee 2021 di Yayasan Hasnur Centre atas dedikasi dan kontribusi kinerja.',
          ],
          en: [
            'Designed, built, and maintained institutional-scale web applications using Laravel and MySQL.',
            'Awarded Best Employee 2021 at Yayasan Hasnur Centre for dedication and performance impact.',
          ],
        },
      },
      {
        title: 'Web Developer Internship',
        period: {
          id: 'April 2019 – Oktober 2019 · 7 bulan',
          en: 'Apr 2019 – Oct 2019 · 7 mos',
        },
        points: {
          id: [
            'Membangun dan memelihara situs web resmi untuk Digitaliz, Politeknik Hasnur, dan Global Islamic Boarding School (GIBS) menggunakan CodeIgniter dan MySQL.',
          ],
          en: [
            'Built and maintained official websites for Digitaliz, Politeknik Hasnur, and Global Islamic Boarding School (GIBS) using CodeIgniter and MySQL.',
          ],
        },
      },
    ],
  },
  {
    company: 'Guruinovatif.id',
    companyDesc: {
      id: 'Platform EdTech & Pengembangan Kompetensi Guru',
      en: 'EdTech & Teacher Competency Platform',
    },
    period: {
      id: 'Maret 2020 – Desember 2024 (4 tahun 10 bulan)',
      en: 'Mar 2020 – Dec 2024 (4 yrs 10 mos)',
    },
    location: {
      id: 'Yogyakarta',
      en: 'Yogyakarta',
    },
    logo: '/img/logo/guruinovatif.ico',
    roles: [
      {
        title: 'Technical Leader',
        period: {
          id: 'Maret 2020 – Desember 2024 · 4 tahun 10 bulan',
          en: 'Mar 2020 – Dec 2024 · 4 yrs 10 mos',
        },
        points: {
          id: [
            'Memimpin tim teknis dalam transformasi platform pembelajaran daring dari versi Guruinovatif 2.0 ke 3.0 dalam waktu 6 bulan.',
            'Merancang arsitektur teknologi yang skalabel (Laravel & MySQL) serta mengelola server dan database untuk menjaga stabilitas pengguna.',
            'Mengimplementasikan sistem otomatisasi WhatsApp untuk kebutuhan CRM (Customer Relationship Management).',
          ],
          en: [
            'Led the technical team in transforming the online learning platform from Guruinovatif 2.0 to 3.0 within 6 months.',
            'Designed scalable architecture (Laravel & MySQL) and managed servers and databases to maintain high user stability.',
            'Implemented WhatsApp automation workflows for Customer Relationship Management (CRM).',
          ],
        },
      },
    ],
  },
  {
    company: 'PT Goldenmulia Abadi Persada (Goldenmulia.com)',
    companyDesc: {
      id: 'Platform E-Commerce & Transaksi Emas Digital',
      en: 'Gold E-Commerce & Mobile Transaction Platform',
    },
    period: {
      id: 'September 2023 – Agustus 2024 (1 tahun)',
      en: 'Sep 2023 – Aug 2024 (1 yr)',
    },
    location: {
      id: 'Yogyakarta',
      en: 'Yogyakarta',
    },
    logo: '',
    roles: [
      {
        title: 'Backend Developer',
        period: {
          id: 'September 2023 – Agustus 2024 · 1 tahun',
          en: 'Sep 2023 – Aug 2024 · 1 yr',
        },
        points: {
          id: [
            'Merancang arsitektur backend dan RESTful API yang aman untuk platform e-commerce dan aplikasi mobile transaksi emas.',
            'Berkolaborasi dengan tim Mobile, UI/UX Designer, serta berdiskusi langsung dengan CEO dalam perancangan fitur aplikasi.',
            'Membangun dasbor manajemen kartu emas (gold card) dan situs web resmi goldenmulia.com menggunakan Laravel dan Vue.js.',
          ],
          en: [
            'Designed secure backend architecture and RESTful APIs for the e-commerce platform and gold transaction mobile app.',
            'Collaborated closely with Mobile, UI/UX Designers, and directly with the CEO on product feature design.',
            'Built the gold card management dashboard and official goldenmulia.com website using Laravel and Vue.js.',
          ],
        },
      },
    ],
  },
  {
    company: 'The New You Institute',
    companyDesc: {
      id: 'Perusahaan Pengembangan Budaya & Kepemimpinan',
      en: 'Culture & Leadership Development Company',
    },
    period: {
      id: 'Desember 2021 – Juli 2024 (2 tahun 8 bulan)',
      en: 'Dec 2021 – Jul 2024 (2 yrs 8 mos)',
    },
    location: {
      id: 'Banjarmasin (Remote)',
      en: 'Banjarmasin (Remote)',
    },
    logo: '/img/logo/tnyi.png',
    roles: [
      {
        title: 'Web Developer (Part-Time)',
        period: {
          id: 'Desember 2021 – Juli 2024 · 2 tahun 8 bulan',
          en: 'Dec 2021 – Jul 2024 · 2 yrs 8 mos',
        },
        points: {
          id: [
            'Mengembangkan dan memelihara platform Learning Management System (TNYI LMS) menggunakan Laravel dan Bootstrap.',
          ],
          en: [
            'Developed and maintained the Learning Management System (TNYI LMS) platform using Laravel and Bootstrap.',
          ],
        },
      },
    ],
  },
  {
    company: 'Kemendikbud RI',
    companyDesc: {
      id: 'Program Magang & Studi Independen Bersertifikat (MSIB)',
      en: 'Certified Internship & Independent Study Program (MSIB)',
    },
    period: {
      id: '2021 – 2024 (4 tahun)',
      en: '2021 – 2024 (4 yrs)',
    },
    logo: '/img/logo/msib.jpeg',
    roles: [
      {
        title: 'Mentor Program MSIB',
        period: {
          id: '2021 – 2024 · Batch 1 – 6',
          en: '2021 – 2024 · Batch 1 – 6',
        },
        points: {
          id: [
            'Membimbing mahasiswa peserta Program Web Developer MSIB angkatan (batch) 1 hingga 6 melalui pelatihan praktis dan lokakarya.',
            'Memberikan umpan balik personal untuk menjembatani kesenjangan keterampilan industri dan mempersiapkan peserta menuju dunia kerja.',
          ],
          en: [
            'Mentored university students in the MSIB Web Developer Program from Batch 1 through Batch 6 via hands-on training and workshops.',
            'Provided personalized feedback to bridge industry skill gaps and prepare participants for engineering careers.',
          ],
        },
      },
    ],
  },
]

export const AWARDS: Award[] = [
  {
    title: {
      id: 'Best Employee 2021',
      en: 'Best Employee 2021',
    },
    issuer: 'Yayasan Hasnur Centre',
    year: '2021',
  },
]

export const PROJECTS: Project[] = [
  {
    title: 'LMS BIM University',
    tag: 'Education Ecosystem',
    year: '2025',
    stack: ['Laravel', 'MySQL', 'Vue', 'Tailwind'],
    url: 'https://lms.bim.ac.id',
    image: '/img/projects/lms-bim.png',
    problem: {
      id: 'Data akademik yang terfragmentasi di berbagai sistem manual menyebabkan inefisiensi pelaporan dan kesulitan manajemen mahasiswa.',
      en: 'Fragmented academic data across multiple manual systems led to reporting inefficiencies and student management difficulties.',
    },
    solution: {
      id: 'Membangun ekosistem Unified Platform dengan sistem SSO (Single Sign-On) untuk sentralisasi data akademik, ujian online, dan analitik performa.',
      en: 'Building a Unified Platform ecosystem with SSO (Single Sign-On) for academic data centralization, online exams, and performance analytics.',
    },
    impact: {
      id: [
        'Reduksi 95% dalam entri data manual melalui integrasi sistem.',
        'Akses tunggal (SSO) untuk lebih dari 10.000 mahasiswa dan staf.',
        'Sentralisasi data yang menghasilkan laporan akademik real-time.',
        'Platform terpadu untuk e-learning, ujian, dan administrasi.',
      ],
      en: [
        '95% reduction in manual data entry through system integration.',
        'Single Sign-On (SSO) access for 10,000+ students and staff.',
        'Data centralization resulting in real-time academic reporting.',
        'Unified platform for e-learning, exams, and administration.',
      ],
    },
  },
  {
    title: 'ELA (Entry Level Assessment)',
    tag: 'EdTech Innovation',
    year: '2025',
    stack: ['Laravel', 'MySQL', 'Vue', 'Tailwind'],
    url: 'https://ela.guruinovatif.id',
    image: '/img/projects/ela.png',
    problem: {
      id: 'Belum adanya sistem asesuemen siswa yang komprehensif untuk menentukan arah minat, bakat, dan jenjang pendidikan secara konkret.',
      en: 'The absence of a comprehensive student assessment system to concretely determine interests, talents, and educational pathways.',
    },
    solution: {
      id: 'Pengembangan platform ELA yang mencakup rangkaian tes IQ, Gaya Belajar, Minat Bakat, hingga Profil Karakter selama 2 hari untuk menghasilkan rekomendasi jenjang, kampus, dan jurusan yang akurat.',
      en: 'Developing the ELA platform featuring a 2-day testing suite (IQ, Learning Styles, Interests/Talents, Character Profiles) providing accurate recommendations for levels, campuses, and majors.',
    },
    impact: {
      id: [
        'Laporan diagnostik komprehensif untuk ribuan siswa.',
        'Akurasi 90% dalam pemetaan minat dan bakat.',
        'Sentralisasi data hasil asesuemen untuk sekolah dan orang tua.',
      ],
      en: [
        'Comprehensive diagnostic reports for thousands of students.',
        '90% accuracy in interest and talent mapping.',
        'Centralized assessment data for schools and parents.',
      ],
    },
  },
  {
    title: 'ZEA RENT FLEET SYSTEM',
    tag: 'Industrial Fleet Management',
    year: '2026',
    stack: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind'],
    url: 'https://zea-rent.spinotek.com',
    image: '/img/projects/zea-rent.png',
    problem: {
      id: 'Kesulitan dalam pelacakan performa armada secara real-time, kalkulasi Mechanical Availability (MA) yang manual, serta minimnya analisis breakdown yang terintegrasi.',
      en: 'Difficulties in real-time fleet performance tracking, manual Mechanical Availability (MA) calculations, and lack of integrated breakdown analysis.',
    },
    solution: {
      id: 'Membangun Fleet System terintegrasi untuk pelacakan HM, manajemen shift, verifikasi Ground Test, otomatisasi kalkulasi MA/PA %, serta Analytics Center untuk analisis reliabilitas armada.',
      en: 'Building an integrated Fleet System for HM tracking, shift management, Ground Test verification, automated MA/PA % calculations, and an Analytics Center for fleet reliability analysis.',
    },
    impact: {
      id: [
        'Otomatisasi 100% kalkulasi Mechanical & Physical Availability.',
        'Monitoring real-time durasi breakdown dan tren reliabilitas.',
        'Analisis Pareto untuk identifikasi masalah unit paling dominan.',
      ],
      en: [
        '100% automation of Mechanical & Physical Availability calculations.',
        'Real-time monitoring of breakdown duration and reliability trends.',
        'Pareto analysis for dominant unit trouble identification.',
      ],
    },
  },
  {
    title: 'Board by Spinotek',
    tag: 'Collaboration Tool',
    year: '2025',
    stack: ['Laravel', 'Vue', 'MySQL', 'Tailwind'],
    url: 'https://board.spinotek.com',
    image: '/img/projects/board.png',
    problem: {
      id: 'Manajemen tugas yang tidak terstruktur sering kali menyebabkan hambatan komunikasi dan penurunan produktivitas tim pada proyek skala besar.',
      en: 'Unstructured task management often leads to communication bottlenecks and decreased team productivity on large-scale projects.',
    },
    solution: {
      id: 'Sistem manajemen kartu Kanban yang terinspirasi dari Trello, dirancang khusus untuk tim berkinerja tinggi dengan alur kerja yang sangat lancar dan responsif.',
      en: 'A Trello-inspired Kanban card management system, specifically designed for high-performance teams with ultra-smooth and responsive workflows.',
    },
    impact: {
      id: [
        'Peningkatan kecepatan kolaborasi tim hingga 50%.',
        'Visualisasi alur kerja real-time untuk transparansi penuh.',
        'Fitur manajemen tugas premium untuk tim profesional.',
      ],
      en: [
        'Up to 50% increase in team collaboration speed.',
        'Real-time workflow visualization for full transparency.',
        'Premium task management features for professional teams.',
      ],
    },
  },
  {
    title: 'SolarSolution by WBSTech',
    tag: 'Corporate & Catalog',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Alpine.js', 'Tailwind'],
    url: 'https://solarsolution.wbstech.id/',
    image: '',
    problem: {
      id: 'PT. Wahana Bangun Sesama membutuhkan platform digital resmi untuk menampilkan katalog produk energi surya serta profil perusahaan secara profesional dan mudah dikelola.',
      en: 'PT. Wahana Bangun Sesama needed an official digital platform to showcase its solar energy product catalog and company profile with an easy-to-manage CMS.',
    },
    solution: {
      id: 'Membangun website company profile dan katalog produk energi surya berbasis Laravel & Filament dengan manajemen media terstruktur serta optimasi SEO.',
      en: 'Built an official corporate website and solar energy product catalog powered by Laravel and Filament with structured media management and SEO optimization.',
    },
    impact: {
      id: [
        'Sentralisasi katalog produk energi surya dengan panel admin Filament.',
        'Optimasi SEO untuk visibilitas pencarian produk energi terbarukan.',
        'Tampilan modern dan responsif untuk presentasi B2B.',
      ],
      en: [
        'Centralized solar energy product catalog via a Filament admin panel.',
        'SEO optimization for renewable energy product discoverability.',
        'Modern, responsive presentation tailored for B2B clients.',
      ],
    },
  },
  {
    title: 'TalentaTrain',
    tag: 'EdTech Innovation',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Vue', 'Pinia'],
    url: 'https://talentatrain.com/',
    image: '',
    problem: {
      id: 'Kebutuhan platform pelatihan profesional yang mampu mengelola program training, konten artikel interaktif, serta pendaftaran peserta dalam satu ekosistem.',
      en: 'Need for a professional training platform capable of managing training programs, rich editorial content, and participant workflows in one unified system.',
    },
    solution: {
      id: 'Mengembangkan platform TalentaTrain dengan arsitektur Laravel, panel admin Filament, editor kaya fitur, serta manajemen state Pinia untuk pengalaman pengguna yang cepat.',
      en: 'Developed TalentaTrain using Laravel, Filament admin panel, rich content editing, and Pinia state management for a fast, seamless user experience.',
    },
    impact: {
      id: [
        'Pengelolaan program pelatihan dan konten lebih efisien melalui Filament.',
        'Optimasi cache publik dan SEO untuk menjangkau peserta lebih luas.',
        'Antarmuka interaktif berbasis Vue 3 dan Pinia.',
      ],
      en: [
        'Streamlined training program and content management via Filament.',
        'Public caching and SEO optimization for broader reach.',
        'Interactive user experience powered by Vue 3 and Pinia.',
      ],
    },
  },
  {
    title: 'Seva Transport',
    tag: 'Industrial Fleet Management',
    year: '2026',
    stack: ['Laravel', 'Vue', 'Pinia', 'Leaflet', 'Tailwind'],
    url: 'https://seva.spinotek.com/',
    image: '',
    problem: {
      id: 'Operasional transportasi membutuhkan sistem pemantauan rute, verifikasi dokumen QR, serta pelaporan perjalanan yang terintegrasi dan akurat.',
      en: 'Transport operations required an integrated system for route mapping, QR-based verification, and automated PDF trip reporting.',
    },
    solution: {
      id: 'Membangun aplikasi manajemen transportasi menggunakan Laravel API, Vue, Pinia, integrasi peta Leaflet, generator QR Code, dan ekspor laporan PDF otomatis.',
      en: 'Built a transport management platform combining Laravel API, Vue, Pinia, Leaflet interactive maps, QR code generation, and automated PDF reporting.',
    },
    impact: {
      id: [
        'Visualisasi rute dan titik operasional secara langsung dengan Leaflet.',
        'Otomatisasi dokumen PDF dan verifikasi berbasis QR Code.',
        'Autentikasi cepat dengan dukungan Google OAuth.',
      ],
      en: [
        'Direct route and operational point visualization with Leaflet.',
        'Automated PDF documentation and QR code verification.',
        'Fast onboarding with Google OAuth support.',
      ],
    },
  },
  {
    title: 'SIT BKI',
    tag: 'Enterprise System',
    year: '2026',
    stack: ['Laravel', 'Bootstrap', 'Sass'],
    url: 'https://sit-bki.on-forge.com/login',
    image: '',
    problem: {
      id: 'Diperlukan sistem informasi terpadu untuk mengelola dokumen, aset media internal, serta pencatatan aktivitas pengguna dengan kontrol akses yang ketat.',
      en: 'Required an integrated information system to manage internal media assets, documents, and auditable user activity logs with strict access control.',
    },
    solution: {
      id: 'Merancang Sistem Informasi Terpadu (SIT BKI) berbasis Laravel dengan manajemen media terstruktur, pencatatan activity log, dan autentikasi aman.',
      en: 'Architected the SIT BKI integrated information system on Laravel with structured media library management, comprehensive activity logging, and secure authentication.',
    },
    impact: {
      id: [
        'Audit trail lengkap atas setiap perubahan data melalui activity log.',
        'Manajemen file dan media internal yang terorganisir.',
        'Alur kerja operasional internal yang lebih tertib dan terukur.',
      ],
      en: [
        'Full audit trail across data mutations via activity logging.',
        'Organized internal file and media asset management.',
        'More structured and measurable internal operational workflows.',
      ],
    },
  },
  {
    title: 'Ficons Media',
    tag: 'Media & Commerce',
    year: '2026',
    stack: ['Laravel', 'React', 'Inertia', 'Tailwind', 'Horizon'],
    url: 'https://ficons-media.com/',
    image: '',
    problem: {
      id: 'Kebutuhan portal publikasi majalah digital sekaligus etalase produk dengan performa tinggi dan pemrosesan tugas latar belakang yang andal.',
      en: 'Needed a unified digital magazine portal and product showcase capable of high-speed rendering and reliable background job processing.',
    },
    solution: {
      id: 'Mengembangkan Ficons Media menggunakan arsitektur modern Laravel + Inertia.js + React, didukung Tailwind CSS serta Laravel Horizon untuk antrean proses.',
      en: 'Built Ficons Media on a modern Laravel + Inertia.js + React stack, styled with Tailwind CSS and backed by Laravel Horizon for background queue management.',
    },
    impact: {
      id: [
        'Navigasi SPA yang mulus antara konten majalah dan katalog produk.',
        'Pemrosesan background job terpantau rapi melalui Laravel Horizon.',
        'Dukungan QR Code terintegrasi untuk distribusi konten.',
      ],
      en: [
        'Seamless SPA navigation across magazine issues and product catalog.',
        'Monitored background job processing powered by Laravel Horizon.',
        'Integrated QR code support for content distribution.',
      ],
    },
  },
  {
    title: 'SpinoStrike',
    tag: 'Interactive Web App',
    year: '2026',
    stack: ['React', 'TypeScript', 'Three.js', 'Supabase'],
    url: 'https://spinostrike.vercel.app/',
    image: '',
    problem: {
      id: 'Mengeksplorasi pengalaman aplikasi web 3D interaktif dengan fisika real-time yang ringan dijalankan langsung di browser maupun sebagai PWA.',
      en: 'Exploring an interactive 3D web experience with real-time physics that runs smoothly in the browser and installs cleanly as a PWA.',
    },
    solution: {
      id: 'Membangun SpinoStrike menggunakan React, TypeScript, engine 3D Three.js, fisika Rapier3D, state Zustand, dan backend Supabase.',
      en: 'Built SpinoStrike with React, TypeScript, Three.js 3D rendering, Rapier3D physics simulation, Zustand state management, and Supabase backend.',
    },
    impact: {
      id: [
        'Simulasi fisika 3D real-time langsung di browser tanpa plugin tambahan.',
        'Mendukung mode instalasi Progressive Web App (PWA).',
        'Integrasi data dan skor berbasis Supabase.',
      ],
      en: [
        'Real-time 3D physics simulation directly in the browser.',
        'Installable Progressive Web App (PWA) support.',
        'Cloud persistence and leaderboard integration via Supabase.',
      ],
    },
  },
  {
    title: 'Belajar Bisnis Apotek (BBA)',
    tag: 'EdTech Innovation',
    year: '2026',
    stack: ['Laravel', 'Alpine.js', 'Tailwind'],
    url: 'https://bba.indahmedikaindonesia.co.id/',
    image: '',
    problem: {
      id: 'Para praktisi dan pemilik apotek membutuhkan platform belajar terstruktur untuk meningkatkan keterampilan bisnis, manajemen operasional, dan karir di industri farmasi.',
      en: 'Pharmacy practitioners and owners needed a structured learning platform to grow their business, operational management, and career skills.',
    },
    solution: {
      id: 'Membangun platform Belajar Bisnis Apotek dengan modul kelas daring, bank soal evaluasi, manajemen peserta & peran sales, serta notifikasi otomatis via WhatsApp.',
      en: 'Built the Belajar Bisnis Apotek platform featuring online class modules, evaluation question banks, sales & participant management, and automated WhatsApp notifications.',
    },
    impact: {
      id: [
        'Sentralisasi kelas dan materi bisnis apotek untuk peserta di berbagai daerah.',
        'Otomatisasi notifikasi pendaftaran dan pengingat kelas via WhatsApp.',
        'Evaluasi pembelajaran terukur melalui modul bank soal.',
      ],
      en: [
        'Centralized pharmacy business courses for learners nationwide.',
        'Automated enrollment and class reminders via WhatsApp.',
        'Measurable learning outcomes through integrated question banks.',
      ],
    },
  },
  {
    title: 'Umroh Bareng EPS Group',
    tag: 'Travel & Booking',
    year: '2026',
    stack: ['Laravel', 'Tailwind'],
    url: 'https://umrohbarengepsgroup.com/',
    image: '',
    problem: {
      id: 'Agen perjalanan Umroh membutuhkan platform web yang memudahkan calon jamaah memilih paket sekaligus melacak konversi leads dari tim agen via WhatsApp.',
      en: 'An Umrah travel agency needed a web platform that simplifies package discovery for pilgrims while tracking agent WhatsApp lead conversions.',
    },
    solution: {
      id: 'Mengembangkan platform Umroh Bareng EPS Group menggunakan Laravel & Tailwind CSS dengan halaman paket terstruktur, tracking klik WhatsApp per agen, dan optimasi SEO.',
      en: 'Developed Umroh Bareng EPS Group with Laravel & Tailwind CSS featuring structured package pages, per-agent WhatsApp lead tracking, and SEO optimization.',
    },
    impact: {
      id: [
        'Pelacakan performa leads WhatsApp per agen secara akurat.',
        'Informasi paket perjalanan Umroh yang jelas dan mobile-friendly.',
        'Kemudahan pengelolaan konten dan data wilayah Indonesia.',
      ],
      en: [
        'Accurate per-agent WhatsApp lead conversion tracking.',
        'Clear, mobile-friendly Umrah package discovery.',
        'Streamlined regional data and content management.',
      ],
    },
  },
  {
    title: 'Tambatan Kapal',
    tag: 'Industrial Fleet Management',
    year: '2026',
    stack: ['Nuxt', 'Vue', 'Supabase', 'Tailwind'],
    url: 'https://tambatan.vercel.app/',
    image: '',
    problem: {
      id: 'Pencatatan aktivitas tambatan kapal di lapangan sering terkendala akses dan membutuhkan aplikasi yang ringan, cepat, serta bisa dipakai seperti aplikasi native.',
      en: 'Field recording of vessel mooring operations needed a fast, lightweight application with native-like offline/PWA usability.',
    },
    solution: {
      id: 'Membangun aplikasi web PWA Tambatan Kapal menggunakan Nuxt, Vue, Tailwind CSS, dan database Supabase untuk sinkronisasi data lapangan secara cepat.',
      en: 'Built the Tambatan Kapal PWA using Nuxt, Vue, Tailwind CSS, and Supabase for fast, reliable field data synchronization.',
    },
    impact: {
      id: [
        'Dapat diinstal sebagai PWA untuk akses cepat langsung dari perangkat lapangan.',
        'Sinkronisasi data operasional kapal secara real-time dengan Supabase.',
        'Antarmuka ringkas dan responsif untuk penggunaan di lapangan.',
      ],
      en: [
        'Installable as a PWA for instant access on field devices.',
        'Real-time vessel mooring data synchronization via Supabase.',
        'Clean, responsive interface designed for field operators.',
      ],
    },
  },
]

export const ACTIVITIES: Activity[] = [
  {
    image: '/img/activities/with-bacary-sagna.jpg',
    title: {
      id: 'Berfoto dengan Bacary Sagna di GITEX Asia Singapore 🇸🇬',
      en: 'Met Bacary Sagna at GITEX Asia Singapore 🇸🇬',
    },
  },
  {
    image: '/img/activities/google-jakarta.jpeg',
    title: {
      id: 'Menerima Undangan Workshop dari Google Jakarta',
      en: 'Attended Invitational Workshop at Google Jakarta',
    },
  },
  {
    image: '/img/activities/evet-takalab-jogja.jpg',
    title: {
      id: 'Workshop "Before You Pitch: Build the Growth Logic" by TAKA Lab',
      en: 'Workshop "Before You Pitch: Build the Growth Logic" by TAKA Lab',
    },
  },
  {
    image: '/img/activities/present-lms-bim.jpg',
    title: {
      id: 'Presentasi LMS BIM di Bali',
      en: 'LMS BIM Presentation in Bali',
    },
  },
  {
    image: '/img/activities/visit-unisma.jpg',
    title: {
      id: 'Presentasi Platform E-Learning di UNISMA Malang',
      en: 'E-Learning Platform Presentation at UNISMA Malang',
    },
  },
  {
    image: '/img/activities/visit-pt-sologrenfoodindo.JPG',
    title: {
      id: 'Presentasi Platform HRIS + Live Tracking di PT Solo Gren Foodindo',
      en: 'HRIS + Live Tracking Presentation at PT Solo Gren Foodindo',
    },
  },
  {
    image: '/img/activities/event-with-qisqus.jpg',
    title: {
      id: 'Menghadiri Event Qisqus di Jogja',
      en: 'Attending Qisqus Event in Yogyakarta',
    },
  },
  {
    image: '/img/activities/devest-bandung.jpg',
    title: {
      id: 'Menghadiri Devest Bandung 2023',
      en: 'Attending Devest Bandung 2023',
    },
  },
  {
    image: '/img/activities/best-employee.jpeg',
    title: {
      id: 'Best Employee Yayasan Hasnur Centre 2021',
      en: 'Best Employee of Hasnur Centre Foundation 2021',
    },
  },
]

export const BOOKS: Book[] = [
  { title: 'The Diary of a CEO', author: 'Steven Bartlett', color: 'bg-slate-700', category: 'Leadership' },
  { title: 'Hit Refresh', author: 'Satya Nadella', color: 'bg-blue-400', category: 'Tech Culture' },
  { title: 'Psychology of Money', author: 'Morgan Housel', color: 'bg-emerald-500', category: 'Finance' },
  { title: 'The Lean Startup', author: 'Eric Ries', color: 'bg-sky-400', category: 'Entrepreneurship' },
  { title: 'Atomic Habits', author: 'James Clear', color: 'bg-teal-600', category: 'Productivity' },
  { title: 'Negotiation Made Simple', author: 'John Lowry', color: 'bg-amber-400', category: 'Soft Skills' },
  { title: 'Measure What Matters', author: 'John Doerr', color: 'bg-rose-400', category: 'Management' },
  { title: 'Limitless', author: 'Jim Kwik', color: 'bg-indigo-400', category: 'Cognitive' },
  { title: 'The Strategy Book', author: 'Max McKeown', color: 'bg-slate-400', category: 'Strategy' },
  { title: 'Jangan Jadi Pemimpin Sebelum Baca Buku Ini!', author: 'Rama S. Nugraha', color: 'bg-amber-600', category: 'Leadership' },
]
