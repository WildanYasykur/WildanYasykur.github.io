/**
 * ============================================================================
 * data.js — Pusat Konten & Konfigurasi Portofolio
 * ============================================================================
 * Edit file ini untuk mengubah teks profil, tautan sosial media, pengalaman,
 * pelatihan, keahlian, proyek, maupun informasi kontak tanpa perlu mengubah
 * struktur HTML di index.html.
 *
 * Setiap teks memiliki dua versi bahasa:
 *   id -> Bahasa Indonesia (default)
 *   en -> English
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. TAUTAN SOSIAL MEDIA & KONTAK
  // --------------------------------------------------------------------------
  socials: {
    github: "https://github.com/WildanYasykur",
    // Placeholder: ganti "#" dengan URL profil LinkedIn Anda yang sebenarnya
    linkedin: "https://www.linkedin.com/in/wildanyasykur",
    // Placeholder: ganti dengan alamat email aktif Anda
    email: "mailto: dannwil330@gmail.com",
  },

  // --------------------------------------------------------------------------
  // 2. MENU NAVIGASI (NAVBAR)
  // --------------------------------------------------------------------------
  nav: {
    brand: "Wildan Yasykur",
    items: [
      { href: "#beranda", id: "Tentang", en: "About" },
      { href: "#pengalaman", id: "Pengalaman", en: "Experience" },
      { href: "#pelatihan", id: "Pelatihan", en: "Training" },
      { href: "#keahlian", id: "Keahlian", en: "Skills" },
      { href: "#proyek", id: "Proyek", en: "Projects" },
    ],
    cta: { href: "#kontak", id: "Kontak", en: "Contact" },
  },

  // --------------------------------------------------------------------------
  // 3. PROFIL & HERO SECTION (BENTO GRID)
  // --------------------------------------------------------------------------
  profile: {
    pageTitle: {
      id: "Muhammad Wildan Yasykur — IT Support Specialist",
      en: "Muhammad Wildan Yasykur — IT Support Specialist",
    },
    fullName: "Muhammad Wildan Yasykur, S.Kom.",
    statusPill: {
      id: "IT Support Staff • Open to Connect",
      en: "IT Support Staff • Open to Connect",
    },
    headlinePrimary: {
      id: "IT Support Specialist",
      en: "IT Support Specialist",
    },
    headlineAccent: {
      id: "& Infrastructure Enthusiast",
      en: "& Infrastructure Enthusiast",
    },
    description: {
      id: "Lulusan Sistem Informasi Universitas Negeri Semarang (UNNES) dengan passion di dunia infrastruktur dan operasional teknis IT. Berpengalaman dalam end-user support, troubleshooting jaringan, dan pengelolaan aset perangkat keras di lingkungan kerja nyata.",
      en: "An Information Systems graduate from Universitas Negeri Semarang (UNNES) with a strong passion for IT infrastructure and technical operations. Experienced in end-user support, network troubleshooting, and hardware asset management in real-world environments.",
    },
    buttons: {
      projects: {
        href: "#proyek",
        id: "Lihat Proyek",
        en: "View Projects",
      },
      githubLabel: "GitHub",
    },

    // Kartu Samping Atas: Current Focus
    currentFocus: {
      title: { id: "Current Focus", en: "Current Focus" },
      items: [
        {
          title: { id: "End-User Infrastructure", en: "End-User Infrastructure" },
          subtitle: {
            id: "Troubleshooting & helpdesk support",
            en: "Troubleshooting & helpdesk support",
          },
        },
        {
          title: { id: "MikroTik Dasar", en: "MikroTik Fundamentals" },
          subtitle: {
            id: "Routing, VLAN & manajemen jaringan",
            en: "Routing, VLAN & network management",
          },
        },
        {
          title: { id: "Home-Lab Virtualization", en: "Home-Lab Virtualization" },
          subtitle: {
            id: "Proxmox, VM & eksperimen server",
            en: "Proxmox, VMs & server experiments",
          },
        },
      ],
    },

    // Kartu Samping Bawah: Lokasi & Pendidikan
    locationEducation: {
      title: { id: "Lokasi & Pendidikan", en: "Location & Education" },
      location: "Boyolali / Solo Raya",
      region: {
        id: "Jawa Tengah, Indonesia",
        en: "Central Java, Indonesia",
      },
      degree: {
        id: "S.Kom. Sistem Informasi",
        en: "B.Cs. Information Systems",
      },
      university: {
        id: "Universitas Negeri Semarang (UNNES)",
        en: "Universitas Negeri Semarang (UNNES)",
      },
    },
  },

  // --------------------------------------------------------------------------
  // 4. PENGALAMAN KERJA (Urutan kronologis dari terbaru)
  // --------------------------------------------------------------------------
  experienceSection: {
    eyebrow: { id: "Rekam Jejak", en: "Track Record" },
    title: { id: "Pengalaman Kerja", en: "Work Experience" },
    subtitle: {
      id: "Tiga peran profesional yang membentuk kemampuan teknis, analitis, dan orientasi pelayanan saya.",
      en: "Three professional roles that shaped my technical, analytical, and service-oriented capabilities.",
    },
    items: [
      {
        role: { id: "IT Support Staff", en: "IT Support Staff" },
        company: "PT. Berkah Cinta Ridho Indonesia",
        period: { id: "Saat Ini", en: "Present" },
        isCurrent: true,
        employmentType: { id: "Full-time", en: "Full-time" },
        theme: "blue", // Pilihan tema: "blue", "violet", "orange"
        icon: "monitor",
        tags: ["MikroTik", "CCTV", "Helpdesk", "Hardware"],
        bullets: [
          {
            id: "Menangani troubleshooting dan pemeliharaan infrastruktur IT end-user meliputi PC, laptop, tablet, dan printer.",
            en: "Handled troubleshooting and maintenance of end-user IT infrastructure including PCs, laptops, tablets, and printers.",
          },
          {
            id: "Mengelola jaringan dasar berbasis MikroTik serta instalasi dan pemeliharaan sistem CCTV perusahaan.",
            en: "Managed basic MikroTik-based networking as well as installation and maintenance of company CCTV systems.",
          },
        ],
        metric: null,
      },
      {
        role: { id: "Data Annotator", en: "Data Annotator" },
        company: "PT. Concentrix Services Indonesia",
        period: {
          id: "Juli 2025 – November 2026",
          en: "July 2025 – November 2026",
        },
        isCurrent: false,
        employmentType: { id: "Kontrak", en: "Contract" },
        theme: "violet",
        icon: "sparkles",
        tags: ["Machine Learning", "AI Data", "QA"],
        bullets: [
          {
            id: "Melabeli dan memverifikasi data untuk pelatihan model Machine Learning & AI dengan standar akurasi tinggi.",
            en: "Labeled and verified datasets for Machine Learning & AI model training with high accuracy standards.",
          },
          {
            id: "Menjaga kualitas dan konsistensi lebih dari 2.600 kasus data harian sesuai panduan anotasi.",
            en: "Maintained quality and consistency across more than 2,600 daily data cases according to annotation guidelines.",
          },
        ],
        metric: {
          value: "2.600+",
          label: { id: "kasus data\nper hari", en: "data cases\nper day" },
        },
      },
      {
        role: {
          id: "Customer Operations Representative",
          en: "Customer Operations Representative",
        },
        company: "Shopee Indonesia",
        period: { id: "1 Tahun", en: "1 Year" },
        isCurrent: false,
        employmentType: { id: "Full-time", en: "Full-time" },
        theme: "orange",
        icon: "chat",
        tags: [
          { id: "Customer Support", en: "Customer Support" },
          { id: "SLA", en: "SLA" },
          { id: "Logistik", en: "Logistics" },
        ],
        bullets: [
          {
            id: "Menyelesaikan 70–100 tiket kendala pelanggan harian terkait logistik, pengiriman, dan pembayaran.",
            en: "Resolved 70–100 daily customer issue tickets covering logistics, shipping, and payments.",
          },
          {
            id: "Menangani proses pengembalian dana (refund) secara tepat waktu sesuai SLA dan kebijakan platform.",
            en: "Processed customer refund requests accurately in compliance with SLA targets and platform policies.",
          },
        ],
        metric: {
          value: "70–100",
          label: { id: "tiket\nper hari", en: "tickets\nper day" },
        },
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. PELATIHAN & STUDI INDEPENDEN
  // --------------------------------------------------------------------------
  trainingSection: {
    eyebrow: { id: "Pengembangan Diri", en: "Self Development" },
    title: {
      id: "Pelatihan & Studi Independen",
      en: "Training & Independent Study",
    },
    subtitle: {
      id: "Program terstruktur yang memperluas wawasan teknis, produk, dan kolaborasi tim.",
      en: "Structured programs that expanded my technical, product, and team collaboration capabilities.",
    },
    items: [
      {
        title: {
          id: "Product Management Bootcamp",
          en: "Product Management Bootcamp",
        },
        organizer: { id: "Binar Academy", en: "Binar Academy" },
        theme: "blue",
        icon: "briefcase",
        badges: [
          { id: "Bootcamp", en: "Bootcamp", accent: true },
          { id: "Sertifikat", en: "Certificate", accent: false },
        ],
        bullets: [
          {
            id: "Mempelajari perumusan produk digital dan riset kebutuhan pengguna (user research).",
            en: "Learned digital product formulation and user needs research.",
          },
          {
            id: "Menyusun PRD (Product Requirement Document) serta berkolaborasi lintas tim berbasis Agile/Scrum.",
            en: "Authored PRDs (Product Requirement Documents) and collaborated cross-functionally using Agile/Scrum.",
          },
        ],
        tags: [
          { id: "Product Thinking", en: "Product Thinking" },
          { id: "PRD", en: "PRD" },
          { id: "Agile", en: "Agile" },
          { id: "Scrum", en: "Scrum" },
        ],
      },
      {
        title: {
          id: "Studi Independen — Program SEAL",
          en: "Independent Study — SEAL Program",
        },
        organizer: {
          id: "Social Economic Accelerator Lab",
          en: "Social Economic Accelerator Lab",
        },
        theme: "teal",
        icon: "cap",
        badges: [
          { id: "Studi Independen", en: "Independent Study", accent: true },
          { id: "Akselerasi Talenta", en: "Talent Acceleration", accent: false },
        ],
        bullets: [
          {
            id: "Mengikuti program akselerasi talenta digital dalam pengembangan solusi teknologi terapan.",
            en: "Participated in a digital talent acceleration program focused on developing applied technology solutions.",
          },
          {
            id: "Menjalankan kerja tim berbasis proyek untuk merancang solusi yang berdampak sosial-ekonomi.",
            en: "Executed project-based teamwork to build solutions with real social and economic impact.",
          },
        ],
        tags: [
          { id: "Teknologi Terapan", en: "Applied Tech" },
          { id: "Kerja Tim", en: "Teamwork" },
          { id: "Berbasis Proyek", en: "Project-Based" },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. KEAHLIAN & PENDIDIKAN
  // --------------------------------------------------------------------------
  skillsSection: {
    eyebrow: { id: "Kompetensi", en: "Competencies" },
    title: { id: "Keahlian & Pendidikan", en: "Skills & Education" },
    subtitle: {
      id: "Alat dan teknologi yang saya kuasai, serta latar belakang akademis dan kepemimpinan.",
      en: "Tools and technologies I work with, alongside my academic background and leadership experience.",
    },
    techCardTitle: { id: "Tech & Tools", en: "Tech & Tools" },
    skillGroups: [
      {
        label: { id: "Hardware & Sistem", en: "Hardware & Systems" },
        items: [
          {
            id: "Hardware & CCTV Troubleshooting",
            en: "Hardware & CCTV Troubleshooting",
            style: "dark-dot",
          },
          {
            id: "Windows & Linux",
            en: "Windows & Linux",
            style: "dark-dot",
          },
          {
            id: "Ubuntu / Proxmox VE",
            en: "Ubuntu / Proxmox VE",
            style: "dark-sub",
          },
        ],
      },
      {
        label: { id: "Jaringan", en: "Networking" },
        items: [
          {
            id: "MikroTik Dasar",
            en: "MikroTik Fundamentals",
            style: "blue",
          },
        ],
      },
      {
        label: { id: "Dev & Produktivitas", en: "Dev & Productivity" },
        items: [
          {
            id: "Git & GitHub",
            en: "Git & GitHub",
            style: "light-github",
          },
          {
            id: "✦ AI-Assisted Development",
            en: "✦ AI-Assisted Development",
            style: "violet",
          },
          {
            id: "Microsoft Office & Google Workspace",
            en: "Microsoft Office & Google Workspace",
            style: "light",
          },
        ],
      },
    ],
    eduCardTitle: {
      id: "Pendidikan & Kepemimpinan",
      en: "Education & Leadership",
    },
    education: {
      badge: "S1",
      degree: {
        id: "S.Kom. Sistem Informasi",
        en: "B.Cs. Information Systems",
      },
      institution: {
        id: "Universitas Negeri Semarang (UNNES)",
        en: "Universitas Negeri Semarang (UNNES)",
      },
      pills: [
        { id: "Sarjana Komputer", en: "Bachelor of Computer Science", primary: true },
        { id: "Lulus", en: "Graduated", primary: false },
      ],
    },
    leadership: {
      title: {
        id: "Mantan Ketua HIMA ILKOM",
        en: "Former Head of HIMA ILKOM",
      },
      organization: {
        id: "Himpunan Mahasiswa Ilmu Komputer — UNNES",
        en: "Computer Science Student Association — UNNES",
      },
      description: {
        id: "Memimpin organisasi mahasiswa, mengelola program kerja, dan membangun kolaborasi antar divisi.",
        en: "Led the student organization, managed strategic programs, and fostered cross-division collaboration.",
      },
    },
  },

  // --------------------------------------------------------------------------
  // 7. PROYEK & EKSPLORASI LAB
  // --------------------------------------------------------------------------
  projectsSection: {
    eyebrow: { id: "Portofolio", en: "Portfolio" },
    title: {
      id: "Proyek & Eksplorasi Lab",
      en: "Projects & Lab Exploration",
    },
    subtitle: {
      id: "Hal-hal yang saya bangun — dari utilitas kerja nyata hingga eksperimen home-lab dan game.",
      en: "Things I built — from practical work utilities to home-lab experiments and browser games.",
    },
    items: [
      {
        category: { id: "Web App", en: "Web App" },
        theme: "blue",
        icon: "document",
        title: {
          id: "Web Aplikasi Dokumentasi Standalone",
          en: "Standalone Documentation Web App",
        },
        description: {
          id: "Aplikasi pencatat SOP & troubleshooting berbasis HTML5, Tailwind CSS, dan LocalStorage dengan fitur export Markdown serta tema dark mode tech.",
          en: "SOP & troubleshooting note-taking app built with HTML5, Tailwind CSS, and LocalStorage featuring Markdown export and a tech dark mode theme.",
        },
        tags: ["HTML5", "Tailwind CSS", "LocalStorage", "Markdown"],
        url: "https://github.com/WildanYasykur/app-dokumentasi",
        ctaLabel: { id: "Lihat Repository", en: "View Repository" },
      },
      {
        category: { id: "Home Lab", en: "Home Lab" },
        theme: "teal",
        icon: "server",
        title: {
          id: "Home Lab Virtualisasi & Self-Hosted AI Agent",
          en: "Virtualization Home Lab & Self-Hosted AI Agent",
        },
        description: {
          id: "Konfigurasi Proxmox VE, lingkungan Ubuntu Server/Desktop GUI (xRDP & SSH), serta integrasi Hermes Agent yang terhubung ke bot WhatsApp otomatis.",
          en: "Proxmox VE virtualization setup, Ubuntu Server/Desktop GUI environment (xRDP & SSH), and Hermes Agent integration connected to an automated WhatsApp bot.",
        },
        tags: ["Proxmox VE", "Ubuntu GUI/Server", "xRDP & SSH", "Hermes Agent", "WhatsApp Bot"],
        url: null,
        privateNote: {
          id: "Eksplorasi infrastruktur lab privat — dokumentasi tersedia atas permintaan.",
          en: "Private lab infrastructure exploration — documentation available on request.",
        },
      },
      {
        category: { id: "Browser Game", en: "Browser Game" },
        theme: "orange",
        icon: "game",
        title: {
          id: "Impostor Ultimate Pro",
          en: "Impostor Ultimate Pro",
        },
        description: {
          id: "Game deduksi sosial berbasis browser yang mobile-friendly dengan sistem peran kustom, timer diskusi, dan leaderboard lokal.",
          en: "A mobile-friendly browser-based social deduction game with custom role systems, discussion timers, and a local leaderboard.",
        },
        tags: ["HTML5", "Vanilla JS", "Tailwind CSS", "Mobile-Friendly"],
        url: null,
        privateNote: {
          id: "Proyek privat — demo tersedia atas permintaan.",
          en: "Private project — demo available on request.",
        },
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. KONTAK & FOOTER
  // --------------------------------------------------------------------------
  contactSection: {
    title: { id: "Mari Berkolaborasi", en: "Let's Collaborate" },
    description: {
      id: "Saya terbuka untuk peluang kerja, diskusi teknis infrastruktur IT, maupun kolaborasi proyek. Silakan terhubung melalui platform di bawah ini.",
      en: "I am open to job opportunities, IT infrastructure technical discussions, and project collaborations. Feel free to connect via any platform below.",
    },
    buttons: {
      github: { id: "GitHub", en: "GitHub" },
      linkedin: { id: "LinkedIn", en: "LinkedIn" },
      email: { id: "Kirim Email", en: "Send Email" },
    },
    locationText: {
      id: "Boyolali / Solo Raya, Jawa Tengah",
      en: "Boyolali / Solo Raya, Central Java",
    },
    availabilityText: {
      id: "Tersedia untuk peluang baru",
      en: "Available for new opportunities",
    },
  },

  footer: {
    copyright: {
      id: "© 2026 Muhammad Wildan Yasykur, S.Kom.",
      en: "© 2026 Muhammad Wildan Yasykur, S.Kom.",
    },
    backToTop: {
      id: "↑ Kembali ke atas",
      en: "↑ Back to top",
    },
  },
};
  