export const usePortfolio = () => {
  const contact = {
    whatsapp: '082352106596',
    whatsapp_url: 'https://wa.me/6282352106596',
    email: 'junaidiar.fcb@gmail.com',
    linkedin: 'https://www.linkedin.com/in/junaidi-abdul-rahman-207b27151/',
    instagram: 'https://www.instagram.com/junaidiar19/',
    github: 'https://github.com/junaidiar19',
  }

  const yearsOfExperience = new Date().getFullYear() - 2018

  const experiences = [
    {
      title: 'General Manager',
      company: 'Spinotek',
      period: '2025 – Present',
      logo: '/img/logo/spinotek.png',
      company_desc: {
        id: 'Software House & Digital Solution Partner',
        en: 'Software House & Digital Solution Partner',
      },
      points: {
        id: [
          'Memimpin startup berfokus teknologi yang menyediakan solusi digital dan sistem berbasis data.',
          'Bertanggung jawab atas strategi bisnis, arah produk, dan operasional keseluruhan.',
          'Menjembatani kebutuhan bisnis dengan implementasi teknis.',
          'Mendorong inisiatif dalam pengembangan sistem, otomasi, dan solusi analitik data.',
          'Mengelola tanggung jawab lintas fungsi termasuk akuisisi klien dan koordinasi tim.',
        ],
        en: [
          'Leading a technology-focused startup delivering digital solutions and data-driven systems for businesses.',
          'Responsible for business strategy, product direction, and overall operations.',
          'Bridging the gap between business needs and technical implementation.',
          'Driving initiatives in system development, automation, and data analytics solutions.',
          'Managing cross-functional responsibilities including client acquisition, project delivery, and team coordination.',
        ],
      },
    },
    {
      title: 'Technical Leader',
      company: 'guruinovatif.id',
      period: 'Apr 2020 – 2023',
      logo: '/img/logo/guruinovatif.ico',
      company_desc: {
        id: 'Startup Teknologi Edukasi (EdTech)',
        en: 'Education Technology (EdTech) Startup',
      },
      points: {
        id: [
          'Memimpin pengembangan platform Guruinovatif (v3.0).',
          'Merancang arsitektur sistem yang skalabel dan solusi teknis.',
          'Bertindak sebagai konsultan teknis untuk kebutuhan produk dan bisnis.',
          'Mengimplementasikan fitur utama termasuk payment gateway dan otomasi WhatsApp.',
          'Tech stack: Laravel, Tailwind CSS, Alpine.js, Livewire.',
        ],
        en: [
          'Led the development of Guruinovatif platform (v3.0).',
          'Designed scalable system architecture and technical solutions.',
          'Acted as a technical consultant for product and business needs.',
          'Implemented key features including payment gateway and WhatsApp automation.',
          'Tech stack: Laravel, Tailwind CSS, Alpine.js, Livewire.',
        ],
      },
    },
    {
      title: 'Head of Programmer',
      company: 'Digitaliz (Yayasan Hasnur Centre)',
      period: 'Oct 2019 – Present',
      logo: '/img/logo/digitaliz.png',
      company_desc: {
        id: 'Yayasan Pendidikan dan Sosial berbasis di Kalimantan Selatan',
        en: 'Educational and Social Foundation based in South Kalimantan',
      },
      points: {
        id: [
          'Memimpin dan mengelola tim pengembang dalam memberikan berbagai sistem berbasis web.',
          'Menetapkan standar pengembangan, alur kerja, dan SOP untuk tim engineering.',
          'Melakukan riset & pengembangan untuk perbaikan dan inovasi sistem.',
          'Merancang program pelatihan internal untuk meningkatkan kapabilitas tim.',
          'Tech stack: Laravel, Vue.js, Tailwind CSS, Livewire, Inertia.js, MySQL.',
        ],
        en: [
          'Led and managed the development team in delivering multiple web-based systems.',
          'Defined development standards, workflows, and SOPs for engineering team.',
          'Conducted research & development for system improvements and innovation.',
          'Designed internal training programs to improve team capability.',
          'Tech stack: Laravel, Vue.js, Tailwind CSS, Livewire, Inertia.js, MySQL.',
        ],
      },
    },
    {
      title: 'Mentor Web Developer',
      company: 'MSIB Kemendikbud RI',
      period: 'Aug 2021 – 2024',
      logo: '/img/logo/msib.jpeg',
      company_desc: {
        id: 'Program Magang Merdeka dari Kemendikbudristek',
        en: 'Merdeka Internship Program by the Ministry of Education & Culture',
      },
      points: {
        id: [
          'Mementor mahasiswa dalam pengembangan web (Laravel & modern stack) di berbagai batch program.',
          'Membimbing peserta dalam praktik pengkodean dan manajemen proyek.',
          'Mengembangkan modul pembelajaran terstruktur untuk kurikulum pengembangan web.',
          'Dipercaya sebagai mentor dari Batch 1 hingga Batch 7.',
        ],
        en: [
          'Mentored students in web development (Laravel & modern stack) across multiple program batches.',
          'Guided participants in both coding and project management practices.',
          'Developed structured learning modules for web development curriculum.',
          'Trusted as a mentor from Batch 1 to Batch 7, consistently supporting student success.',
        ],
      },
    },
    {
      title: 'Technical Writer & Educator',
      company: 'bariskoding.com',
      period: 'Feb 2023 – Present',
      logo: '/img/logo/bariskoding.jpg',
      company_desc: {
        id: 'Platform Edukasi Pemrograman & Belajar Coding',
        en: 'Programming Education & Coding Learning Platform',
      },
      points: {
        id: [
          'Membuat artikel teknis yang berfokus pada pengembangan web dan pemrograman.',
          'Penulis beberapa e-book & artikel: Laravel Fundamental, Bootstrap, Livewire.',
          'Memproduksi konten edukatif untuk membantu developer meningkatkan keterampilan praktis.',
        ],
        en: [
          'Created technical articles focused on web development and programming.',
          'Authored multiple e-books & articles, including: Laravel Fundamental, Bootstrap, Livewire.',
          'Produced educational content to help developers improve practical skills.',
        ],
      },
    },
    {
      title: 'Project Leader & Content Creator',
      company: 'veldeva.id',
      period: 'Jan 2023 – Jun 2023',
      logo: '/img/logo/veldeva.svg',
      company_desc: {
        id: 'Startup Teknologi Edukasi (EdTech)',
        en: 'Education Technology (EdTech) Startup',
      },
      points: {
        id: [
          'Memimpin pengembangan platform pembelajaran online.',
          'Membuat dan memberikan kursus lengkap: "Membangun Website Donasi Online dengan Laravel".',
          'Mengadakan dan mempresentasikan sesi mini-class tentang topik Laravel.',
        ],
        en: [
          'Led the development of an online learning platform.',
          'Created and delivered a full course: "Membangun Website Donasi Online dengan Laravel".',
          'Hosted and presented mini-class sessions on Laravel topics.',
        ],
      },
    },
    {
      title: 'Freelance Web Developer',
      company: 'The New You Institute (TNYI)',
      period: 'Jan 2021 – Apr 2022',
      logo: '/img/logo/tnyi.png',
      company_desc: {
        id: 'Perusahaan Pengembangan Budaya & Kepemimpinan',
        en: 'Culture & Leadership Development Company',
      },
      points: {
        id: [
          'Mengembangkan platform Learning Management System (LMS).',
          'Berkolaborasi dengan tim pengembang terdistribusi.',
          'Memberikan fitur frontend dan backend menggunakan Laravel.',
        ],
        en: [
          'Developed a Learning Management System (LMS) platform.',
          'Collaborated with a distributed development team.',
          'Delivered both frontend and backend features using Laravel.',
        ],
      },
    },
    {
      title: 'Web Developer',
      company: 'Digitaliz',
      period: 'Oct 2019 – Oct 2021',
      logo: '/img/logo/digitaliz.png',
      company_desc: {
        id: 'Digital Support Organization untuk Yayasan Hasnur Centre',
        en: 'Digital Support Organization for Yayasan Hasnur Centre',
      },
      points: {
        id: [
          'Mengembangkan sistem berbasis web untuk berbagai unit di bawah Yayasan Hasnur Centre.',
          'Berkontribusi dalam pengembangan platform guruinovatif.id.',
          'Dianugerahi Best Employee of the Year 2021.',
        ],
        en: [
          'Developed web-based systems for multiple units under Yayasan Hasnur Centre.',
          'Contributed to the development of guruinovatif.id platform.',
          'Awarded Best Employee of the Year 2021.',
        ],
      },
    },
  ]

  const projects = [
    {
      title: 'LMS BIM University',
      tag: 'Education Ecosystem',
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
  ]

  const activities = [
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

  const books = [
    { title: 'The Diary of a CEO', author: 'Steven Bartlett', color: 'bg-slate-700', category: 'Leadership' },
    { title: 'Hit Refresh', author: 'Satya Nadella', color: 'bg-blue-400', category: 'Tech Culture' },
    { title: 'Psychology of Money', author: 'Morgan Housel', color: 'bg-emerald-500', category: 'Finance' },
    { title: 'The Lean Startup', author: 'Eric Ries', color: 'bg-sky-400', category: 'Entrepreneurship' },
    { title: 'Negotiation Made Simple', author: 'John Lowry', color: 'bg-amber-400', category: 'Soft Skills' },
    { title: 'Measure What Matters', author: 'John Doerr', color: 'bg-rose-400', category: 'Management' },
    { title: 'Limitless', author: 'Jim Kwik', color: 'bg-indigo-400', category: 'Cognitive' },
    { title: 'The Strategy Book', author: 'Max McKeown', color: 'bg-slate-400', category: 'Strategy' },
  ]

  return {
    contact,
    yearsOfExperience,
    experiences,
    projects,
    activities,
    books,
  }
}
