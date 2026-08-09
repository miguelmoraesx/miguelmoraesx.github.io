export type PortfolioLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type Experience = {
  organization: string;
  role: string;
  period: string;
  program?: string;
  description: string;
  details?: string[];
  supporting?: boolean;
};

export type Project = {
  title: string;
  period: string;
  categories: string[];
  summary: string;
  technologies: string[];
  metric?: string;
  link?: PortfolioLink;
};

export const portfolio = {
  metadata: {
    title: "Miguel Moraes — Software Engineering & Android System Security",
    description:
      "Computer Science undergraduate at UFAM working across software engineering, Android system security, cybersecurity, and artificial intelligence research.",
  },
  accessibility: {
    skipToContent: "Skip to content",
    primaryNavigation: "Primary navigation",
    mobileNavigation: "Mobile navigation",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
  },
  profile: {
    fullName: "Miguel Oliveira Moraes de Souza",
    shortName: "Miguel Souza",
    eyebrow: "Computer Science @ UFAM",
    focus: ["Software Engineering", "Android Security", "Cybersecurity", "AI"],
    introduction:
      "Computer Science undergraduate at UFAM working with Android system security and software development at SiDi, alongside undergraduate research in Cybersecurity and Artificial Intelligence.",
    location: "Manaus, Amazonas, Brazil",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavigationItem[],
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/miguelmoraesx",
      external: true,
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/miguel-moraes-7a2535309/",
      external: true,
    },
    lattes: {
      label: "Lattes",
      href: "https://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K1591338H9",
      external: true,
    },
    resume: {
      label: "Resume",
      href: "/cv/Resume.pdf",
      external: true,
    },
    email: {
      label: "Email",
      href: "mailto:miguel.moraes@ecomp.ufa.edu.br",
    },
    phone: {
      label: "+55 92 99157-0210",
      href: "tel:+5592991570210",
    },
  } satisfies Record<string, PortfolioLink>,
  about: {
    title: "About",
    paragraphs: [
      "I am a Computer Science undergraduate at the Federal University of Amazonas (UFAM), currently working with software development and R&D focused on Android system security at SiDi.",
      "My work and interests sit between software engineering, Android systems, cybersecurity, and artificial intelligence. At UFAM, I am also a PIBITI/CNPq undergraduate researcher evaluating Large Language Models in cybersecurity through PonderSEC, and I take part in PET Computação and Motorola DevTitans.",
    ],
  },
  experience: {
    title: "Experience",
    introduction:
      "Professional and research experience across software engineering, Android system security, cybersecurity, and AI.",
    items: [
      {
        organization: "SiDi",
        role: "Software Engineer — Android System Security",
        period: "Jun 2026 — Present",
        description:
          "Working on software development and Android system security across Kernel, System and Framework layers, including Android internals and malware analysis.",
      },
      {
        organization: "Federal University of Amazonas — UFAM",
        role: "Undergraduate Researcher — Cybersecurity & AI",
        period: "Sep 2025 — Present",
        program: "PIBITI / CNPq",
        description:
          "Applied research on evaluating language model responses to cybersecurity questions through PonderSEC.",
        details: [
          "Experiment organization, response evaluation, and technical documentation",
          "Research software development with Python, Django, PostgreSQL, and Docker",
        ],
      },
      {
        organization: "Instituto de Desenvolvimento Tecnológico",
        role: "Red Team Monitor",
        period: "Oct 2025",
        description:
          "Supported offensive security laboratories and practical exercises in controlled Linux environments.",
      },
      {
        organization: "Independent",
        role: "Freelance Web Developer",
        period: "Jan 2025 — Mar 2025",
        description:
          "Developed and maintained websites, gathered requirements, and automated processes with n8n.",
        supporting: true,
      },
    ] satisfies Experience[],
  },
  work: {
    title: "Selected work",
    introduction: "Three projects connecting cybersecurity, Android, artificial intelligence, and systems programming.",
    items: [
      {
        title: "PonderSEC",
        period: "2025 — Present",
        categories: ["Cybersecurity", "LLMs", "Research"],
        summary:
          "A research platform for evaluating and comparing answers generated by Large Language Models to cybersecurity questions through human and automated assessment, metrics, experiment management, response analysis, and dashboards.",
        technologies: ["Python", "Django", "PostgreSQL", "Docker"],
      },
      {
        title: "PortScanner",
        period: "2026",
        categories: ["Android", "Cybersecurity", "Networking"],
        summary:
          "An Android application for scanning TCP ports and identifying more than 35 network services, using sockets, Thread, and Handler/Looper, with testing through ADB and physical devices.",
        technologies: ["Android", "Java", "TCP/IP", "Sockets"],
        link: {
          label: "GitHub",
          href: "https://github.com/miguelmoraesx/PortScanner",
          external: true,
        },
      },
      {
        title: "PIN Brute Force",
        period: "2025",
        categories: ["Systems", "Parallel Computing"],
        summary:
          "Sequential and parallel PIN brute-force implementation in C using pthreads, exploring concurrency, atomic operations and performance differences between execution strategies.",
        technologies: ["C", "pthreads"],
        metric: "4.15x speedup using 4 threads.",
        link: {
          label: "Source Code",
          href: "https://github.com/miguelmoraesx/Trabalho-de-SO-part2/tree/main/task3/src",
          external: true,
        },
      },
    ] satisfies Project[],
  },
  education: {
    title: "Education & activities",
    degree: {
      institution: "Federal University of Amazonas — UFAM",
      title: "Bachelor’s Degree in Computer Science",
      period: "2024 — Expected 2028",
      location: "Manaus, Amazonas, Brazil",
    },
    activities: [
      {
        title: "Motorola DevTitans — Class 9",
        organization: "Embedded Android program",
        period: "Apr 2026 — Present",
        description:
          "Training in Android, Linux, C/C++, Java, Kotlin, Android Architecture, and Embedded Systems.",
      },
      {
        title: "PET Computação",
        organization: "Federal University of Amazonas",
        period: "Academic activity",
        description: "University program spanning teaching, research, and extension.",
      },
    ],
  },
  awards: {
    title: "Awards",
    items: [
      {
        year: "2023",
        title: "Gold Medal",
        competition: "Brazilian Astronomy and Astronautics Olympiad (OBA)",
        officialName: "Olimpíada Brasileira de Astronomia e Astronáutica",
      },
      {
        year: "2022",
        title: "Silver Medal",
        competition: "Brazilian Astronomy and Astronautics Olympiad (OBA)",
        officialName: "Olimpíada Brasileira de Astronomia e Astronáutica",
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        title: "Android & systems",
        items: ["Android", "Java", "Kotlin", "C", "C++", "Linux", "ADB"],
      },
      {
        title: "Cybersecurity",
        items: ["Android Security", "Networking", "TCP/IP", "Sockets"],
      },
      {
        title: "AI & research",
        items: ["Artificial Intelligence", "Machine Learning", "Large Language Models", "Data Analysis"],
      },
      {
        title: "Development & tools",
        items: ["Python", "Django", "Git", "Docker", "PostgreSQL"],
      },
    ],
  },
  contact: {
    title: "Contact",
    heading: "Let’s connect.",
    introduction:
      "For conversations about research, software engineering, and security, feel free to get in touch.",
    email: "miguel.moraes@ecomp.ufa.edu.br",
    location: "Manaus, Amazonas, Brazil",
  },
} as const;
