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
    featured: true,
    date: '2026-04-20',
    year: '2026',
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
    featured: true,
    date: '2026-12-10',
    year: '2026',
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
    featured: true,
    date: '2026-12-15',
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
    featured: true,
    date: '2025-12-01',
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
    date: '2026-12-22',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Alpine.js', 'Tailwind'],
    url: 'https://solarsolution.wbstech.id/',
    image: '/img/projects/solarsolution-1.webp',
    images: [
      '/img/projects/solarsolution-1.webp',
      '/img/projects/solarsolution-2.webp',
      '/img/projects/solarsolution-3.webp',
    ],
    problem: {
      id: 'PT. Wahana Bangun Sesama membutuhkan platform digital resmi untuk menampilkan katalog produk energi surya serta profil perusahaan secara profesional dan mudah dikelola.',
      en: 'PT. Wahana Bangun Sesama needed an official digital platform to showcase its solar energy product catalog and company profile with an easy-to-manage CMS.',
    },
    solution: {
      id: 'Membangun website company profile dan katalog produk energi surya berbasis Laravel & Filament dengan manajemen media terstruktur, optimasi SEO, serta dukungan offline mode.',
      en: 'Built an official corporate website and solar energy product catalog powered by Laravel and Filament with structured media management, SEO optimization, and offline mode support.',
    },
    impact: {
      id: [
        'Sentralisasi katalog produk energi surya dengan panel admin Filament.',
        'Mendukung offline mode sehingga katalog dan informasi produk tetap dapat diakses saat koneksi terbatas.',
        'Optimasi SEO untuk visibilitas pencarian produk energi terbarukan.',
        'Tampilan modern dan responsif untuk presentasi B2B.',
      ],
      en: [
        'Centralized solar energy product catalog via a Filament admin panel.',
        'Offline mode support so the catalog and product details remain accessible under limited connectivity.',
        'SEO optimization for renewable energy product discoverability.',
        'Modern, responsive presentation tailored for B2B clients.',
      ],
    },
  },
  {
    title: 'TalentaTrain',
    tag: 'Corporate & Catalog',
    date: '2026-12-22',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Vue', 'Pinia'],
    url: 'https://talentatrain.com/',
    image: '/img/projects/talentatrain.webp',
    problem: {
      id: 'Talenta Traincom Indonesia membutuhkan website company profile modern untuk menampilkan profil lembaga, katalog program pelatihan korporat, skema sertifikasi BNSP, jadwal, dan galeri kegiatan.',
      en: 'Talenta Traincom Indonesia needed a modern company profile website to showcase its institution profile, corporate training catalog, BNSP certification schemes, schedules, and activity gallery.',
    },
    solution: {
      id: 'Membangun website company profile dengan Laravel, panel admin Filament untuk pengelolaan konten dinamis (program, jadwal, artikel, galeri), serta antarmuka responsif berbasis Vue & Pinia.',
      en: 'Built a company profile website with Laravel, a Filament admin panel for dynamic content management (programs, schedules, articles, gallery), and a responsive Vue & Pinia frontend.',
    },
    impact: {
      id: [
        'Informasi program pelatihan dan 59+ skema sertifikasi BNSP tersaji rapi dan mudah diakses.',
        'Pengelolaan konten halaman, artikel, jadwal, dan galeri lebih praktis melalui Filament CMS.',
        'Optimasi cache publik dan SEO untuk mendukung visibilitas mitra korporasi.',
      ],
      en: [
        'Training programs and 59+ BNSP certification schemes presented clearly and accessibly.',
        'Streamlined management of pages, articles, schedules, and galleries via Filament CMS.',
        'Public caching and SEO optimization to support corporate partner visibility.',
      ],
    },
  },
  {
    title: 'Seva Transport',
    tag: 'Industrial Fleet Management',
    date: '2026-12-13',
    year: '2026',
    stack: ['Laravel', 'Vue', 'Pinia', 'Leaflet', 'Tailwind'],
    url: 'https://seva.spinotek.com/',
    image: '/img/projects/seva-transport-1.webp',
    images: [
      '/img/projects/seva-transport-1.webp',
      '/img/projects/seva-transport-2.webp',
      '/img/projects/seva-transport-3.webp',
      '/img/projects/seva-transport-4.webp',
    ],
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
    date: '2026-12-11',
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
    date: '2026-11-20',
    year: '2026',
    stack: ['Laravel', 'React', 'Inertia', 'Tailwind', 'Horizon'],
    url: 'https://ficons-media.com/',
    image: '/img/projects/ficons.webp',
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
    tag: 'Multiplayer Web Game',
    date: '2026-11-07',
    year: '2026',
    stack: ['React', 'TypeScript', 'Three.js', 'Supabase'],
    url: 'https://spinostrike.vercel.app/',
    image: '/img/projects/spinostrike-1.webp',
    images: [
      '/img/projects/spinostrike-1.webp',
      '/img/projects/spinostrike-2.webp',
    ],
    problem: {
      id: 'Menghadirkan game tactical FPS 3D multiplayer yang bisa langsung dimainkan di browser laptop maupun smartphone tanpa perlu install client berat.',
      en: 'Delivering a 3D tactical multiplayer FPS game playable directly in desktop and mobile browsers without heavy native client downloads.',
    },
    solution: {
      id: 'Membangun SpinoStrike sebagai game multiplayer berbasis web dengan React, TypeScript, Three.js, fisika Rapier3D, state Zustand, serta backend Supabase — lengkap dengan mode Online Multiplayer, Offline vs Bots, pilihan senjata & map, serta dukungan PWA.',
      en: 'Built SpinoStrike as a web-based multiplayer FPS game with React, TypeScript, Three.js, Rapier3D physics, Zustand state, and Supabase — featuring Online Multiplayer, Offline vs Bots, weapon loadouts, maps, and PWA support.',
    },
    impact: {
      id: [
        'Gameplay 3D FPS real-time dengan dukungan Online Multiplayer dan mode Offline vs Bots langsung di browser.',
        'Kontrol responsif untuk laptop (keyboard & mouse) maupun smartphone, serta bisa di-install sebagai PWA.',
        'Sistem loadout senjata, radar taktis, kendaraan tempur, dan sinkronisasi data pemain via Supabase.',
      ],
      en: [
        'Real-time 3D FPS gameplay supporting both Online Multiplayer and Offline vs Bots directly in the browser.',
        'Responsive controls for desktop (keyboard & mouse) and mobile devices, installable as a PWA.',
        'Weapon loadouts, tactical radar, combat vehicles, and player data sync powered by Supabase.',
      ],
    },
  },
  {
    title: 'Belajar Bisnis Apotek (BBA)',
    tag: 'EdTech Innovation',
    date: '2025-11-01',
    year: '2025',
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
    date: '2026-05-13',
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
    date: '2026-04-28',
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
  {
    title: 'Spinotek ERP',
    tag: 'Enterprise System',
    date: '2026-12-22',
    year: '2026',
    stack: ['Laravel', 'Vue', 'Horizon', 'Tailwind'],
    url: 'https://erp.spinotek.com/',
    image: '/img/projects/spinotek-erp-1.webp',
    images: [
      '/img/projects/spinotek-erp-1.webp',
      '/img/projects/spinotek-erp-2.webp',
      '/img/projects/spinotek-erp-3.webp',
    ],
    problem: {
      id: 'Perusahaan membutuhkan sistem ERP terpadu yang mampu menangani banyak unit bisnis (multi-tenant) dalam satu arsitektur modular yang tetap cepat dan mudah dirawat.',
      en: 'Enterprises needed a unified ERP system capable of serving multiple business units (multi-tenant) within a fast, maintainable modular architecture.',
    },
    solution: {
      id: 'Merancang Spinotek ERP dengan arsitektur Multi-Tenant Modular Monolith berbasis Laravel dan Vue 3, dilengkapi pemrosesan antrean Horizon serta ekspor dokumen PDF.',
      en: 'Architected Spinotek ERP as a Multi-Tenant Modular Monolith on Laravel and Vue 3, complete with Laravel Horizon queue processing and automated PDF reporting.',
    },
    impact: {
      id: [
        'Sentralisasi operasional lintas modul bisnis dalam satu platform multi-tenant.',
        'Pemrosesan background job skala besar terpantau melalui Laravel Horizon.',
        'Pelaporan operasional dan dokumen bisnis otomatis berbasis PDF.',
      ],
      en: [
        'Centralized operations across business modules inside one multi-tenant platform.',
        'High-volume background job processing monitored via Laravel Horizon.',
        'Automated operational and business PDF document reporting.',
      ],
    },
  },
  {
    title: 'Guruinovatif.id 3.0',
    tag: 'EdTech Innovation',
    date: '2026-04-22',
    year: '2024',
    stack: ['Laravel', 'Vue', 'MySQL', 'Tailwind'],
    url: 'https://guruinovatif.id/',
    image: '',
    problem: {
      id: 'Platform pembelajaran guru berskala nasional membutuhkan transformasi arsitektur dari versi 2.0 ke 3.0 agar mampu menampung lonjakan trafik, sertifikasi otomatis, dan manajemen sekolah.',
      en: 'A nationwide teacher learning platform required an architectural transformation from v2.0 to v3.0 to handle traffic growth, automated certification, and school management.',
    },
    solution: {
      id: 'Memimpin transformasi teknis Guruinovatif 3.0 berbasis Laravel, MySQL, dan Vue dengan optimasi performa database, generator sertifikat otomatis, serta integrasi CRM WhatsApp.',
      en: 'Led the technical transformation of Guruinovatif 3.0 on Laravel, MySQL, and Vue with database optimization, automated certificate generation, and WhatsApp CRM integration.',
    },
    impact: {
      id: [
        'Berhasil menyelesaikan migrasi penuh dari versi 2.0 ke 3.0 dalam 6 bulan.',
        'Melayani puluhan ribu guru dan institusi pendidikan di seluruh Indonesia.',
        'Stabilitas server dan database terjaga pada event webinar & pelatihan besar.',
      ],
      en: [
        'Completed full platform migration from v2.0 to v3.0 within 6 months.',
        'Served tens of thousands of teachers and educational institutions nationwide.',
        'Maintained high server and database stability during large-scale webinars.',
      ],
    },
  },
  {
    title: 'Spinofy',
    tag: 'SaaS & POS',
    date: '2026-10-07',
    year: '2026',
    stack: ['Laravel', 'Inertia', 'Vue', 'Horizon'],
    url: 'https://app.spinofy.id/',
    image: '',
    problem: {
      id: 'Pelaku usaha retail dan F&B membutuhkan sistem kasir (POS) serta manajemen operasional yang responsif, modern, dan mampu memproses transaksi tanpa hambatan.',
      en: 'Retail and F&B businesses needed a responsive, modern Point of Sale (POS) and operational platform capable of handling fast daily transactions.',
    },
    solution: {
      id: 'Mengembangkan Spinofy menggunakan arsitektur SPA Laravel + Inertia.js + Vue 3 dengan pemrosesan latar belakang Horizon untuk sinkronisasi stok dan laporan transaksi.',
      en: 'Built Spinofy on a Laravel + Inertia.js + Vue 3 SPA architecture backed by Horizon queues for inventory synchronization and transaction reporting.',
    },
    impact: {
      id: [
        'Pengalaman kasir SPA yang cepat dan responsif di berbagai perangkat.',
        'Pencatatan transaksi, stok, dan laporan penjualan tersinkronisasi real-time.',
        'Arsitektur siap berkembang untuk kebutuhan multi-cabang bisnis.',
      ],
      en: [
        'Fast, responsive SPA cashier workflow across desktop and tablet devices.',
        'Real-time synchronization of sales transactions, inventory, and reports.',
        'Scalable architecture ready for multi-branch business expansion.',
      ],
    },
  },
  {
    title: 'Kickpreneur',
    tag: 'EdTech Innovation',
    date: '2026-09-21',
    year: '2026',
    stack: ['Laravel', 'Inertia', 'Vue', 'Tailwind'],
    url: 'https://kickpreneur.spinotek.com/',
    image: '',
    problem: {
      id: 'Dibutuhkan platform pengembangan kewirausahaan modern dengan pengalaman login aman (termasuk Passkeys) dan antarmuka interaktif untuk para founder maupun peserta program.',
      en: 'Needed a modern entrepreneurship platform with passwordless Passkey authentication and an interactive SPA interface for founders and program participants.',
    },
    solution: {
      id: 'Membangun Kickpreneur dengan Laravel, Inertia.js, Vue 3, Laravel Fortify, dan dukungan autentikasi Passkeys serta optimasi SEO.',
      en: 'Developed Kickpreneur using Laravel, Inertia.js, Vue 3, Laravel Fortify, Passkey authentication, and SEO tooling.',
    },
    impact: {
      id: [
        'Mendukung login modern tanpa kata sandi melalui Passkeys.',
        'Antarmuka SPA yang mulus untuk materi dan aktivitas kewirausahaan.',
        'Fondasi autentikasi dan otorisasi yang aman dan terstandar.',
      ],
      en: [
        'Supports modern passwordless sign-in via Passkeys.',
        'Smooth SPA experience for entrepreneurship modules and activities.',
        'Secure, standardized authentication and authorization foundation.',
      ],
    },
  },
  {
    title: 'Greenville Web',
    tag: 'Corporate & Catalog',
    date: '2026-11-10',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Tailwind'],
    url: 'https://greenville.id/',
    image: '',
    problem: {
      id: 'Diperlukan website resmi dan katalog properti dengan pengelolaan aset media yang rapi serta kontrol SEO untuk meningkatkan konversi calon pembeli.',
      en: 'Required an official corporate website and property catalog with clean media asset management and SEO controls to drive buyer inquiries.',
    },
    solution: {
      id: 'Membangun platform Greenville berbasis Laravel, panel admin Filament, Spatie Media Library, dan Tailwind CSS.',
      en: 'Built the Greenville platform using Laravel, Filament admin panel, Spatie Media Library, and Tailwind CSS.',
    },
    impact: {
      id: [
        'Pengelolaan galeri dan katalog properti lebih mudah lewat Filament.',
        'Optimasi SEO dan struktur halaman yang ramah pencarian.',
        'Tampilan visual bersih dan responsif di perangkat mobile.',
      ],
      en: [
        'Effortless property catalog and gallery management through Filament.',
        'Search-friendly page structure and SEO optimization.',
        'Clean, mobile-responsive visual presentation.',
      ],
    },
  },
  {
    title: 'Innovera',
    tag: 'Corporate & Catalog',
    date: '2026-09-05',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Tailwind'],
    url: 'https://innovera.co.id/',
    image: '',
    problem: {
      id: 'Innovera membutuhkan landing platform korporat yang profesional, cepat dimuat, dan kontennya mudah diperbarui oleh tim internal tanpa bantuan developer.',
      en: 'Innovera needed a fast, professional corporate landing platform whose content could be updated effortlessly by internal teams.',
    },
    solution: {
      id: 'Mengembangkan website korporat Innovera menggunakan Laravel, Tailwind CSS, dan Filament CMS lengkap dengan manajemen SEO.',
      en: 'Developed Innovera’s corporate platform with Laravel, Tailwind CSS, and a Filament CMS complete with SEO management.',
    },
    impact: {
      id: [
        'Tim internal dapat memperbarui konten halaman secara mandiri lewat Filament.',
        'Performa halaman ringan dengan desain modern.',
        'Integrasi metadata SEO untuk visibilitas merek.',
      ],
      en: [
        'Internal teams can update landing content independently via Filament.',
        'Lightweight page performance with a modern visual layout.',
        'Built-in SEO metadata management for brand visibility.',
      ],
    },
  },
  {
    title: 'RekaBisnis',
    tag: 'Corporate & Catalog',
    date: '2026-12-13',
    year: '2026',
    stack: ['Laravel', 'Vue', 'Tailwind'],
    url: 'https://rekabisnis.spinotek.com/',
    image: '/img/projects/rekabisnis-1.webp',
    images: [
      '/img/projects/rekabisnis-1.webp',
      '/img/projects/rekabisnis-2.webp',
      '/img/projects/rekabisnis-3.webp',
    ],
    problem: {
      id: 'Pelaku UMKM di berbagai daerah membutuhkan etalase digital terkurasi yang memudahkan calon pembeli menemukan produk lokal berdasarkan kategori, wilayah, dan memesan langsung ke pemilik usaha.',
      en: 'Indonesian MSMEs across regions needed a curated digital showcase making it easy for buyers to discover local products by sector and region, and order directly from business owners.',
    },
    solution: {
      id: 'Membangun platform RekaBisnis dengan Laravel, Vue, dan Tailwind CSS yang menghadirkan direktori UMKM, katalog produk lengkap dengan filter multi-sektor & wilayah Indonesia, keranjang, serta pemesanan langsung via WhatsApp.',
      en: 'Built RekaBisnis with Laravel, Vue, and Tailwind CSS featuring a verified MSME directory, multi-sector & Indonesian regional product catalog, cart flow, and direct WhatsApp ordering.',
    },
    impact: {
      id: [
        'Menghubungkan produk UMKM Nusantara lintas sektor (batik, kopi, kuliner, kriya) dengan pembeli.',
        'Eksplorasi berbasis wilayah Indonesia dan filter katalog yang cepat serta responsif.',
        'Alur pemesanan langsung ke WhatsApp pemilik UMKM tanpa perantara rumit.',
      ],
      en: [
        'Connects Indonesian MSME products across sectors (batik, coffee, culinary, crafts) with buyers.',
        'Fast, responsive regional exploration and multi-sector catalog filtering.',
        'Direct WhatsApp ordering flow connecting buyers straight to MSME owners.',
      ],
    },
  },
  {
    title: 'Spinotek Official Platform',
    tag: 'Corporate & Catalog',
    date: '2026-10-12',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Alpine.js', 'Tailwind'],
    url: 'https://spinotek.com/',
    image: '/img/projects/spinotek.webp',
    problem: {
      id: 'PT Spektrum Inovasi Teknologi membutuhkan hub digital utama untuk memperkenalkan layanan, portofolio produk, serta penawaran solusi digital kepada klien.',
      en: 'PT Spektrum Inovasi Teknologi needed a central digital hub to showcase services, product suites, and digital solution proposals to clients.',
    },
    solution: {
      id: 'Membangun platform resmi Spinotek menggunakan Laravel, Filament, Alpine.js, Tailwind CSS, dan ekspor dokumen PDF otomatis.',
      en: 'Built Spinotek’s official platform with Laravel, Filament, Alpine.js, Tailwind CSS, and automated PDF document generation.',
    },
    impact: {
      id: [
        'Menjadi etalase utama produk ekosistem Spinotek (Board, ERP, Spinofy, ZEA Rent).',
        'Pengelolaan konten layanan dan portofolio terpusat di Filament.',
        'Optimasi SEO dan pengalaman interaktif yang ringan.',
      ],
      en: [
        'Serves as the primary showcase for the Spinotek product ecosystem.',
        'Centralized service and portfolio content management in Filament.',
        'SEO-optimized pages with lightweight interactive components.',
      ],
    },
  },
  {
    title: 'WBSTech Official Web',
    tag: 'Corporate & Catalog',
    date: '2026-01-24',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Tailwind'],
    url: 'https://wbstech.id/',
    image: '',
    problem: {
      id: 'WBSTech memerlukan portal korporat resmi untuk mempresentasikan layanan teknologi, dokumentasi produk, dan profil perusahaan secara terpercaya.',
      en: 'WBSTech needed an official corporate portal to present its technology services, product documentation, and company profile.',
    },
    solution: {
      id: 'Mengembangkan website resmi WBSTech berbasis Laravel, Filament CMS, Media Library, dan Tailwind CSS.',
      en: 'Developed WBSTech’s official website on Laravel, Filament CMS, Media Library, and Tailwind CSS.',
    },
    impact: {
      id: [
        'Manajemen konten korporat dan media terstruktur melalui Filament.',
        'Tampilan modern dengan fokus kejelasan informasi produk.',
        'Siap diintegrasikan dengan lini produk turunan seperti SolarSolution.',
      ],
      en: [
        'Structured corporate content and media management via Filament.',
        'Modern presentation focused on product clarity.',
        'Seamlessly aligned with spin-off product lines like SolarSolution.',
      ],
    },
  },
  {
    title: 'Xcelino Platform',
    tag: 'Corporate & Catalog',
    date: '2026-12-18',
    year: '2026',
    stack: ['Laravel', 'Filament', 'Tailwind'],
    url: 'https://xcelino.com/',
    image: '/img/projects/xcelino-1.webp',
    images: [
      '/img/projects/xcelino-1.webp',
      '/img/projects/xcelino-2.webp',
      '/img/projects/xcelino-3.webp',
    ],
    problem: {
      id: 'Xcelino membutuhkan platform web resmi untuk menampilkan lini produk, layanan, serta informasi perusahaan dengan standar keandalan dan backup data yang baik.',
      en: 'Xcelino needed an official web platform to showcase its product lines, services, and corporate presence with reliable data backup.',
    },
    solution: {
      id: 'Membangun platform Xcelino menggunakan Laravel, Filament admin, optimasi SEO, serta otomasi backup sistem.',
      en: 'Built the Xcelino platform using Laravel, Filament admin, SEO optimization, and automated system backups.',
    },
    impact: {
      id: [
        'Meningkatkan kredibilitas digital merek Xcelino di hadapan klien korporat.',
        'Pengelolaan katalog produk dan konten cepat melalui Filament.',
        'Keamanan data terjamin dengan integrasi backup otomatis.',
      ],
      en: [
        'Strengthened Xcelino’s digital credibility for enterprise clients.',
        'Fast product catalog and content updates through Filament.',
        'Protected data integrity with automated backup integration.',
      ],
    },
  },
  {
    title: 'Xiva — Xcelino After-Sales Service',
    tag: 'Enterprise System',
    date: '2026-12-21',
    year: '2026',
    stack: ['Laravel', 'Vue', 'Horizon', 'Bootstrap'],
    url: 'https://service.xcelino.com/login',
    image: '/img/projects/xiva-2.webp',
    images: [
      '/img/projects/xiva-1.webp',
      '/img/projects/xiva-2.webp',
      '/img/projects/xiva-3.webp',
    ],
    problem: {
      id: 'Layanan purna jual (after-sales) produk Xcelino membutuhkan pelacakan unit pelanggan, penugasan teknisi lapangan, berita acara servis, dan komunikasi real-time yang terpusat.',
      en: 'Xcelino’s after-sales operations needed centralized tracking for customer units, technician assignments, service reports, and real-time support communication.',
    },
    solution: {
      id: 'Membangun portal after-sales Xiva dengan manajemen unit pelanggan & PIC, sistem tiket & penugasan teknisi, service report, serta live chat real-time berbasis Laravel Reverb & Echo.',
      en: 'Built the Xiva after-sales portal featuring customer unit & PIC onboarding, ticketing & technician dispatch, service reports, and real-time live chat powered by Laravel Reverb and Echo.',
    },
    impact: {
      id: [
        'Komunikasi tiket real-time dengan status terkirim/dibaca antara pelanggan dan teknisi.',
        'Pelacakan riwayat unit pelanggan, wilayah operasional, dan dokumen servis terpusat.',
        'Dilengkapi floating chat widget dan feedback kepuasan layanan purna jual.',
      ],
      en: [
        'Real-time ticket messaging with delivered/read receipts between clients and technicians.',
        'Centralized tracking of customer units, operational regions, and service documents.',
        'Includes a floating support chat widget and post-service customer feedback.',
      ],
    },
  },
  {
    title: 'The New You Institute',
    tag: 'EdTech Innovation',
    date: '2026-06-01',
    year: '2026',
    stack: ['Laravel', 'MySQL'],
    url: 'https://thenewyou.id/',
    image: '',
    problem: {
      id: 'Individu maupun organisasi membutuhkan satu platform terpadu untuk mengakses pembelajaran video, e-book, webinar, dan pelatihan offline secara terstruktur.',
      en: 'Individuals and organizations needed a unified learning hub to access video courses, e-books, webinars, and offline workshops in one place.',
    },
    solution: {
      id: 'Mengembangkan platform pembelajaran The New You Institute berbasis Laravel & MySQL dengan modul Video Learning, katalog E-Book, jadwal Webinar, Workshop offline, dan portal Artikel.',
      en: 'Developed The New You Institute platform on Laravel and MySQL featuring Video Learning modules, an E-Book catalog, Webinar schedules, offline Workshops, and an Articles hub.',
    },
    impact: {
      id: [
        'Menyatukan pembelajaran mandiri (video & e-book) dengan kelas live (webinar & workshop).',
        'Memudahkan organisasi dan individu mengembangkan kompetensi dalam satu platform.',
        'Pengelolaan konten pembelajaran dan artikel terintegrasi di database MySQL.',
      ],
      en: [
        'Unifies self-paced learning (videos & e-books) with live webinars and offline workshops.',
        'Empowers individuals and organizations to grow competencies from a single hub.',
        'Integrated course and editorial content management backed by MySQL.',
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
