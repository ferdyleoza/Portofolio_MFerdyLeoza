export const PROFILE = {
  initials: "MFL",
  firstName: "Muhammad Ferdy",
  lastName: "Leoza",
  fullName: "Muhammad Ferdy Leoza",
  shortName: "Ferdy",
  location: "West Bandung, Indonesia",
  email: "ferdyleoza123@gmail.com",
  phoneDisplay: "+62-852-2067-2468",
  phoneHref: "tel:+6285220672468",
  whatsappHref: "https://wa.me/6285220672468",
  github: "https://github.com/ferdyleoza",
  linkedin: "https://www.linkedin.com/in/m-ferdy-leoza-17b588410/",
  website: "https://portofolio-m-ferdy-leoza-njbn.vercel.app/",
  headlineRole: "Frontend & Fullstack Developer · UI/UX Designer · System Analyst",
  summary:
    "Mahasiswa D4 Teknik Informatika di Universitas Logistik dan Bisnis Internasional (ULBI) dengan fokus utama pada Frontend Development, dilengkapi fondasi Backend, UI/UX Design, dan System Analysis. Berpengalaman membangun aplikasi web dan mobile interaktif menggunakan Next.js, Flutter, Vanilla JavaScript, Laravel, dan Golang, terbiasa berkolaborasi dalam tim fullstack, integrasi API (termasuk Gemini API), serta memanfaatkan AI-Assisted Development untuk membangun pengalaman pengguna yang rapi dan responsif.",
  cvPath: "/cv_ATS_ferdy.pdf",
  cvDownloadName: "CV_Muhammad_Ferdy_Leoza.pdf",
  portraitSrc: "/ferdy.jpeg",
  portraitWidth: 1080,
  portraitHeight: 1616,
  web3FormsKey: "82dfcf49-3095-45f4-8170-bd093e4610c0",
};

export const EDUCATION = {
  institution: "Universitas Logistik dan Bisnis Internasional (ULBI)",
  location: "Bandung, Indonesia",
  period: "2023 - Sekarang",
  degree: "Diploma IV (Applied Bachelor) Teknik Informatika",
  gpa: "3.60 / 4.00",
};

export const EXPERIENCES = [
  {
    id: "diskominfo-jabar",
    entryNo: "EXP-01",
    badge: "MAGANG · NDA SAFE",
    isNda: true,
    role: "Intern (Fullstack Developer, UI/UX Designer & System Analyst)",
    organization: "Bidang Aplikasi Informatika (Aptika), Diskominfo Provinsi Jawa Barat",
    period: "Okt - Des 2026 (12 Minggu)",
    location: "Bandung, ID",
    accentKey: "rust",
    phases: [
      {
        code: "PERAN 01",
        title: "Fullstack Developer",
        accentKey: "cobalt",
        detail:
          "Terlibat dalam analisis kebutuhan fungsional, pemodelan sistem (UML & ERD), perancangan mockup Figma, serta pengembangan fullstack (database, backend, frontend, dan QA testing mandiri) untuk Sub-Modul A dan Sub-Modul B pada Modul SMKI di Aplikasi Internal Aptika. Detail fungsional spesifik disamarkan sesuai kerahasiaan instansi.",
      },
      {
        code: "PERAN 02",
        title: "UI/UX Designer",
        accentKey: "rust",
        detail:
          "Melakukan audit pengalaman pengguna (Heuristic Evaluation) dan survei kebutuhan pengguna internal untuk meredesain antarmuka Aplikasi Internal Aptika (Modul SMKI), mencakup Information Architecture, User Flow, Wireframe, Design System, dan Prototype interaktif di Figma.",
      },
      {
        code: "PERAN 03",
        title: "System Analyst (SPBE)",
        accentKey: "pine",
        detail:
          "Mengoperasikan Sparx Enterprise Architect dan menerapkan metode Use Case Point (UCP) (UAW, UUCW, TCF, ECF) untuk menyusun pemodelan serta analisis kelayakan estimasi pengembangan pada 3 usulan sistem SPBE perangkat daerah (Sistem A, Sistem B, dan Integrasi Sistem C; nama disamarkan/NDA).",
      },
    ],
    relatedProjectIds: ["aptika-smki", "spbe-ucp"],
    skills: [
      "Fullstack Web",
      "UML & ERD",
      "Figma & Design System",
      "Heuristic Evaluation",
      "Sparx Enterprise Architect",
      "Use Case Point (UCP)",
    ],
  },
  {
    id: "hima-ti-ulbi",
    entryNo: "EXP-02",
    badge: "ORGANISASI",
    isNda: false,
    role: "Public Relations Staff",
    organization: "Informatics Engineering Student Association (HIMA TI ULBI)",
    period: "Jul 2025 - Jul 2026",
    location: "Bandung, ID",
    accentKey: "cobalt",
    bullets: [
      "Menjalin kemitraan dan mengamankan sponsor dari merek berskala nasional (seperti Mie Sedaap dan Promag) untuk mendanai acara seminar mahasiswa.",
      "Mengelola komunikasi eksternal profesional: penyusunan proposal, negosiasi mitra, dan korespondensi melalui email resmi organisasi.",
      "Berkoordinasi aktif dengan pemangku kepentingan internal dan eksternal untuk menyukseskan program kerja utama himpunan.",
    ],
    skills: [
      "Public Relations",
      "Brand Sponsorship",
      "External Communication",
      "Proposal & Negotiation",
    ],
  },
  {
    id: "ki-committee",
    entryNo: "EXP-03",
    badge: "KEPANITIAAN",
    isNda: false,
    role: "Head of Public Relations Division",
    organization: "Industrial Visit (KI) Committee",
    period: "Agu 2025 - Sep 2025",
    location: "Bandung, ID",
    accentKey: "pine",
    bullets: [
      "Memimpin divisi Humas untuk program Kunjungan Industri akademik, mengelola seluruh komunikasi korporasi eksternal dan penjajakan kemitraan.",
      "Melakukan riset dan evaluasi kelayakan mitra industri (membandingkan keselarasan program antara KCIC dan CTIGroup).",
      "Berhasil menegosiasikan dan memfinalisasi kemitraan institusional dengan CTIGroup, memfasilitasi kunjungan industri untuk 133 mahasiswa.",
    ],
    skills: [
      "Leadership",
      "External Relations",
      "Mitra Evaluation",
      "Institutional Negotiation",
    ],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "semua", label: "Semua" },
  { id: "Web / Fullstack", label: "Web / Fullstack" },
  { id: "Mobile", label: "Mobile" },
  { id: "UI/UX", label: "UI/UX" },
  { id: "System Analyst", label: "System Analyst" },
];

export const SMKI_COMPARISON = {
  beforeLabel: "SEBELUM REDESAIN (WIREFRAME LAMA)",
  afterLabel: "SESUDAH REDESAIN (DESIGN SYSTEM FIGMA)",
  beforePoints: [
    "Formulir Sub-Modul A & Sub-Modul B pada wireframe lama menumpuk dalam satu layar panjang tanpa pengelompokan tahap.",
    "Struktur navigasi Modul SMKI membuat pengguna internal memerlukan banyak langkah untuk memeriksa status pengajuan.",
    "Pesan validasi dan indikator status persetujuan belum seragam antar halaman internal.",
  ],
  afterPoints: [
    "Information Architecture dan User Flow ditata ulang berdasarkan hasil Heuristic Evaluation serta survei kebutuhan pengguna internal.",
    "Sub-Modul A dan Sub-Modul B menggunakan komponen Design System Figma terstruktur dengan pembagian blok input yang jelas.",
    "Prototype interaktif memperjelas alur pemantauan antrean, status verifikasi, dan konsistensi tombol aksi.",
  ],
};

export const SPBE_SYSTEMS = [
  {
    id: "sistem-a",
    code: "SISTEM A",
    name: "Sistem SPBE A",
    scope: "Usulan Sistem SPBE Perangkat Daerah [NDA / Disamarkan]",
    focus:
      "Pemodelan kebutuhan fungsional dan analisis kelayakan estimasi pengembangan berbasis Use Case Point (UCP).",
    uawNote:
      "Klasifikasi aktor pengguna operasional, verifikator, dan pengelola layanan pada pemodelan Sparx Enterprise Architect.",
    uucwNote:
      "Pembobotan transaksi use case utama dan skenario alternatif (Simple, Average, Complex) untuk memetakan skala fitur.",
    tcfEcfNote:
      "Kalibrasi Technical Complexity Factor (TCF) dan Environmental Complexity Factor (ECF) untuk menghasilkan rekomendasi kelayakan estimasi.",
  },
  {
    id: "sistem-b",
    code: "SISTEM B",
    name: "Sistem SPBE B",
    scope: "Usulan Sistem SPBE Perangkat Daerah [NDA / Disamarkan]",
    focus:
      "Evaluasi kelayakan arsitektur use case dan perhitungan estimasi pengembangan sistem layanan digital perangkat daerah.",
    uawNote:
      "Identifikasi peran aktor internal serta antarmuka sistem pendukung yang berinteraksi dalam alur layanan Sistem B.",
    uucwNote:
      "Inventarisasi jumlah transaksi tiap use case pada modul inti guna menyusun bobot UUCW yang objektif.",
    tcfEcfNote:
      "Penerapan faktor teknis (TCF) dan kesiapan lingkungan pengembangan (ECF) menuju rekomendasi kelayakan pengembangan.",
  },
  {
    id: "integrasi-sistem-c",
    code: "SISTEM C",
    name: "Integrasi Sistem C",
    scope: "Usulan Integrasi Lintas Sistem SPBE [NDA / Disamarkan]",
    focus:
      "Analisis kelayakan integrasi data dan interoperabilitas antar sistem perangkat daerah menggunakan metode UCP.",
    uawNote:
      "Pemetaan aktor eksternal berbasis pertukaran data API serta operator administrasi pada skenario integrasi.",
    uucwNote:
      "Pengelompokan use case sinkronisasi data, validasi lintas modul, dan pelaporan terpadu ke dalam bobot UUCW.",
    tcfEcfNote:
      "Pembobotan aspek interoperabilitas dan keamanan integrasi pada TCF bersama ECF untuk menyusun rekomendasi kelayakan.",
  },
];

export const PROJECTS = [
  {
    id: "aptika-smki",
    slug: "smki-nda",
    tabTitle: "SMKI [NDA]",
    catalogNumber: "KRY-01",
    url: "ferdy://karya/smki-nda",
    featured: true,
    isNda: true,
    categories: ["Web / Fullstack", "UI/UX"],
    primaryCategory: "UI/UX",
    accentKey: "rust",
    context: "Magang Diskominfo Provinsi Jawa Barat",
    title: "UI/UX & Fullstack: Aplikasi Internal Aptika (Modul SMKI)",
    shortTitle: "Aplikasi Internal Aptika (Modul SMKI)",
    role: "Fullstack Developer & UI/UX Designer Intern",
    tech: [
      "Figma",
      "Fullstack Web",
      "UML / ERD",
      "Heuristic Evaluation",
      "Design System",
      "QA Testing",
    ],
    summary:
      "Studi kasus gabungan peran Fullstack (Sub-Modul A & Sub-Modul B) dan redesain antarmuka UI/UX Modul SMKI pada Aplikasi Internal Aptika berdasarkan Heuristic Evaluation dan survei kebutuhan pengguna internal. Detail fungsional spesifik disamarkan sesuai NDA.",
    highlights: [
      "Menyusun analisis kebutuhan fungsional, pemodelan UML & ERD, serta mockup Figma sebelum implementasi.",
      "Mengembangkan Sub-Modul A dan Sub-Modul B pada Modul SMKI di Aplikasi Internal Aptika secara fullstack (database, backend, frontend, dan QA testing mandiri).",
      "Melakukan Heuristic Evaluation dan survei kebutuhan pengguna internal untuk meredesain Information Architecture, User Flow, Wireframe, Design System, dan Prototype interaktif di Figma.",
      "Menampilkan komparasi Before-After dalam bentuk wireframe generik (dummy data) guna menjaga kerahasiaan data instansi.",
    ],
    specialWidget: "smki-slider",
    keywords: [
      "smki",
      "aptika",
      "diskominfo",
      "figma",
      "ui/ux",
      "uiux",
      "sub-modul",
      "uml",
      "erd",
      "heuristic",
      "nda",
    ],
  },
  {
    id: "spbe-ucp",
    slug: "spbe-nda",
    tabTitle: "SPBE [NDA]",
    catalogNumber: "KRY-02",
    url: "ferdy://karya/spbe-nda",
    featured: true,
    isNda: true,
    categories: ["System Analyst"],
    primaryCategory: "System Analyst",
    accentKey: "pine",
    context: "Magang Diskominfo Provinsi Jawa Barat",
    title: "Analisis Kelayakan & Estimasi 3 Sistem SPBE (Metode UCP)",
    shortTitle: "Analisis 3 Sistem SPBE (UCP)",
    role: "System Analyst (SPBE) Intern",
    tech: [
      "Sparx Enterprise Architect",
      "Use Case Point (UCP)",
      "UAW / UUCW",
      "TCF / ECF",
      "System Analysis",
    ],
    summary:
      "Pemodelan sistem menggunakan Sparx Enterprise Architect dan penerapan metode Use Case Point (UAW, UUCW, TCF, ECF) untuk menyusun analisis kelayakan estimasi pengembangan pada 3 usulan sistem SPBE perangkat daerah (Sistem A, Sistem B, dan Integrasi Sistem C; disamarkan sesuai NDA).",
    highlights: [
      "Mengoperasikan Sparx Enterprise Architect untuk pemodelan aktor dan diagram use case sistem perangkat daerah.",
      "Menerapkan perhitungan Use Case Point (UAW, UUCW, TCF, ECF) untuk menyusun rekomendasi kelayakan estimasi pengembangan.",
      "Mendokumentasikan evaluasi untuk 3 berkas samaran: Sistem SPBE A, Sistem SPBE B, dan Integrasi Sistem C.",
    ],
    specialWidget: "spbe-switcher",
    keywords: [
      "spbe",
      "ucp",
      "sparx",
      "analyst",
      "system analyst",
      "diskominfo",
      "estimasi",
      "nda",
    ],
  },
  {
    id: "ai-qa-agent",
    slug: "ai-qa",
    tabTitle: "AI Q&A",
    catalogNumber: "KRY-03",
    url: "ferdy://karya/ai-qa",
    featured: true,
    isNda: false,
    categories: ["Web / Fullstack"],
    primaryCategory: "Web / Fullstack",
    accentKey: "cobalt",
    context: "Proyek Multi-Agent Orchestration",
    title: "AI Q&A Agent",
    shortTitle: "AI Q&A Agent",
    role: "Frontend & API Integrator",
    tech: ["JavaScript", "HTML", "CSS", "Node.js", "Gemini API"],
    summary:
      "Mengembangkan agen tanya-jawab AI sebagai bagian dari proyek multi-agent orchestration; berinisiatif membangun antarmuka frontend interaktif dengan Vanilla JS (melampaui syarat awal API-only) serta API Node.js ringan sebagai jembatan aman ke Gemini API secara real-time.",
    highlights: [
      "Berinisiatif membangun antarmuka frontend interaktif dengan Vanilla JavaScript, HTML, dan CSS melampaui spesifikasi awal API-only.",
      "Membangun jembatan API Node.js ringan untuk meneruskan permintaan ke Gemini API secara aman tanpa mengekspos kunci di sisi klien.",
      "Menangani siklus tanya-jawab real-time sebagai bagian dari proyek multi-agent orchestration.",
    ],
    keywords: ["ai", "qa", "gemini", "node", "nodejs", "javascript", "js", "api", "agent"],
  },
  {
    id: "logitrack",
    slug: "logitrack",
    tabTitle: "LogiTrack",
    catalogNumber: "KRY-04",
    url: "ferdy://karya/logitrack",
    featured: true,
    isNda: false,
    categories: ["Mobile"],
    primaryCategory: "Mobile",
    accentKey: "rust",
    context: "Tim 3 Orang (Sole Frontend Developer)",
    title: "LogiTrack",
    shortTitle: "LogiTrack",
    role: "Sole Frontend Developer",
    tech: ["Flutter", "Dart", "Mobile UI", "State Management"],
    summary:
      "Berperan sebagai satu-satunya Frontend Developer dalam tim 3 orang untuk merancang dan membangun seluruh antarmuka mobile (Tracking Dashboard, Task Management, Delivery History, User Profile) lengkap dengan filter chips interaktif, custom floating bottom navigation bar, dan Dark Mode.",
    highlights: [
      "Menangani seluruh antarmuka mobile lintas platform secara mandiri dalam tim berisi 3 orang.",
      "Membangun 4 modul layar utama: Tracking Dashboard, Task Management, Delivery History, dan User Profile.",
      "Mengimplementasikan filter chips interaktif, custom floating bottom navigation bar, state management, dan dukungan Dark Mode.",
    ],
    keywords: ["flutter", "dart", "mobile", "logitrack", "logistik", "dark mode"],
  },
  {
    id: "nyumbangin",
    slug: "nyumbangin",
    tabTitle: "Nyumbangin",
    catalogNumber: "KRY-05",
    url: "ferdy://karya/nyumbangin",
    featured: true,
    isNda: false,
    categories: ["Web / Fullstack"],
    primaryCategory: "Web / Fullstack",
    accentKey: "cobalt",
    context: "Tim 2 Orang (Platform Donasi Kreator)",
    title: "Nyumbangin (Public Donation App)",
    shortTitle: "Nyumbangin",
    role: "Fullstack / Frontend Developer",
    tech: ["Next.js", "MongoDB", "CSS", "Admin Dashboard"],
    summary:
      "Tim 2 orang membangun platform donasi kreator langsung ke kode; membangun Landing Page, User Dashboard, Overlay Settings, Profile, Fund Withdrawal, serta Admin Dashboard untuk verifikasi penarikan dana dan manajemen feedback.",
    highlights: [
      "Mengeksekusi rancangan antarmuka platform donasi publik langsung ke kode menggunakan Next.js dan CSS.",
      "Membangun halaman Landing Page, User Dashboard, Overlay Settings, Profile, dan alur Fund Withdrawal.",
      "Membangun Admin Dashboard untuk verifikasi permintaan pencairan dana dan pengelolaan feedback berbasis MongoDB.",
    ],
    keywords: ["nextjs", "next.js", "next", "mongodb", "donasi", "nyumbangin", "fullstack", "dashboard", "crud"],
  },
  {
    id: "anime-review",
    slug: "anime-review",
    tabTitle: "Anime Review",
    catalogNumber: "KRY-06",
    url: "ferdy://karya/anime-review",
    featured: false,
    isNda: false,
    categories: ["Web / Fullstack"],
    primaryCategory: "Web / Fullstack",
    accentKey: "pine",
    context: "Proyek Capstone (Proyek 2) · Tim 2 Orang",
    title: "Anime Review App",
    shortTitle: "Anime Review App",
    role: "Frontend Lead",
    tech: ["Golang", "MongoDB", "HTML", "CSS"],
    summary:
      "Proyek Capstone (Proyek 2) tim 2 orang; memimpin arsitektur frontend (halaman detail anime, sistem rating interaktif, navigasi kategori) serta ikut mengintegrasikan backend Golang & MongoDB.",
    highlights: [
      "Memimpin arsitektur antarmuka frontend dalam proyek Capstone (Proyek 2) beranggotakan 2 orang.",
      "Merancang halaman detail informasi anime, sistem rating interaktif, dan navigasi kategori terstruktur.",
      "Berkolaborasi langsung dalam integrasi layanan backend Golang dan basis data MongoDB.",
    ],
    keywords: ["golang", "go", "anime", "review", "mongodb", "capstone", "html", "css"],
  },
  {
    id: "e-voting",
    slug: "e-voting",
    tabTitle: "E-Voting",
    catalogNumber: "KRY-07",
    url: "ferdy://karya/e-voting",
    featured: false,
    isNda: false,
    categories: ["Web / Fullstack"],
    primaryCategory: "Web / Fullstack",
    accentKey: "ochre",
    context: "Proyek Akademik Awal (Proyek 1) · Tim 2 Orang",
    title: "E-Voting Platform",
    shortTitle: "E-Voting Platform",
    role: "Frontend Developer",
    tech: ["Laravel", "Blade Template", "HTML", "CSS"],
    summary:
      "Proyek akademik awal (Proyek 1) tim 2 orang; membangun alur pengguna dengan Blade template (autentikasi aman, pemilihan kandidat, auto-redirect pasca-voting) dan dashboard admin CRUD untuk mengatur kandidat, tenggat waktu pemilihan, dan publikasi hasil dinamis.",
    highlights: [
      "Membangun alur pengguna berbasis Laravel Blade Template mencakup autentikasi aman, pemilihan kandidat, dan auto-redirect pasca-voting.",
      "Mengembangkan dashboard admin CRUD untuk pengelolaan kandidat, pengaturan tenggat waktu pemilihan, dan publikasi hasil dinamis.",
      "Dikerjakan dalam tim 2 orang pada Proyek 1 akademik Teknik Informatika ULBI.",
    ],
    keywords: ["laravel", "php", "blade", "voting", "evoting", "e-voting", "crud"],
  },
];

export const SKILL_CATALOG = [
  {
    index: "01",
    code: "LANG",
    title: "Programming Languages",
    accentKey: "cobalt",
    skills: ["JavaScript", "Dart", "Golang", "PHP", "HTML", "CSS"],
  },
  {
    index: "02",
    code: "FRWK",
    title: "Frameworks & Libraries",
    accentKey: "rust",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "Flutter",
      "Tailwind CSS",
      "Laravel",
    ],
  },
  {
    index: "03",
    code: "SPEC",
    title: "Databases, Design & Analysis",
    accentKey: "pine",
    skills: [
      "MongoDB",
      "SQL",
      "Git",
      "GitHub",
      "API Integration (Gemini)",
      "AI-Assisted Tools",
      "Figma & Design System",
      "Sparx Enterprise Architect & Use Case Point (UCP)",
    ],
  },
];

export const CERTIFICATES = [
  {
    title: "Project Management Essentials Professional Certification - PMEPC",
    issuer: "Open Test",
    image: "/pmepcFerdy.png",
    width: 1538,
    height: 723,
  },
  {
    title: "UI/UX Design Course",
    issuer: "Interaction Design Foundation (IxDF)",
  },
  {
    title: "JavaScript Fundamental",
    issuer: "Dicoding Indonesia",
  },
];

export const DEFAULT_TABS = [
  { id: "home", title: "Beranda", url: "ferdy://home", pinned: true },
  { id: "karya", title: "Arsip Karya", url: "ferdy://karya", pinned: false },
  { id: "pengalaman", title: "Pengalaman", url: "ferdy://pengalaman", pinned: false },
  { id: "profil", title: "Profil & Kontak", url: "ferdy://profil", pinned: false },
];

export const BOOKMARKS = [
  { label: "Beranda", tabId: "home" },
  { label: "Semua Karya", tabId: "karya" },
  { label: "SMKI [NDA]", tabId: "project:aptika-smki" },
  { label: "SPBE [NDA]", tabId: "project:spbe-ucp" },
  { label: "LogiTrack", tabId: "project:logitrack" },
  { label: "Nyumbangin", tabId: "project:nyumbangin" },
  { label: "AI Q&A", tabId: "project:ai-qa-agent" },
  { label: "Pengalaman", tabId: "pengalaman" },
  { label: "Kontak", tabId: "profil" },
];

export const QUICK_SEARCH_CHIPS = [
  { label: "Next.js", query: "Next.js" },
  { label: "Flutter", query: "Flutter" },
  { label: "UI/UX SMKI", query: "SMKI" },
  { label: "Pengalaman", query: "Diskominfo" },
];

export const SPEED_DIAL_TILES = [
  { label: "Karya", shortCode: "07", actionType: "tab", tabId: "karya" },
  { label: "SMKI", shortCode: "NDA", actionType: "tab", tabId: "project:aptika-smki" },
  { label: "SPBE", shortCode: "UCP", actionType: "tab", tabId: "project:spbe-ucp" },
  { label: "LogiTrack", shortCode: "FLT", actionType: "tab", tabId: "project:logitrack" },
  { label: "Nyumbangin", shortCode: "NXT", actionType: "tab", tabId: "project:nyumbangin" },
  { label: "AI Q&A", shortCode: "API", actionType: "tab", tabId: "project:ai-qa-agent" },
  { label: "Pengalaman", shortCode: "EXP", actionType: "tab", tabId: "pengalaman" },
  { label: "Profil", shortCode: "BIO", actionType: "tab", tabId: "profil" },
  { label: "Email", shortCode: "@", actionType: "copy-email" },
  { label: "GitHub ↗", shortCode: "GH", actionType: "external", href: "https://github.com/ferdyleoza" },
];

export function resolveTabMeta(tabId) {
  if (tabId === "home") {
    return { id: "home", title: "Beranda", url: "ferdy://home", pinned: true };
  }
  if (tabId === "karya") {
    return { id: "karya", title: "Arsip Karya", url: "ferdy://karya", pinned: false };
  }
  if (tabId === "pengalaman") {
    return { id: "pengalaman", title: "Pengalaman", url: "ferdy://pengalaman", pinned: false };
  }
  if (tabId === "profil") {
    return { id: "profil", title: "Profil & Kontak", url: "ferdy://profil", pinned: false };
  }
  if (tabId === "newtab") {
    return { id: "newtab", title: "Direktori Tab", url: "ferdy://newtab", pinned: false };
  }
  if (tabId.startsWith("project:")) {
    const projectId = tabId.replace("project:", "");
    const project = PROJECTS.find((p) => p.id === projectId);
    if (project) {
      return {
        id: tabId,
        title: project.tabTitle,
        url: project.url,
        pinned: false,
      };
    }
  }
  return { id: "home", title: "Beranda", url: "ferdy://home", pinned: true };
}

export function resolveOmniboxInput(rawInput) {
  const q = rawInput.trim().toLowerCase();
  if (!q) return { tabId: "home", label: "Beranda" };

  if (q === "ferdy://home" || q === "home" || q === "beranda") {
    return { tabId: "home", label: "Beranda" };
  }
  if (q === "ferdy://karya" || q === "karya" || q === "proyek" || q === "projects") {
    return { tabId: "karya", label: "Arsip Karya" };
  }
  if (
    q === "ferdy://pengalaman" ||
    q === "pengalaman" ||
    q === "experience" ||
    q === "magang" ||
    q === "diskominfo" ||
    q === "hima" ||
    q === "ctigroup" ||
    q === "ulbi"
  ) {
    return { tabId: "pengalaman", label: "Pengalaman" };
  }
  if (
    q === "ferdy://profil" ||
    q === "ferdy://kontak" ||
    q === "profil" ||
    q === "kontak" ||
    q === "contact" ||
    q === "email" ||
    q === "cv" ||
    q === "skill" ||
    q === "skills"
  ) {
    return { tabId: "profil", label: "Profil & Kontak" };
  }
  if (q === "ferdy://newtab" || q === "newtab" || q === "direktori") {
    return { tabId: "newtab", label: "Direktori Tab" };
  }

  for (const project of PROJECTS) {
    if (
      q === project.url.toLowerCase() ||
      q === project.slug.toLowerCase() ||
      q === project.id.toLowerCase() ||
      project.title.toLowerCase().includes(q) ||
      project.keywords.some((kw) => kw.includes(q) || q.includes(kw))
    ) {
      return { tabId: `project:${project.id}`, label: project.shortTitle };
    }
  }

  for (const cat of SKILL_CATALOG) {
    if (cat.skills.some((s) => s.toLowerCase().includes(q))) {
      return { tabId: "profil", label: "Profil & Kompetensi" };
    }
  }

  return null;
}
