export type Locale = "en" | "pt";

export type Project = {
  title: string;
  kicker: string;
  summary: string;
  technologies: string[];
  href: string;
  hrefLabel: string;
};

const shared = {
  name: "Miguel Oliveira Moraes de Souza",
  shortName: "Miguel Moraes",
  github: "https://github.com/miguelmoraesx",
  linkedin: "https://www.linkedin.com/in/miguel-moraes-7a2535309/",
  lattes: "https://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K1591338H9",
  email: "miguelmoraess1212@gmail.com",
  pondersecSite: "https://pondersec.icomp.ufam.edu.br/",
  pondersecRepo: "https://github.com/miguelmoraesx/Pondersec-judgeAI",
  enapetSite: "https://eventos.reitoria.unesp.br/enapet-2026/",
  enapetRepo: "https://github.com/miguelmoraesx/enapet",
};

export const content = {
  en: {
    ...shared,
    lang: "en",
    metadata: {
      title: "Miguel Moraes — Software Engineer & AI Security Researcher",
      description: "Software Engineer at iFood working in AI Security and an undergraduate researcher at the Federal University of Amazonas.",
    },
    nav: [["PonderSec", "#pondersec"], ["Experience", "#experience"], ["Research", "#research"], ["Projects", "#work"], ["Contact", "#contact"]],
    languageLabel: "Português",
    languageHref: "/pt/",
    skip: "Skip to content",
    theme: { light: "Use light theme", dark: "Use dark theme" },
    menu: { open: "Open navigation", close: "Close navigation" },
    hero: {
      eyebrow: "Software engineering · AI security · Research",
      headline: "I build and study systems where AI meets security.",
      body: "Software Engineer at iFood working in AI Security, and a Computer Science undergraduate at the Federal University of Amazonas. My work and research focus on software engineering, artificial intelligence, and cybersecurity.",
      primary: "Visit PonderSec",
      linkedin: "Connect on LinkedIn",
      github: "View GitHub",
      signal: "Current focus",
      focus: ["Software engineering", "AI security", "LLM evaluation", "Cybersecurity research"],
    },
    sections: {
      pondersec: ["01", "PonderSec", "The central technical and scientific project in my current research."],
      experience: ["02", "Professional experience", "A concise record of verified work in AI security and Android system security."],
      research: ["03", "Research & scientific communication", "Ongoing research and work presented in academic and national settings, labeled by their verified status."],
      awards: ["04", "Selected awards", "Academic distinctions with enduring relevance."],
      work: ["05", "Selected projects", "Only projects that add a distinct, concrete signal beyond the featured research."],
      about: ["06", "Education", "Computer Science at UFAM, connected to research, teaching, and extension through IComp and PET Computação."],
      contact: ["07", "Contact", "For conversations about software engineering, AI security, and research."],
    },
    featured: {
      kicker: "PIBITI/CNPq · Collaborative research",
      title: "Evaluating language-model answers in cybersecurity.",
      summary: "PonderSec explores how language models answer cybersecurity questions and how those answers can be assessed. Its public artifacts include an official cybersecurity chat and a collaborative Django prototype for multi-model comparison and LLM-as-a-judge experiments.",
      evidence: "The portfolio distinguishes the deployed public interface, the source prototype, and research directions that are not yet validated results.",
      official: "Visit Official Website",
      source: "View Source Code",
      caseStudy: "Read technical case study",
      imageAlt: "PonderSec official public chat interface for cybersecurity questions",
    },
    projects: [
      { title: "Alugaí", kicker: "Product engineering · Collaborative", summary: "A collaborative rental-discovery product prototype for Manaus, combining a Next.js interface, map-based exploration, and structured demonstration data.", technologies: ["Next.js", "TypeScript", "Leaflet", "OpenStreetMap"], href: "https://github.com/miguelmoraesx/alugai", hrefLabel: "View repository" },
      { title: "PortScanner", kicker: "Android · Networking", summary: "An educational Android application that scans TCP port ranges without blocking the interface, mapping known ports to services through sockets and background threads.", technologies: ["Java", "Android", "TCP/IP", "Sockets"], href: "https://github.com/miguelmoraesx/PortScanner", hrefLabel: "View repository" },
    ] satisfies Project[],
    experience: [
      { org: "iFood", role: "Software Engineer · AI Security", period: "2026 — Present", text: "Software engineering in the AI Security team. Public details remain intentionally limited to protect internal systems and confidential work." },
      { org: "SiDi", role: "Software Engineer · Android System Security", period: "Previous", text: "Software engineering focused on Android system security." },
      { org: "UFAM · PIBITI/CNPq", role: "Undergraduate researcher", period: "Research", text: "Applied research on evaluating language-model answers to cybersecurity questions through PonderSec." },
    ],
    research: {
      items: [
        { type: "Research in progress", year: "2025 — Present", title: "PonderSec — LLM evaluation in cybersecurity", meta: "UFAM · PIBITI/CNPq · Collaborative", text: "Research software and methodology for generating, comparing, and evaluating language-model answers in the cybersecurity domain.", links: [["Official website", "https://pondersec.icomp.ufam.edu.br/"], ["Case study", "/pondersec/"]] },
        { type: "Work presented", year: "2026", title: "Do ensino médio à Computação: abordagem extensionista do PET para divulgação científica", meta: "XXXI ENAPET · UNESP, Botucatu, São Paulo · 20–22 November 2026", text: "Scientific communication based on a PET Computação extension initiative connecting public-school students with computing degrees, university access, research, and career paths. Supporting survey instruments are publicly available; no DOI or formal proceedings link was verified.", links: [["Event", "https://eventos.reitoria.unesp.br/enapet-2026/"], ["Research materials", "https://github.com/miguelmoraesx/enapet"]] },
      ],
      education: {
        degree: "B.Sc. in Computer Science",
        school: "Federal University of Amazonas · Institute of Computing",
        text: "Undergraduate since 2024 and a member of PET Computação, a program integrating teaching, research, and extension.",
      },
    },
    awards: [
      ["2023", "Gold Medal · 26th Brazilian Astronomy and Astronautics Olympiad", "National school-level science olympiad. Miguel was also listed in the 2023–24 international selection process."],
      ["2022", "Silver Medal · 25th Brazilian Astronomy and Astronautics Olympiad", "Awarded by the Brazilian Astronomy and Astronautics Olympiad (OBA)."],
    ],
    about: [
      "I study Computer Science at the Federal University of Amazonas in Manaus. My academic work combines undergraduate research with PET Computação activities in teaching, research, and extension.",
      "My current technical interests are software engineering, AI security, cybersecurity, language-model evaluation, and the evidence needed to assess AI systems responsibly.",
    ],
    contact: { heading: "Let’s connect.", linkedinCta: "Connect on LinkedIn", emailLabel: "Email", locationLabel: "Based in", location: "Manaus, Amazonas, Brazil" },
  },
  pt: {
    ...shared,
    lang: "pt-BR",
    metadata: {
      title: "Miguel Moraes — Engenharia de Software e Segurança de IA",
      description: "Engenheiro de Software no iFood, com atuação em AI Security, e pesquisador de iniciação científica na Universidade Federal do Amazonas.",
    },
    nav: [["PonderSec", "#pondersec"], ["Experiência", "#experience"], ["Pesquisa", "#research"], ["Projetos", "#work"], ["Contato", "#contact"]],
    languageLabel: "English",
    languageHref: "/",
    skip: "Pular para o conteúdo",
    theme: { light: "Usar tema claro", dark: "Usar tema escuro" },
    menu: { open: "Abrir navegação", close: "Fechar navegação" },
    hero: {
      eyebrow: "Engenharia de software · Segurança de IA · Pesquisa",
      headline: "Construo e estudo sistemas no encontro entre IA e segurança.",
      body: "Engenheiro de Software no iFood, com atuação em AI Security, e estudante de Ciência da Computação na Universidade Federal do Amazonas. Meu trabalho e minha pesquisa concentram-se em engenharia de software, inteligência artificial e cibersegurança.",
      primary: "Visitar o PonderSec",
      linkedin: "Conectar no LinkedIn",
      github: "Ver GitHub",
      signal: "Foco atual",
      focus: ["Engenharia de software", "Segurança de IA", "Avaliação de LLMs", "Pesquisa em cibersegurança"],
    },
    sections: {
      pondersec: ["01", "PonderSec", "O principal projeto técnico e científico da minha pesquisa atual."],
      experience: ["02", "Experiência profissional", "Um registro conciso da atuação verificada em segurança de IA e segurança de sistemas Android."],
      research: ["03", "Pesquisa e comunicação científica", "Pesquisa em andamento e trabalhos apresentados em contextos acadêmicos e nacionais, identificados por seu status comprovado."],
      awards: ["04", "Premiações selecionadas", "Distinções acadêmicas com relevância duradoura."],
      work: ["05", "Projetos selecionados", "Somente projetos que acrescentam um sinal técnico concreto além da pesquisa em destaque."],
      about: ["06", "Formação", "Ciência da Computação na UFAM, conectada a pesquisa, ensino e extensão pelo IComp e PET Computação."],
      contact: ["07", "Contato", "Para conversas sobre engenharia de software, segurança de IA e pesquisa."],
    },
    featured: {
      kicker: "PIBITI/CNPq · Pesquisa colaborativa",
      title: "Avaliando respostas de modelos de linguagem em cibersegurança.",
      summary: "O PonderSec explora como modelos de linguagem respondem a questões de cibersegurança e como essas respostas podem ser avaliadas. Seus artefatos públicos incluem um chat oficial de cibersegurança e um protótipo colaborativo em Django para comparação multi-modelo e experimentos de LLM-as-a-judge.",
      evidence: "O portfólio diferencia a interface pública implantada, o protótipo no repositório e direções de pesquisa que ainda não constituem resultados validados.",
      official: "Visitar site oficial",
      source: "Ver código-fonte",
      caseStudy: "Ler case study técnico",
      imageAlt: "Interface oficial do chat público do PonderSec para perguntas de cibersegurança",
    },
    projects: [
      { title: "Alugaí", kicker: "Engenharia de produto · Colaborativo", summary: "Protótipo colaborativo para descoberta de imóveis para aluguel em Manaus, combinando interface em Next.js, exploração por mapa e dados demonstrativos estruturados.", technologies: ["Next.js", "TypeScript", "Leaflet", "OpenStreetMap"], href: "https://github.com/miguelmoraesx/alugai", hrefLabel: "Ver repositório" },
      { title: "PortScanner", kicker: "Android · Redes", summary: "Aplicativo Android educacional que verifica intervalos de portas TCP sem bloquear a interface, associando portas conhecidas a serviços por meio de sockets e threads em segundo plano.", technologies: ["Java", "Android", "TCP/IP", "Sockets"], href: "https://github.com/miguelmoraesx/PortScanner", hrefLabel: "Ver repositório" },
    ] satisfies Project[],
    experience: [
      { org: "iFood", role: "Engenheiro de Software · AI Security", period: "2026 — Presente", text: "Engenharia de software no time de AI Security. Os detalhes públicos permanecem intencionalmente limitados para proteger sistemas internos e atividades confidenciais." },
      { org: "SiDi", role: "Engenheiro de Software · Android System Security", period: "Anterior", text: "Engenharia de software com foco em segurança de sistemas Android." },
      { org: "UFAM · PIBITI/CNPq", role: "Pesquisador de iniciação científica", period: "Pesquisa", text: "Pesquisa aplicada à avaliação de respostas de modelos de linguagem em cibersegurança por meio do PonderSec." },
    ],
    research: {
      items: [
        { type: "Pesquisa em andamento", year: "2025 — Presente", title: "PonderSec — avaliação de LLMs em cibersegurança", meta: "UFAM · PIBITI/CNPq · Colaborativo", text: "Software e metodologia de pesquisa para gerar, comparar e avaliar respostas de modelos de linguagem no domínio da cibersegurança.", links: [["Site oficial", "https://pondersec.icomp.ufam.edu.br/"], ["Case study", "/pt/pondersec/"]] },
        { type: "Trabalho apresentado", year: "2026", title: "Do ensino médio à Computação: abordagem extensionista do PET para divulgação científica", meta: "XXXI ENAPET · UNESP, Botucatu, São Paulo · 20–22 de novembro de 2026", text: "Comunicação científica baseada em uma iniciativa de extensão do PET Computação que aproximou estudantes da rede pública dos cursos de Computação, do acesso à universidade, da pesquisa e de possibilidades profissionais. Os instrumentos da pesquisa estão disponíveis; nenhum DOI ou link de publicação formal em anais foi confirmado.", links: [["Evento", "https://eventos.reitoria.unesp.br/enapet-2026/"], ["Materiais da pesquisa", "https://github.com/miguelmoraesx/enapet"]] },
      ],
      education: {
        degree: "Bacharelado em Ciência da Computação",
        school: "Universidade Federal do Amazonas · Instituto de Computação",
        text: "Graduando desde 2024 e integrante do PET Computação, programa que articula ensino, pesquisa e extensão.",
      },
    },
    awards: [
      ["2023", "Medalha de ouro · 26ª Olimpíada Brasileira de Astronomia e Astronáutica", "Olimpíada científica escolar nacional. Miguel também foi relacionado no processo de seletivas internacionais 2023–24."],
      ["2022", "Medalha de prata · 25ª Olimpíada Brasileira de Astronomia e Astronáutica", "Premiação da Olimpíada Brasileira de Astronomia e Astronáutica (OBA)."],
    ],
    about: [
      "Estudo Ciência da Computação na Universidade Federal do Amazonas, em Manaus. Minha atuação acadêmica combina iniciação científica e atividades de ensino, pesquisa e extensão no PET Computação.",
      "Meus interesses técnicos atuais são engenharia de software, segurança de IA, cibersegurança, avaliação de modelos de linguagem e as evidências necessárias para avaliar sistemas de IA com responsabilidade.",
    ],
    contact: { heading: "Vamos conversar.", linkedinCta: "Conectar no LinkedIn", emailLabel: "E-mail", locationLabel: "Localização", location: "Manaus, Amazonas, Brasil" },
  },
} as const;

export function getContent(locale: Locale) {
  return content[locale];
}
