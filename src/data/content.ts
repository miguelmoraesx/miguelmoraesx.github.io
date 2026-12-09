export type Locale = "en" | "pt";

export type Project = {
  title: string;
  kicker: string;
  summary: string;
  technologies: string[];
  href: string;
  hrefLabel: string;
  featured?: boolean;
};

const shared = {
  name: "Miguel Oliveira Moraes de Souza",
  shortName: "Miguel Moraes",
  github: "https://github.com/miguelmoraesx",
  linkedin: "https://www.linkedin.com/in/miguel-moraes-7a2535309/",
  lattes: "https://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K1591338H9",
  email: "miguelmoraess1212@gmail.com",
  pondersecRepo: "https://github.com/miguelmoraesx/Pondersec-judgeAI",
};

export const content = {
  en: {
    ...shared,
    lang: "en",
    metadata: {
      title: "Miguel Moraes — Software Engineer & AI Security Researcher",
      description: "Software engineer working in AI security and applied research on evaluating language models for cybersecurity.",
    },
    nav: [
      ["Work", "#work"], ["Experience", "#experience"], ["Research", "#research"], ["About", "#about"], ["Contact", "#contact"],
    ],
    languageLabel: "Português",
    languageHref: "/pt/",
    skip: "Skip to content",
    theme: { light: "Use light theme", dark: "Use dark theme" },
    menu: { open: "Open navigation", close: "Close navigation" },
    hero: {
      eyebrow: "Software engineer · AI security · Manaus, Brazil",
      headline: "I build and evaluate systems where AI meets security.",
      body: "Software Engineer at iFood working in AI Security, and a Computer Science undergraduate at UFAM. My work spans secure AI agents, software engineering, and applied research on evaluating LLM responses in cybersecurity.",
      primary: "Explore PonderSec",
      secondary: "View GitHub",
      signal: "Current focus",
      focus: ["AI security", "LLM evaluation", "Agent security", "Go & Python"],
    },
    sections: {
      work: ["01", "Selected work", "A small set of projects that show research thinking, systems work, and practical engineering."],
      experience: ["02", "Experience", "Work across AI security, Android systems, quality engineering, and academic research."],
      research: ["03", "Research & education", "Applied research grounded in reproducible questions, explicit limitations, and working software."],
      awards: ["04", "Awards & activities", "Technical and academic milestones, presented with their original context."],
      about: ["05", "About", "A trajectory shaped in the Amazon and connected to ambitious engineering problems."],
      contact: ["06", "Contact", "Open to conversations about AI security, research, and building technically ambitious products."],
    },
    projects: [
      {
        title: "PonderSec",
        kicker: "Featured · AI security research",
        summary: "A collaborative research prototype exploring how language models can answer and cross-evaluate cybersecurity questions. The implemented system coordinates four provider integrations and a directed LLM-as-a-judge matrix; the case study separates working software from the research still ahead.",
        technologies: ["Python", "Django", "LLM APIs", "PostgreSQL", "Docker"],
        href: "/pondersec/",
        hrefLabel: "Read the case study",
        featured: true,
      },
      {
        title: "PortScanner",
        kicker: "Android · Networking",
        summary: "An educational Android application that scans TCP port ranges without blocking the UI, mapping known ports to services while exercising sockets, background threads, and Android UI coordination.",
        technologies: ["Java", "Android", "TCP/IP", "Sockets"],
        href: "https://github.com/miguelmoraesx/PortScanner",
        hrefLabel: "View repository",
      },
      {
        title: "Farkle, functionally",
        kicker: "Programming languages · Collaborative",
        summary: "A full game implementation built around recursion, pure functions, and higher-order operations, translated from Python to Kotlin to compare functional techniques across both ecosystems.",
        technologies: ["Python", "Kotlin", "Functional programming", "Testing"],
        href: "https://github.com/miguelmoraesx/farkle-functional-python-kotlin",
        hrefLabel: "View repository",
      },
      {
        title: "Concurrency experiments",
        kicker: "Operating systems · Collaborative",
        summary: "Threaded Java and C exercises that make synchronization and parallel execution observable through vector, matrix, readers–writers, and pthread-based workloads.",
        technologies: ["C", "Java", "pthreads", "Concurrency"],
        href: "https://github.com/miguelmoraesx/Trabalho-de-SO-part2",
        hrefLabel: "View repository",
      },
    ] satisfies Project[],
    experience: [
      { org: "iFood", role: "Software Engineer · AI Security", period: "Current", text: "Engineering and security work around AI systems, including agent evaluation, red teaming, automation, LLMs, and Model Context Protocol. Public descriptions stay intentionally high-level to protect internal systems." },
      { org: "SiDi", role: "Software Engineer · Android System Security", period: "Previous", text: "Work at the boundary of Android, Linux, system security, application monitoring, and mechanisms including eBPF." },
      { org: "INDT", role: "Quality engineering foundations", period: "Previous", text: "Experience with quality assurance, test automation, Python, Linux, networking, and system validation." },
      { org: "UFAM · PIBITI/CNPq", role: "Undergraduate researcher", period: "Research", text: "Applied research on evaluating language-model responses to cybersecurity questions through PonderSec." },
    ],
    research: {
      degree: "B.Sc. in Computer Science",
      school: "Federal University of Amazonas · Institute of Computing",
      degreeText: "Undergraduate since 2024. Member of PET Computação, a program integrating teaching, research, and extension.",
      items: [
        ["PonderSec", "Research software for multi-model response generation and LLM-as-a-judge exploration in cybersecurity."],
        ["DevTITANS", "Selected in the 2026 IComp/UFAM process with a technical assessment score of 100; training spans Android, Linux, embedded systems, and C/C++."],
        ["Research direction", "Secure AI agents, trustworthy evaluation, human–model assessment, and the engineering required to turn experiments into reproducible evidence."],
      ],
    },
    awards: [
      ["2024", "Champion, IComp Freshman Programming Marathon", "Won as a three-person team in the Computer Science freshman competition at UFAM."],
      ["2023", "Gold Medal, Brazilian Astronomy and Astronautics Olympiad", "National school-level science olympiad; selected for the 2023–24 international selection process."],
      ["2022", "Silver Medal, Brazilian Astronomy and Astronautics Olympiad", "Recognition in the 25th edition of OBA."],
      ["2026", "PET Computação & DevTITANS", "Academic programs connecting extension, technical training, research, and community work at UFAM."],
    ],
    about: [
      "I am from Manaus, in the Brazilian Amazon, and study Computer Science at the Federal University of Amazonas. That context puts ambitious technology, research, and regional impact in the same frame.",
      "I am most interested in systems that must earn trust: AI agents, evaluation pipelines, security tooling, and software that turns a difficult question into something testable. Alongside research, I care about product thinking and the discipline required to move from an idea to a working artifact.",
    ],
    contact: { heading: "Let’s compare notes.", emailLabel: "Email", locationLabel: "Based in", location: "Manaus, Amazonas, Brazil" },
  },
  pt: {
    ...shared,
    lang: "pt-BR",
    metadata: {
      title: "Miguel Moraes — Engenharia de Software e Segurança de IA",
      description: "Engenheiro de software com atuação em segurança de IA e pesquisa aplicada à avaliação de modelos de linguagem em cibersegurança.",
    },
    nav: [["Projetos", "#work"], ["Experiência", "#experience"], ["Pesquisa", "#research"], ["Sobre", "#about"], ["Contato", "#contact"]],
    languageLabel: "English",
    languageHref: "/",
    skip: "Pular para o conteúdo",
    theme: { light: "Usar tema claro", dark: "Usar tema escuro" },
    menu: { open: "Abrir navegação", close: "Fechar navegação" },
    hero: {
      eyebrow: "Engenharia de software · Segurança de IA · Manaus, Brasil",
      headline: "Construo e avalio sistemas no encontro entre IA e segurança.",
      body: "Engenheiro de Software no iFood, com atuação em AI Security, e estudante de Ciência da Computação na UFAM. Meu trabalho envolve agentes seguros, engenharia de software e pesquisa aplicada à avaliação de respostas de LLMs em cibersegurança.",
      primary: "Explorar o PonderSec",
      secondary: "Ver GitHub",
      signal: "Foco atual",
      focus: ["Segurança de IA", "Avaliação de LLMs", "Segurança de agentes", "Go e Python"],
    },
    sections: {
      work: ["01", "Projetos selecionados", "Uma seleção enxuta de projetos que demonstram pesquisa, sistemas e engenharia aplicada."],
      experience: ["02", "Experiência", "Atuação em segurança de IA, sistemas Android, qualidade de software e pesquisa acadêmica."],
      research: ["03", "Pesquisa e formação", "Pesquisa aplicada com perguntas explícitas, limitações transparentes e software funcional."],
      awards: ["04", "Conquistas e atividades", "Marcos técnicos e acadêmicos apresentados em seu contexto original."],
      about: ["05", "Sobre", "Uma trajetória construída na Amazônia e conectada a problemas ambiciosos de engenharia."],
      contact: ["06", "Contato", "Aberto a conversas sobre segurança de IA, pesquisa e construção de produtos tecnicamente ambiciosos."],
    },
    projects: [
      { title: "PonderSec", kicker: "Destaque · Pesquisa em segurança de IA", summary: "Protótipo colaborativo de pesquisa que explora como modelos de linguagem podem responder e avaliar, de forma cruzada, questões de cibersegurança. A implementação coordena quatro integrações e uma matriz direcionada de LLM-as-a-judge; o case separa o software existente da pesquisa ainda planejada.", technologies: ["Python", "Django", "APIs de LLM", "PostgreSQL", "Docker"], href: "/pt/pondersec/", hrefLabel: "Ler o case study", featured: true },
      { title: "PortScanner", kicker: "Android · Redes", summary: "Aplicativo Android educacional que verifica intervalos de portas TCP sem bloquear a interface, associando portas conhecidas a serviços e exercitando sockets, threads e coordenação de UI.", technologies: ["Java", "Android", "TCP/IP", "Sockets"], href: "https://github.com/miguelmoraesx/PortScanner", hrefLabel: "Ver repositório" },
      { title: "Farkle funcional", kicker: "Linguagens · Colaborativo", summary: "Implementação completa do jogo com recursão, funções puras e operações de alta ordem, traduzida de Python para Kotlin para comparar técnicas funcionais nos dois ecossistemas.", technologies: ["Python", "Kotlin", "Programação funcional", "Testes"], href: "https://github.com/miguelmoraesx/farkle-functional-python-kotlin", hrefLabel: "Ver repositório" },
      { title: "Experimentos de concorrência", kicker: "Sistemas operacionais · Colaborativo", summary: "Exercícios em Java e C que tornam sincronização e paralelismo observáveis em vetores, matrizes, leitores–escritores e cargas com pthreads.", technologies: ["C", "Java", "pthreads", "Concorrência"], href: "https://github.com/miguelmoraesx/Trabalho-de-SO-part2", hrefLabel: "Ver repositório" },
    ] satisfies Project[],
    experience: [
      { org: "iFood", role: "Engenheiro de Software · AI Security", period: "Atual", text: "Engenharia e segurança de sistemas de IA, incluindo avaliação de agentes, red teaming, automação, LLMs e Model Context Protocol. A descrição pública permanece intencionalmente geral para proteger sistemas internos." },
      { org: "SiDi", role: "Engenheiro de Software · Android System Security", period: "Anterior", text: "Atuação na fronteira entre Android, Linux, segurança de sistemas, monitoramento de aplicações e mecanismos como eBPF." },
      { org: "INDT", role: "Fundamentos em qualidade de software", period: "Anterior", text: "Experiência com garantia de qualidade, automação de testes, Python, Linux, redes e validação de sistemas." },
      { org: "UFAM · PIBITI/CNPq", role: "Pesquisador de iniciação científica", period: "Pesquisa", text: "Pesquisa aplicada à avaliação de respostas de modelos de linguagem em cibersegurança por meio do PonderSec." },
    ],
    research: {
      degree: "Bacharelado em Ciência da Computação",
      school: "Universidade Federal do Amazonas · Instituto de Computação",
      degreeText: "Graduando desde 2024. Integrante do PET Computação, programa que articula ensino, pesquisa e extensão.",
      items: [
        ["PonderSec", "Software de pesquisa para geração multi-modelo e exploração de LLM-as-a-judge em cibersegurança."],
        ["DevTITANS", "Classificado no processo de 2026 do IComp/UFAM com nota 100 na avaliação técnica; formação em Android, Linux, sistemas embarcados e C/C++."],
        ["Direção de pesquisa", "Agentes de IA seguros, avaliação confiável, interação entre avaliação humana e automática e engenharia para transformar experimentos em evidência reproduzível."],
      ],
    },
    awards: [
      ["2024", "Campeão da Maratona de Programação dos Calouros do IComp", "Conquista em trio na competição para calouros de Ciência da Computação da UFAM."],
      ["2023", "Medalha de ouro na Olimpíada Brasileira de Astronomia e Astronáutica", "Olimpíada científica escolar nacional; selecionado para o processo internacional 2023–24."],
      ["2022", "Medalha de prata na Olimpíada Brasileira de Astronomia e Astronáutica", "Reconhecimento na 25ª edição da OBA."],
      ["2026", "PET Computação e DevTITANS", "Programas acadêmicos que conectam extensão, formação técnica, pesquisa e comunidade na UFAM."],
    ],
    about: [
      "Sou de Manaus, na Amazônia brasileira, e estudo Ciência da Computação na Universidade Federal do Amazonas. Esse contexto aproxima tecnologia ambiciosa, pesquisa e impacto regional.",
      "Interesso-me sobretudo por sistemas que precisam conquistar confiança: agentes de IA, pipelines de avaliação, ferramentas de segurança e software capaz de transformar uma pergunta difícil em algo testável. Também valorizo pensamento de produto e a disciplina de levar uma ideia até um artefato funcional.",
    ],
    contact: { heading: "Vamos trocar ideias.", emailLabel: "E-mail", locationLabel: "Localização", location: "Manaus, Amazonas, Brasil" },
  },
} as const;

export function getContent(locale: Locale) {
  return content[locale];
}
