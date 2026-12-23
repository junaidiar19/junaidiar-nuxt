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
    image: '/img/projects/lms-bim.webp',
    problem: {
      id: 'Data akademik yang tersebar di berbagai catatan dan sistem terpisah membuat proses pelaporan, ujian, dan administrasi mahasiswa berjalan lambat.',
      en: 'Academic records scattered across separate systems slowed down student administration, exams, and institutional reporting.',
    },
    solution: {
      id: 'Membangun ekosistem kampus terpadu dengan satu akun login (SSO) untuk mengakses perkuliahan online, ujian, manajemen kelas, dan laporan akademik secara terpusat.',
      en: 'Built a unified campus ecosystem with Single Sign-On (SSO) connecting online learning, exams, classroom management, and academic reporting in one place.',
    },
    impact: {
      id: [
        'Mengurangi input data berulang antar unit karena seluruh data akademik sudah terhubung.',
        'Satu akses login untuk ribuan mahasiswa, dosen, dan staf administrasi.',
        'Laporan akademik dan progres kelas tersedia lebih cepat secara real-time.',
      ],
      en: [
        'Eliminated duplicate data entry across departments by unifying academic records.',
        'Single login access for thousands of students, lecturers, and staff.',
        'Real-time academic and classroom progress reporting.',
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
    image: '/img/projects/ela.webp',
    problem: {
      id: 'Sekolah dan orang tua sering kesulitan memetakan potensi siswa secara objektif sebelum menentukan jurusan atau jenjang pendidikan berikutnya.',
      en: 'Schools and parents often struggled to map student potential objectively before choosing the next educational track or major.',
    },
    solution: {
      id: 'Menghadirkan platform asesmen terstruktur selama 2 hari (tes IQ, gaya belajar, minat bakat, dan profil karakter) yang langsung menghasilkan rekomendasi jurusan serta kampus.',
      en: 'Built a structured 2-day assessment platform (IQ, learning styles, interests, and character profile) that generates tailored major and campus recommendations.',
    },
    impact: {
      id: [
        'Membantu ribuan siswa mendapatkan gambaran potensi dan arah jurusan yang lebih jelas.',
        'Laporan hasil tes tersaji rapi dan mudah dipahami oleh sekolah maupun orang tua.',
        'Menghemat waktu tim konseling sekolah dalam merekap hasil asesmen.',
      ],
      en: [
        'Helps thousands of students gain clear direction on their strengths and study paths.',
        'Diagnostic reports are neatly structured for both schools and parents.',
        'Saves school counseling teams significant time in compiling assessment results.',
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
    image: '/img/projects/zea-rent.webp',
    problem: {
      id: 'Rekap jam kerja alat berat (HM), catatan breakdown, dan perhitungan kesiapan armada masih dikerjakan manual sehingga rawan selisih dan lambat dipantau manajemen.',
      en: 'Heavy equipment hour-meter (HM) logs, breakdown records, and fleet readiness calculations were handled manually, making reporting slow and error-prone.',
    },
    solution: {
      id: 'Membangun sistem operasional armada untuk mencatat HM harian, shift kerja, verifikasi Ground Test, serta menghitung otomatis rasio kesiapan (MA/PA) di Analytics Center.',
      en: 'Built a fleet operations system to record daily HM, shift logs, and Ground Test checks while automatically calculating availability ratios (MA/PA) in an Analytics Center.',
    },
    impact: {
      id: [
        'Perhitungan Mechanical & Physical Availability berjalan otomatis dari data lapangan.',
        'Manajemen dapat memantau durasi breakdown dan unit yang paling sering bermasalah.',
        'Mempercepat pengambilan keputusan perawatan unit sebelum menghambat proyek.',
      ],
      en: [
        'Mechanical & Physical Availability metrics are calculated automatically from field logs.',
        'Management can track breakdown durations and recurring unit issues at a glance.',
        'Speeds up preventive maintenance decisions before downtime impacts operations.',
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
    image: '/img/projects/board.webp',
    problem: {
      id: 'Pembagian tugas tim yang masih mengandalkan chat atau spreadsheet terpisah sering membuat progres pekerjaan sulit dilacak dan rawan miskomunikasi.',
      en: 'Managing team tasks across scattered chats and spreadsheets made project progress hard to track and caused frequent miscommunication.',
    },
    solution: {
      id: 'Menghadirkan papan kerja visual berbasis Kanban agar tim dapat membagi tugas, mengatur prioritas, dan memantau progres setiap proyek secara langsung.',
      en: 'Created a visual Kanban workspace enabling teams to assign tasks, set priorities, and track project progress in real time.',
    },
    impact: {
      id: [
        'Seluruh anggota tim bisa melihat status pekerjaan tanpa perlu tanya-jawab berulang.',
        'Pembaruan progres kartu terasa ringan dan langsung tersinkronisasi.',
        'Alur kerja proyek lebih tertib dari perencanaan hingga selesai.',
      ],
      en: [
        'Every team member sees task status clearly without constant follow-up.',
        'Smooth, responsive card updates keep everyone aligned.',
        'Keeps project workflows organized from planning to completion.',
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
      id: 'Calon pembeli B2B maupun rumah tangga sering kesulitan menghitung kapasitas panel surya yang tepat dan membandingkan spesifikasi produk sebelum berkonsultasi.',
      en: 'Prospective B2B and residential buyers often struggled to estimate the right solar capacity and compare product specifications before consulting.',
    },
    solution: {
      id: 'Membangun etalase produk energi surya yang dilengkapi kalkulator kebutuhan daya, simulasi hemat BBM, fitur bandingkan produk, serta dukungan akses offline.',
      en: 'Built a solar product showcase equipped with a daily load calculator, fuel-savings simulator, side-by-side product comparison, and offline catalog access.',
    },
    impact: {
      id: [
        'Calon pelanggan bisa langsung menghitung estimasi kebutuhan daya dan penghematan sebelum menghubungi tim sales.',
        'Katalog dan informasi produk tetap dapat dibuka di area dengan koneksi internet terbatas.',
        'Tim internal mudah memperbarui daftar produk, artikel edukasi, dan FAQ secara mandiri.',
      ],
      en: [
        'Buyers can estimate daily power needs and savings before reaching out to sales.',
        'Catalog and product specs remain accessible even in areas with limited connectivity.',
        'Internal teams can update products, educational posts, and FAQs independently.',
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
      id: 'Talenta Traincom Indonesia membutuhkan profil perusahaan resmi yang menyajikan informasi program pelatihan korporat, puluhan skema sertifikasi BNSP, dan jadwal secara kredibel.',
      en: 'Talenta Traincom Indonesia needed an official company profile presenting its corporate training programs, dozens of BNSP certification schemes, and schedules credibly.',
    },
    solution: {
      id: 'Membangun website company profile lengkap dengan katalog program, halaman sertifikasi BNSP, jadwal pelatihan, profil trainer, galeri, serta panel admin untuk pembaruan konten.',
      en: 'Built a company profile website featuring training catalogs, BNSP certification directories, schedules, trainer profiles, galleries, and an admin panel for content updates.',
    },
    impact: {
      id: [
        'Mitra korporat dapat meninjau 59+ skema sertifikasi BNSP dan jadwal pelatihan dengan cepat.',
        'Tim internal dapat mengelola artikel, jadwal, testimoni, dan galeri kegiatan tanpa bantuan developer.',
        'Memperkuat kredibilitas lembaga saat proses penawaran ke klien perusahaan.',
      ],
      en: [
        'Corporate partners can browse 59+ BNSP certification schemes and training schedules with ease.',
        'Internal staff can update articles, schedules, testimonials, and galleries without developer help.',
        'Strengthens institutional credibility during corporate client proposals.',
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
      id: 'Penumpang shuttle antar kota sering kesulitan mengecek jadwal tersedia, lokasi titik jemput di peta, dan memilih kursi kabin secara mandiri tanpa harus chat admin satu per satu.',
      en: 'Intercity shuttle passengers often had to message admins manually just to check schedules, pickup points, and available cabin seats.',
    },
    solution: {
      id: 'Menghadirkan platform pemesanan tiket shuttle dengan fitur cari jadwal, filter rute & waktu berangkat, peta titik pemberhentian interaktif, pilih kursi kabin, hingga e-ticket otomatis.',
      en: 'Built an online shuttle booking platform with schedule search, route and departure filters, interactive pickup maps, cabin seat selection, and automated e-tickets.',
    },
    impact: {
      id: [
        'Penumpang dapat melihat rute pemberhentian di peta dan memilih kursi sendiri dalam hitungan menit.',
        'Mengurangi beban admin dalam melayani pengecekan jadwal dan pemesanan manual.',
        'Proses masuk akun lebih praktis dengan dukungan login Google.',
      ],
      en: [
        'Passengers can inspect route stops on a map and pick their seats in minutes.',
        'Reduces manual admin workload for schedule inquiries and bookings.',
        'Quick sign-in experience with Google authentication support.',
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
      id: 'Komunitas kreator dan pemimpin bisnis membutuhkan satu wadah terkurasi untuk membaca majalah digital, mengikuti masterclass/event, serta membeli produk komunitas tanpa sistem yang terpisah-pisah.',
      en: 'A community of creators and leaders needed one curated hub for digital magazines, masterclasses/events, and member products without juggling separate tools.',
    },
    solution: {
      id: 'Membangun portal ekosistem member yang menyatukan publikasi majalah digital, pendaftaran event & kelas, etalase produk, serta verifikasi pembayaran otomatis melalui payment gateway.',
      en: 'Built a member ecosystem portal uniting digital magazine issues, event and course registrations, a product showcase, and automated payment gateway verification.',
    },
    impact: {
      id: [
        'Member dapat mengakses majalah, event, dan kelas dalam satu akun terpadu.',
        'Status pembayaran membership dan tiket terverifikasi otomatis tanpa konfirmasi manual.',
        'Mendukung QR Code untuk mempermudah akses dan check-in peserta event.',
      ],
      en: [
        'Members access magazines, events, and courses from a single unified account.',
        'Membership and ticket payments verify automatically without manual confirmation.',
        'Supports QR codes for smooth content access and event check-ins.',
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
      id: 'Game tembak-menembak 3D umumnya mengharuskan pemain mengunduh file besar sebelum bisa bermain, sehingga sulit langsung dicoba bersama teman dari perangkat apa saja.',
      en: '3D shooter games usually require heavy downloads before playing, making quick multiplayer sessions across different devices inconvenient.',
    },
    solution: {
      id: 'Membangun game tactical FPS 3D multiplayer yang berjalan langsung di browser laptop maupun smartphone, lengkap dengan mode Online Multiplayer, Offline vs Bots, pilihan senjata, dan map.',
      en: 'Built a 3D tactical multiplayer FPS game that runs directly in desktop and mobile browsers, complete with Online Multiplayer, Offline vs Bots, weapon loadouts, and maps.',
    },
    impact: {
      id: [
        'Pemain bisa langsung masuk arena pertempuran 3D tanpa instalasi client berat.',
        'Mendukung kontrol keyboard/mouse di laptop serta kontrol sentuh di smartphone.',
        'Dilengkapi radar taktis, kendaraan tempur, papan skor, dan opsi pasang sebagai aplikasi.',
      ],
      en: [
        'Players can jump straight into 3D combat arenas without heavy client downloads.',
        'Supports keyboard/mouse on desktop as well as touch controls on smartphones.',
        'Includes a tactical radar, combat vehicles, scoreboards, and app-like installation.',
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
    image: '/img/projects/bba.webp',
    problem: {
      id: 'Pengelolaan kelas bisnis untuk pemilik dan praktisi apotek masih tersebar antara grup chat dan form terpisah, sehingga kehadiran serta evaluasi peserta sulit dipantau.',
      en: 'Business classes for pharmacy owners and practitioners were scattered across chat groups and separate forms, making attendance and evaluations hard to track.',
    },
    solution: {
      id: 'Membangun platform belajar online yang mencakup jadwal kelas, bank soal evaluasi, manajemen peserta oleh tim sales, serta notifikasi pengingat otomatis ke WhatsApp.',
      en: 'Built an online learning platform featuring class schedules, evaluation question banks, sales-assisted participant management, and automated WhatsApp reminders.',
    },
    impact: {
      id: [
        'Peserta dari berbagai kota dapat mengikuti kelas dan mengerjakan evaluasi dalam satu tempat.',
        'Pengingat jadwal kelas dan informasi pendaftaran terkirim otomatis ke WhatsApp peserta.',
        'Tim sales memiliki visibilitas penuh atas progres peserta yang mereka dampingi.',
      ],
      en: [
        'Participants nationwide can join classes and complete evaluations in one place.',
        'Class reminders and enrollment updates are sent automatically via WhatsApp.',
        'Sales teams gain clear visibility into the progress of participants they onboard.',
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
    image: '/img/projects/umroh-eps.webp',
    problem: {
      id: 'Agen perjalanan Umroh membutuhkan website paket yang jelas bagi calon jamaah sekaligus cara praktis untuk melacak prospek WhatsApp yang masuk dari masing-masing agen.',
      en: 'An Umrah travel agency needed a clear package website for prospective pilgrims while tracking which agent generated each WhatsApp inquiry.',
    },
    solution: {
      id: 'Membangun platform katalog paket Umroh dengan sistem pendaftaran agen dan pelacakan klik WhatsApp per username agen, sehingga setiap leads tercatat sumbernya.',
      en: 'Built an Umrah package catalog platform with agent registration and per-agent WhatsApp click tracking so every lead is properly attributed.',
    },
    impact: {
      id: [
        'Performa promosi dan jumlah prospek WhatsApp tiap agen dapat dipantau dengan akurat.',
        'Calon jamaah mudah membandingkan rincian paket keberangkatan dari ponsel.',
        'Setiap agen memiliki tautan rujukan sendiri untuk langsung terhubung ke calon jamaah.',
      ],
      en: [
        'Promotional performance and WhatsApp leads per agent can be tracked accurately.',
        'Prospective pilgrims can easily review departure packages from mobile devices.',
        'Each agent gets a dedicated referral link connecting directly to prospects.',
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
    image: '/img/projects/spinotek-erp-3.webp',
    images: [
      '/img/projects/spinotek-erp-1.webp',
      '/img/projects/spinotek-erp-2.webp',
      '/img/projects/spinotek-erp-3.webp',
    ],
    problem: {
      id: 'Proses bisnis dari prospek penjualan, penawaran harga, progres proyek, hingga penagihan dan arus kas sering terputus di banyak file terpisah lintas unit usaha.',
      en: 'Business workflows from sales leads and quotations to project milestones, invoicing, and cashflow were disconnected across separate spreadsheets and company units.',
    },
    solution: {
      id: 'Membangun sistem ERP multi-perusahaan dalam satu portal yang mencakup CRM & Pipeline, Quotation, Project & Termin, Invoicing PDF, Pengeluaran, hingga Ringkasan Eksekutif.',
      en: 'Built a multi-company ERP portal uniting CRM & Pipeline, Quotations, Project Milestones, PDF Invoicing, Expenses, and an Executive Summary dashboard.',
    },
    impact: {
      id: [
        'Alur dari prospek (CRM) menjadi penawaran, proyek, dan tagihan berjalan berkesinambungan.',
        'Pimpinan dapat memantau omzet, piutang belum lunas, dan arus kas 6 bulan terakhir secara langsung.',
        'Data tiap unit perusahaan tetap terpisah rapi namun dikelola dari satu sistem.',
      ],
      en: [
        'Seamless flow from CRM leads to quotations, project execution, and invoicing.',
        'Executives can monitor revenue, unpaid receivables, and 6-month cashflow in real time.',
        'Each company unit stays cleanly isolated while managed within one unified system.',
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
    image: '/img/projects/guruinovatif.webp',
    problem: {
      id: 'Lonjakan ribuan guru peserta pelatihan dan webinar nasional membuat sistem versi lama melambat dan kewalahan menangani penerbitan sertifikat serta manajemen sekolah.',
      en: 'Rapid growth in nationwide teacher training and webinar participants strained the legacy platform, slowing down certificate issuance and school management.',
    },
    solution: {
      id: 'Memimpin pembaruan menyeluruh ke versi 3.0 dengan optimalisasi performa database, modul perangkat ajar guru, penerbitan sertifikat ber-JP otomatis, dan integrasi CRM WhatsApp.',
      en: 'Led the full v3.0 platform overhaul featuring database performance tuning, teacher toolkit generators, automated certificate issuance, and WhatsApp CRM integration.',
    },
    impact: {
      id: [
        'Migrasi penuh dari versi 2.0 ke 3.0 rampung dalam 6 bulan tanpa mengganggu layanan berjalan.',
        'Melayani puluhan ribu guru dan institusi pendidikan di seluruh Indonesia.',
        'Platform tetap stabil saat menampung peserta webinar dan pelatihan berskala besar.',
      ],
      en: [
        'Completed full migration from v2.0 to v3.0 within 6 months without service disruption.',
        'Serves tens of thousands of teachers and schools across Indonesia.',
        'Maintains stable performance during high-concurrency national webinars.',
      ],
    },
  },
  {
    title: 'Spinofy ID',
    tag: 'SaaS & POS',
    date: '2026-10-07',
    year: '2026',
    stack: ['Laravel', 'Inertia', 'Vue', 'Horizon'],
    url: 'https://app.spinofy.id/',
    image: '/img/projects/spinofy-1.webp',
    images: [
      '/img/projects/spinofy-1.webp',
      '/img/projects/spinofy-2.webp',
    ],
    problem: {
      id: 'Pemilik usaha retail dan F&B sering kesulitan memantau omzet harian per cabang, mencocokkan uang tunai di laci kasir vs QRIS/EDC, serta menjaga stok tetap akurat.',
      en: 'Retail and F&B owners often struggled to track daily branch revenue, reconcile cash drawers against QRIS/EDC payments, and keep stock accurate.',
    },
    solution: {
      id: 'Membangun aplikasi kasir (POS) multi-cabang yang mencakup terminal kasir cepat (Dine In & Take Away), manajemen shift & modal laci, rekonsiliasi tunai/non-tunai, dan kontrol stok.',
      en: 'Built a multi-branch POS platform featuring a fast cashier terminal (Dine In & Take Away), shift & cash-float management, cash/non-cash reconciliation, and stock control.',
    },
    impact: {
      id: [
        'Kasir dapat memproses pesanan, varian menu, diskon, dan open bill dengan cepat.',
        'Pemilik bisnis bisa memantau omzet, aktivitas per jam, dan kas laci tiap cabang secara langsung.',
        'Siap digunakan untuk satu outlet maupun ekspansi ke banyak cabang.',
      ],
      en: [
        'Cashiers can process orders, menu variants, discounts, and open bills effortlessly.',
        'Owners monitor revenue, hourly sales activity, and cash drawer balances across branches in real time.',
        'Ready to scale from a single outlet to multi-branch operations.',
      ],
    },
  },
  {
    title: 'Kickpreneur',
    tag: 'Community & Event',
    date: '2026-09-21',
    year: '2026',
    stack: ['Laravel', 'Inertia', 'Vue', 'Tailwind'],
    url: 'https://kickpreneur.spinotek.com/',
    image: '/img/projects/kickpreneur.webp',
    problem: {
      id: 'Komunitas entrepreneur yang rutin menggelar event olahraga—terutama mini soccer—membutuhkan platform terpusat agar peserta mudah mendaftar event tanpa harus rekap manual lewat chat.',
      en: 'An entrepreneur community hosting regular sports networking events—especially mini soccer—needed a central platform for participants to register directly without manual chat tracking.',
    },
    solution: {
      id: 'Membangun platform Kickpreneur untuk informasi jadwal event, registrasi peserta secara online, serta akses akun yang praktis bagi anggota komunitas (termasuk login tanpa kata sandi).',
      en: 'Built the Kickpreneur platform for event schedules, online participant registration, and convenient member access (including passwordless sign-in).',
    },
    impact: {
      id: [
        'Peserta dapat melihat jadwal dan mendaftar event mini soccer langsung dari platform.',
        'Daftar peserta dan kuota tiap sesi event terekap rapi tanpa pendataan manual.',
        'Akses akun praktis dan aman di ponsel maupun desktop untuk anggota komunitas.',
      ],
      en: [
        'Participants can browse schedules and register for mini soccer events directly online.',
        'Participant lists and session quotas are tracked cleanly without manual spreadsheets.',
        'Smooth, convenient account access across mobile and desktop for community members.',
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
    image: '/img/projects/greenville.webp',
    problem: {
      id: 'Calon pembeli properti membutuhkan informasi tipe unit, ketersediaan kavling (site plan), dan fasilitas kawasan secara jelas sebelum menjadwalkan survei lokasi.',
      en: 'Prospective property buyers needed clear visibility into unit types, lot availability (site plans), and neighborhood facilities before booking a site visit.',
    },
    solution: {
      id: 'Membangun website properti dengan katalog tipe unit, peta kavling/site plan, galeri fasilitas, unduh brosur, serta form inquiry langsung ke tim marketing.',
      en: 'Built a property website featuring unit catalogs, interactive site plan lot views, facility galleries, brochure downloads, and direct marketing inquiry forms.',
    },
    impact: {
      id: [
        'Calon pembeli dapat meninjau ketersediaan kavling dan mengunduh brosur langsung dari website.',
        'Prospek yang masuk tercatat rapi untuk segera ditindaklanjuti tim pemasaran.',
        'Tim internal dapat memperbarui unit, artikel, dan testimoni secara mandiri.',
      ],
      en: [
        'Buyers can inspect lot availability and download brochures directly from the website.',
        'Incoming inquiries are neatly captured for immediate follow-up by the sales team.',
        'Internal staff can update listings, articles, and testimonials independently.',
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
    image: '/img/projects/innovera.webp',
    problem: {
      id: 'Innovera membutuhkan website profil perusahaan dan informasi lokasi cabang yang rapi agar mudah diakses klien serta praktis diperbarui oleh tim internal.',
      en: 'Innovera needed a clean corporate profile website and branch directory that clients could trust and internal staff could update without friction.',
    },
    solution: {
      id: 'Membangun landing platform korporat dengan halaman profil perusahaan, daftar cabang (Branches), serta panel admin sederhana untuk pengelolaan konten dan SEO.',
      en: 'Built a corporate landing platform with company profile pages, a branch directory, and a straightforward admin panel for content and SEO updates.',
    },
    impact: {
      id: [
        'Tim internal dapat memperbarui profil dan data cabang secara mandiri tanpa bantuan developer.',
        'Halaman ringan dan cepat dibuka untuk mendukung presentasi bisnis kepada klien.',
        'Struktur metadata rapi untuk membantu visibilitas perusahaan di mesin pencari.',
      ],
      en: [
        'Internal teams can update company details and branch listings without developer help.',
        'Fast, lightweight pages tailored for client presentations.',
        'Clean SEO structure to support company discoverability on search engines.',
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
      id: 'Pelaku UMKM daerah sering kesulitan menjangkau pembeli luar kota, sementara calon pembeli sulit menemukan produk lokal terverifikasi beserta kontak pemilik usahanya.',
      en: 'Regional MSMEs often struggled to reach buyers outside their city, while shoppers lacked a trusted directory to discover local products and contact owners directly.',
    },
    solution: {
      id: 'Membangun etalase dan direktori UMKM Nusantara dengan filter sektor usaha & wilayah Indonesia, keranjang belanja, serta alur pemesanan langsung ke WhatsApp pemilik usaha.',
      en: 'Built an Indonesian MSME showcase and directory with sector and regional filters, cart functionality, and direct WhatsApp ordering straight to business owners.',
    },
    impact: {
      id: [
        'Menghubungkan produk UMKM lintas sektor (batik, kopi, kuliner, kriya) dengan calon pembeli.',
        'Memudahkan pencarian produk unggulan berdasarkan daerah asal UMKM.',
        'Transaksi langsung ke WhatsApp pemilik usaha tanpa perantara rumit.',
      ],
      en: [
        'Connects MSME products across sectors (batik, coffee, culinary, crafts) with buyers.',
        'Makes it easy to explore curated local products by Indonesian region.',
        'Direct WhatsApp ordering flow connecting buyers straight to business owners.',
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
      id: 'PT Spektrum Inovasi Teknologi membutuhkan hub digital utama untuk memperkenalkan layanan software house, portofolio produk, serta memudahkan calon klien menjadwalkan konsultasi.',
      en: 'PT Spektrum Inovasi Teknologi needed a central digital hub to present its software services, product suite, and make it easy for clients to book consultations.',
    },
    solution: {
      id: 'Membangun website resmi Spinotek yang menampilkan katalog layanan, showcase produk ekosistem, daftar harga, serta alur konsultasi dan penawaran PDF bagi calon klien.',
      en: 'Built Spinotek’s official website showcasing service offerings, product ecosystem demos, pricing plans, and consultation & PDF proposal workflows.',
    },
    impact: {
      id: [
        'Menjadi etalase utama produk ekosistem Spinotek (Board, ERP, Spinofy, ZEA Rent).',
        'Memudahkan calon klien memahami layanan, melihat demo produk, dan langsung menjadwalkan meeting.',
        'Pengelolaan portofolio dan konten layanan terpusat untuk tim internal.',
      ],
      en: [
        'Serves as the primary showcase for the Spinotek product ecosystem.',
        'Helps prospective clients explore services, view product demos, and book meetings easily.',
        'Centralized portfolio and service content management for the internal team.',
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
    image: '/img/projects/wbstech.webp',
    problem: {
      id: 'WBSTech membutuhkan portal perusahaan resmi untuk menampilkan profil bisnis, daftar mitra, FAQ, dan lini produk teknologi kepada calon klien korporat.',
      en: 'WBSTech needed an official corporate portal to present its company profile, partner network, FAQs, and technology product lines to enterprise clients.',
    },
    solution: {
      id: 'Membangun website korporat WBSTech dengan halaman produk terstruktur, manajemen banner, profil mitra, serta panel admin agar konten selalu mutakhir.',
      en: 'Built WBSTech’s corporate website with structured product pages, banner and partner management, and an admin panel to keep content up to date.',
    },
    impact: {
      id: [
        'Informasi profil perusahaan, produk, dan kontak bisnis tersaji jelas bagi calon mitra.',
        'Tim internal dapat mengelola banner, partner, FAQ, dan katalog produk dengan praktis.',
        'Menjadi fondasi digital yang terhubung dengan lini produk seperti SolarSolution.',
      ],
      en: [
        'Company profile, products, and business contacts are clearly presented for prospective partners.',
        'Internal teams can manage banners, partners, FAQs, and product listings with ease.',
        'Establishes a cohesive digital presence alongside spin-off lines like SolarSolution.',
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
      id: 'Xcelino membutuhkan website resmi yang tidak hanya menampilkan katalog Smartboard, tetapi juga membuktikan jangkauan instalasi nyata di berbagai institusi Indonesia kepada klien B2B.',
      en: 'Xcelino needed an official website that not only showcased its Smartboard catalog, but also proved real nationwide deployment reach to B2B clients.',
    },
    solution: {
      id: 'Membangun website korporat dengan etalase produk interaktif (75"–98"), unduh e-brochure, serta halaman Live Impact yang menampilkan peta sebaran unit terpasang secara langsung.',
      en: 'Built a corporate website featuring interactive product specs (75"–98"), e-brochure downloads, and a Live Impact page displaying real-time nationwide deployment maps.',
    },
    impact: {
      id: [
        'Calon klien korporat dan kampus dapat melihat bukti sebaran ratusan unit Smartboard di 10+ provinsi.',
        'Mempermudah pengunduhan brosur dan permintaan penawaran harga langsung ke tim sales.',
        'Konten produk, galeri kegiatan, dan partner mudah dikelola melalui panel admin.',
      ],
      en: [
        'Enterprise and university buyers can verify hundreds of active Smartboard installations across 10+ provinces.',
        'Streamlines brochure downloads and quote requests straight to the sales team.',
        'Product specs, galleries, and partner showcases are easy to update via the admin panel.',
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
      id: 'Setelah ratusan unit Smartboard terpasang di sekolah dan kampus, tim purna jual Xcelino kesulitan melacak riwayat garansi tiap unit, tiket kendala, dan jadwal teknisi lapangan secara terpusat.',
      en: 'With hundreds of Smartboards deployed across schools and campuses, Xcelino’s after-sales team needed a unified way to track unit warranties, support tickets, and field technician dispatches.',
    },
    solution: {
      id: 'Membangun portal layanan purna jual Xiva dengan onboarding PIC instansi, Command Center pemantauan aset & garansi, sistem tiket & berita acara servis, serta chat dukungan real-time.',
      en: 'Built the Xiva after-sales portal featuring institution PIC onboarding, an asset & warranty Command Center, ticketing & service reports, and real-time support chat.',
    },
    impact: {
      id: [
        'Instansi pelanggan dan teknisi dapat berkomunikasi langsung lewat chat tiket dengan status terkirim/dibaca.',
        'Manajemen dapat memantau kepatuhan SLA, kesehatan aset, dan masa garansi unit per provinsi secara langsung.',
        'Seluruh riwayat perbaikan, penugasan teknisi, dan ulasan kepuasan tercatat rapi.',
      ],
      en: [
        'Institution PICs and technicians communicate directly via real-time ticket chat with read receipts.',
        'Management monitors SLA compliance, asset health, and warranty lifecycles across provinces live.',
        'Every repair history, technician dispatch, and customer satisfaction review is neatly logged.',
      ],
    },
  },
  {
    title: 'Thenewyou ID',
    tag: 'EdTech Innovation',
    date: '2026-06-01',
    year: '2026',
    stack: ['Laravel', 'MySQL'],
    url: 'https://thenewyou.id/',
    image: '/img/projects/thenewyou.webp',
    problem: {
      id: 'Individu maupun organisasi sering harus berpindah-pindah platform saat mengakses materi video, e-book, jadwal webinar, dan program workshop tatap muka.',
      en: 'Individuals and organizations often had to switch between disconnected platforms to access video courses, e-books, webinars, and offline workshops.',
    },
    solution: {
      id: 'Membangun platform pembelajaran terpadu Thenewyou ID yang menyatukan kelas video mandiri, katalog e-book, pendaftaran webinar, workshop offline, dan artikel dalam satu akun.',
      en: 'Built the Thenewyou ID unified learning hub combining self-paced video courses, an e-book catalog, webinar registrations, offline workshops, and articles under one roof.',
    },
    impact: {
      id: [
        'Peserta dapat mengikuti pembelajaran mandiri maupun sesi tatap muka dari satu portal.',
        'Memudahkan organisasi mengelola pengembangan kompetensi tim secara terstruktur.',
        'Seluruh katalog kelas, e-book, dan artikel terkelola rapi dalam satu sistem.',
      ],
      en: [
        'Learners can follow both self-paced materials and live/offline sessions from a single portal.',
        'Helps organizations structure team competency development more effectively.',
        'Keeps courses, e-books, and editorial articles neatly organized in one place.',
      ],
    },
  },
  {
    title: 'Flow by Spinotek',
    tag: 'Collaboration Tool',
    date: '2026-03-01',
    year: '2026',
    stack: ['Vue', 'TypeScript', 'Tailwind'],
    url: 'https://flow.spinotek.com/',
    image: '/img/projects/flow.webp',
    problem: {
      id: 'Merancang dan menyepakati alur proses bisnis maupun arsitektur teknologi antar anggota tim sering memakan waktu jika hanya dijelaskan lewat teks atau dokumen panjang.',
      en: 'Designing and aligning on business workflows or technical architectures across teams often took too long when explained solely through text documents.',
    },
    solution: {
      id: 'Membangun aplikasi pembuat diagram visual berbasis drag & drop untuk menyusun alur digital maupun bisnis, lengkap dengan template siap pakai, ekspor/impor, dan tautan berbagi.',
      en: 'Built a visual drag-and-drop flow builder for mapping digital and business workflows, complete with ready-to-use templates, export/import, and shareable links.',
    },
    impact: {
      id: [
        'Mempercepat diskusi dan penyamaan persepsi alur sistem antara tim bisnis dan teknis.',
        'Menyediakan komponen siap pakai untuk skenario digital (dashboard, auth) maupun proses bisnis.',
        'Hasil diagram dapat disimpan, diekspor, dan dibagikan langsung ke tim atau klien.',
      ],
      en: [
        'Speeds up alignment between business and engineering teams on system workflows.',
        'Provides ready-made building blocks for both digital screens and business processes.',
        'Diagrams can be saved, exported, and shared directly with teammates or clients.',
      ],
    },
  },
  {
    title: 'Goldenmulia.com & Gold Card Platform',
    tag: 'FinTech & E-Commerce',
    date: '2024-08-01',
    year: '2024',
    stack: ['Laravel', 'Vue', 'MySQL'],
    url: 'https://goldenmulia.com/',
    image: '/img/projects/goldenmulia.webp',
    problem: {
      id: 'Transaksi jual-beli emas digital melalui website dan aplikasi mobile membutuhkan sistem backend yang aman, akurat, serta mampu mengelola verifikasi kartu emas dan kemitraan.',
      en: 'Digital gold trading across web and mobile apps required a secure, accurate backend capable of handling transactions, gold card verification, and partner management.',
    },
    solution: {
      id: 'Merancang RESTful API transaksi emas untuk aplikasi mobile, dasbor manajemen kartu emas (gold card), serta website resmi e-commerce dan informasi kemitraan Goldenmulia.',
      en: 'Engineered RESTful APIs for mobile gold transactions, a gold card management dashboard, and the official Goldenmulia e-commerce and partnership website.',
    },
    impact: {
      id: [
        'Menopang alur transaksi emas digital secara aman antara aplikasi mobile, web, dan tim operasional.',
        'Memudahkan verifikasi keaslian produk serta pengelolaan kartu emas melalui satu dasbor.',
        'Mendukung kolaborasi langsung antara tim mobile, desain, dan manajemen bisnis.',
      ],
      en: [
        'Powers secure digital gold transactions across mobile apps, web storefront, and operations.',
        'Simplifies product authenticity verification and gold card management from one dashboard.',
        'Delivered in close collaboration with mobile, design, and executive stakeholders.',
      ],
    },
  },
  {
    title: 'Website Resmi Politeknik Hasnur',
    tag: 'Education Ecosystem',
    date: '2019-10-01',
    year: '2019',
    stack: ['CodeIgniter', 'MySQL'],
    url: 'https://polihasnur.ac.id/',
    image: '/img/projects/polihasnur.webp',
    problem: {
      id: 'Calon mahasiswa dan masyarakat membutuhkan portal informasi kampus yang jelas untuk mengakses profil program studi, berita kampus, pendaftaran beasiswa, dan unduhan formulir.',
      en: 'Prospective students and the public needed a clear campus portal to access study program details, campus news, scholarship registration, and downloadable forms.',
    },
    solution: {
      id: 'Mengembangkan dan memelihara website resmi Politeknik Hasnur yang menyajikan informasi program studi, profil dosen, berita kemahasiswaan, pendaftaran beasiswa, serta brosur digital.',
      en: 'Built and maintained the official Politeknik Hasnur website presenting study programs, faculty directories, student news, scholarship registration, and digital brochures.',
    },
    impact: {
      id: [
        'Memudahkan calon mahasiswa menemukan informasi program studi dan mendaftar beasiswa secara online.',
        'Menjadi kanal publikasi resmi berita, pengumuman, dan dokumen kampus.',
        'Menjaga keandalan akses informasi publik kampus secara berkelanjutan.',
      ],
      en: [
        'Helps prospective students explore study programs and apply for scholarships online.',
        'Serves as the official publishing channel for campus news, announcements, and brochures.',
        'Maintained reliable public access to institutional information.',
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
