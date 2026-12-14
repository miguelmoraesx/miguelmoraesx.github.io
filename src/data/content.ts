export type Locale = "en" | "pt";

export type Project = {
  title: string;
  kicker: string;
  summary: string;
  details: readonly string[];
  technologies: readonly string[];
  href: string;
  hrefLabel: string;
  status?: string;
};

export type Experience = {
  org: string;
  role: string;
  period: string;
  summary: string;
  focus: readonly { title: string; text: string }[];
  technologies: readonly string[];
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
      title: "Miguel Moraes — Software Engineering, Cybersecurity & AI Security",
      description: "Software Engineer working in AI Security, with experience in Android systems security and research at the intersection of cybersecurity and language models.",
    },
    nav: [["Experience", "#experience"], ["Projects", "#projects"], ["CVEs", "#cves"], ["Research", "#research"], ["Contact", "#contact"], ["Résumé", "/resume/"]],
    languageLabel: "Português",
    languageHref: "/pt/",
    skip: "Skip to content",
    theme: { light: "Use light theme", dark: "Use dark theme" },
    menu: { open: "Open navigation", close: "Close navigation" },
    hero: {
      eyebrow: "Software engineering · AI security",
      headline: "Miguel Moraes",
      body: "At iFood, I investigate how AI agents use tools. At the Federal University of Amazonas, I study how language models answer security questions.",
      primary: "Explore my work",
      contact: "Get in touch",
    },
    sections: {
      experience: ["02", "Experience", ""],
      pondersec: ["01", "Selected work", ""],
      work: ["03", "More projects", ""],
      research: ["04", "Research & outreach", ""],
      skills: ["05", "Technical skills", ""],
      about: ["06", "Education & recognition", "Computer Science at UFAM, with teaching, research, extension, and technical training."],
      contact: ["07", "Contact", ""],
    },
    experience: [
      {
        org: "iFood",
        role: "Software Engineer · AI Security",
        period: "Oct 2026 — present",
        summary: "I build tools in Go to automate security checks and investigate how AI agents interact with software.",
        focus: [
          { title: "Agent orchestration", text: "I assess how agents use MCP servers, skills and tools." },
          { title: "Model evaluation", text: "I train language models and evaluate their behavior in security tests, including authorized penetration testing." },
        ],
        technologies: ["Go", "MCP", "LLMs"],
      },
      {
        org: "SiDi",
        role: "Software Engineer · Android System Security",
        period: "Jun — Oct 2026 · Internship",
        summary: "Software engineering and security work spanning Android layers close to the kernel and HAL through system components, frameworks, and applications. The work combined systems investigation, runtime analysis, and security-tool development.",
        focus: [
          { title: "System internals", text: "Android internals, Linux and Android kernel concepts, HAL boundaries, lower-level debugging, and analysis of system attack surfaces." },
          { title: "Dynamic & malware analysis", text: "Investigation of application and malware behavior—including droppers—using runtime analysis and dynamic instrumentation with Frida." },
          { title: "Security tooling", text: "Tooling and experiments involving eBPF with Rust, alongside Java, Kotlin, and assembly-level concepts for understanding system behavior." },
          { title: "Samsung Knox", text: "Participation in the global Samsung Knox project during Android security work." },
        ],
        technologies: ["Samsung Knox", "Android internals", "Kernel", "HAL", "Frida", "eBPF", "Rust", "Java", "Kotlin"],
      },
      {
        org: "Independent",
        role: "Freelance Software Engineer",
        period: "Jan — Mar 2025",
        summary: "I built client websites with WordPress and automated repetitive tasks with n8n. I worked directly with clients to agree on the scope and revise the software after their feedback.",
        focus: [
          { title: "Problem & scope", text: "Translated client needs into concrete requirements, priorities, and an achievable technical scope." },
          { title: "Build & delivery", text: "Implemented solutions, incorporated feedback, and remained responsible for the path from initial problem to final delivery." },
        ],
        technologies: ["Requirements", "Client communication", "Software development", "Product thinking", "Delivery"],
      },
    ] satisfies Experience[],
    featured: {
      kicker: "Ongoing research · PIBITI/CNPq · Collaborative",
      title: "Evaluating language-model answers in cybersecurity.",
      summary: "The public PonderSec chat answers cybersecurity questions. In a separate research prototype, our team explores how answers vary across models.",
      evidence: "As a PIBITI/CNPq researcher, I helped build the Django prototype and integrate language model APIs so we could compare answers to the same question.",
      official: "Official website",
      source: "Source code",
      caseStudy: "Technical case study",
      imageAlt: "PonderSec official public chat interface for cybersecurity questions",
    },
    projects: [
      {
        title: "Alugaí",
        kicker: "Product engineering · Collaborative prototype",
        summary: "How do you compare rentals across Manaus? Our collaborative prototype lets visitors explore sample listings on a map and compare locations.",
        details: ["Product-oriented interface and property data modeling", "Leaflet integration with OpenStreetMap"],
        technologies: ["Next.js", "TypeScript", "Leaflet", "OpenStreetMap"],
        href: "https://github.com/miguelmoraesx/alugai",
        hrefLabel: "View repository",
      },
      {
        title: "PortScanner",
        kicker: "Android · Networking · Security",
        summary: "An educational Android TCP scanner that moves network work off the UI thread, checks a user-defined port range concurrently, maps known ports to services, reports progress, and supports cancellation.",
        details: ["Fixed thread pool for concurrent socket connections", "Handler/Looper bridge for progress and results on the UI thread"],
        technologies: ["Java", "Android", "TCP sockets", "ExecutorService", "Handler/Looper"],
        href: "https://github.com/miguelmoraesx/PortScanner",
        hrefLabel: "View repository",
      },
    ] satisfies Project[],
    secondaryProjects: [
      {
        title: "Concurrency Control in Operating Systems",
        kicker: "Systems · Collaborative academic project",
        summary: "A C implementation of classic synchronization problems through a student-portal scenario and producer–consumer buffers, including readers–writers behavior and controlled comparisons between synchronized and unsynchronized variants.",
        details: ["Thread coordination and shared-state integrity", "Multiple buffer and portal implementations for comparison"],
        technologies: ["C", "pthreads", "Synchronization", "Readers–writers", "Producer–consumer"],
        href: "https://github.com/miguelmoraesx/SO-Controle-de-Concorrencia",
        hrefLabel: "View repository",
      },
      {
        title: "Parallel Computing Experiments",
        kicker: "Operating systems · Collaborative academic project",
        summary: "Sequential and multithreaded experiments across Java and C: vector dot products, matrix multiplication, and a controlled hash-search exercise used to examine work partitioning and parallel execution.",
        details: ["Java Thread implementations for vectors and matrices", "C and pthread variants with execution logs for comparison"],
        technologies: ["Java", "C", "pthreads", "Parallelism", "Performance experiments"],
        href: "https://github.com/miguelmoraesx/Trabalho-de-SO-part2",
        hrefLabel: "View repository",
      },
      {
        title: "Functional Farkle",
        kicker: "Algorithms · Collaborative academic project",
        summary: "A complete Farkle game engine implemented in functional style in Python and translated to Kotlin, using recursion, higher-order functions, immutable transformations, and a heuristic strategy compared with random play.",
        details: ["Recursive game and turn state without imperative loops", "Scoring tests in both language implementations"],
        technologies: ["Python", "Kotlin", "Functional programming", "Recursion", "Testing"],
        href: "https://github.com/miguelmoraesx/farkle-functional-python-kotlin",
        hrefLabel: "View repository",
      },
      {
        title: "Android Smart Notifications",
        kicker: "Android / on-device AI",
        status: "Design proposal · implementation not yet published",
        summary: "A documented proposal for grouping Android notifications and summarizing them locally with LiteRT and Gemma. The repository currently contains the architecture and intended integration points—not implementation code—so it is presented as work in progress.",
        details: ["Proposed NotificationListenerService and SystemUI integration", "Local inference intended to keep notification content on-device"],
        technologies: ["AOSP 14", "Kotlin", "LiteRT", "Gemma", "Android services"],
        href: "https://github.com/miguelmoraesx/android-smart-notifications",
        hrefLabel: "View proposal",
      },
    ] satisfies Project[],
    projectLabels: { featured: "Featured engineering work", secondary: "Additional work & experiments" },
    research: {
      items: [
        { type: "Research in progress", year: "2025 — Present", title: "PonderSec — LLM evaluation in cybersecurity", meta: "UFAM · PIBITI/CNPq · Collaborative", text: "Research software and methodology for generating, comparing, and evaluating language-model answers in cybersecurity. The repository prototype explores cross-model judging; controlled human evaluation and reproducible experiments remain research directions unless represented by a public artifact.", links: [["Official website", "https://pondersec.icomp.ufam.edu.br/"], ["Case study", "/pondersec/"]] },
        { type: "Workshop / Minicourse", year: "2026 · 2 hours", title: "Cibersegurança no Cotidiano: Boas Práticas para uma Vida Digital Mais Segura", meta: "XXXI ENAPET · Botucatu, São Paulo, Brazil", text: "Cybersecurity education and extension activity focused on digital-safety awareness and practical habits for safer use of devices, online accounts, and digital services.", links: [["Event", "https://eventos.reitoria.unesp.br/enapet-2026/"]] },
        { type: "Work presented · Extension", year: "2026", title: "Do ensino médio à Computação: abordagem extensionista do PET para divulgação científica", meta: "XXXI ENAPET · Botucatu, São Paulo, Brazil", text: "Scientific communication based on a PET Computação outreach initiative connecting public-school students with computing degrees, university access, research, and career paths. Supporting survey instruments are public; no DOI or formal proceedings link was verified.", links: [["Event", "https://eventos.reitoria.unesp.br/enapet-2026/"], ["Research materials", "https://github.com/miguelmoraesx/enapet"]] },
      ],
      education: { degree: "B.Sc. in Computer Science", school: "Federal University of Amazonas · Institute of Computing", text: "Undergraduate since 2024 and a member of PET Computação, integrating teaching, research, and extension. Participated in the global Samsung Knox project during my Android security work." },
    },
    skills: [
      { title: "AI security", description: "Security analysis for AI-enabled and agentic software.", items: ["Agentic systems", "MCP security", "LLM attack surfaces", "Secure code analysis"] },
      { title: "Systems security", description: "Investigation across Android application, framework, HAL, and lower-level boundaries.", items: ["Android internals", "Kernel concepts", "HAL", "Runtime analysis", "eBPF"] },
      { title: "Cybersecurity", description: "Offensive and defensive work grounded in controlled, authorized environments.", items: ["Pentesting", "Malware analysis", "Dynamic instrumentation", "Security research", "Frida"] },
      { title: "Engineering", description: "Building and delivering software with security integrated into the workflow.", items: ["Software engineering", "Security automation", "DevSecOps", "Rust", "Java / Kotlin", "Python / C"] },
    ],
    awards: [
      ["2023", "Gold Medal · 26th Brazilian Astronomy and Astronautics Olympiad", "National school-level science olympiad; also listed in the 2023–24 international selection process."],
      ["2022", "Silver Medal · 25th Brazilian Astronomy and Astronautics Olympiad", "Awarded by the Brazilian Astronomy and Astronautics Olympiad (OBA)."],
    ],
    about: ["I’m part of the ninth cohort of Motorola DevTitans, where I study embedded Android and how software interacts with devices.", "I also participated in the global Samsung Knox project during my Android security work."],
    contact: { heading: "Have a problem you’d like to work on together?", linkedinCta: "Connect on LinkedIn", emailLabel: "Email", locationLabel: "Based in", location: "Manaus, Amazonas, Brazil" },
  },
  pt: {
    ...shared,
    lang: "pt-BR",
    metadata: {
      title: "Miguel Moraes — Engenharia de Software, Cibersegurança e AI Security",
      description: "Engenheiro de Software com atuação em AI Security, experiência em segurança de sistemas Android e pesquisa na interseção entre cibersegurança e modelos de linguagem.",
    },
    nav: [["Experiência", "#experience"], ["Projetos", "#projects"], ["CVEs", "#cves"], ["Pesquisa", "#research"], ["Contato", "#contact"], ["Currículo", "/pt/curriculo/"]],
    languageLabel: "English",
    languageHref: "/",
    skip: "Pular para o conteúdo",
    theme: { light: "Usar tema claro", dark: "Usar tema escuro" },
    menu: { open: "Abrir navegação", close: "Fechar navegação" },
    hero: {
      eyebrow: "Engenharia de software · Segurança de IA",
      headline: "Miguel Moraes",
      body: "No iFood, investigo como agentes de IA usam ferramentas. Na Universidade Federal do Amazonas, pesquiso como modelos de linguagem respondem a perguntas de segurança.",
      primary: "Conheça meu trabalho",
      contact: "Entrar em contato",
    },
    sections: {
      experience: ["02", "Experiência", ""],
      pondersec: ["01", "Trabalho selecionado", ""],
      work: ["03", "Outros projetos", ""],
      research: ["04", "Pesquisa e extensão", ""],
      skills: ["05", "Competências técnicas", ""],
      about: ["06", "Formação e reconhecimento", "Ciência da Computação na UFAM, conectada a ensino, pesquisa, extensão e formação técnica."],
      contact: ["07", "Contato", ""],
    },
    experience: [
      {
        org: "iFood",
        role: "Engenheiro de Software · AI Security",
        period: "Out. 2026 — atual",
        summary: "Desenvolvo ferramentas em Go para automatizar verificações de segurança e investigo como agentes de IA interagem com outros sistemas.",
        focus: [
          { title: "Orquestração de agentes", text: "Avalio como agentes usam servidores MCP, skills e ferramentas." },
          { title: "Avaliação de modelos", text: "Treino modelos de linguagem e avalio seu comportamento em testes de segurança, incluindo pentests autorizados." },
        ],
        technologies: ["Go", "MCP", "LLMs"],
      },
      {
        org: "SiDi",
        role: "Engenheiro de Software · Android System Security",
        period: "Jun. — out. 2026 · Estágio",
        summary: "Engenharia de software e segurança atravessando camadas do Android próximas ao Kernel e à HAL até componentes de sistema, framework e aplicações. A atuação combinou investigação de sistemas, análise em runtime e desenvolvimento de ferramentas de segurança.",
        focus: [
          { title: "System Internals", text: "Android internals, conceitos de Linux e Android Kernel, limites da HAL, debugging de baixo nível e análise de superfícies de ataque do sistema." },
          { title: "Dynamic & Malware Analysis", text: "Investigação do comportamento de aplicações e malware — incluindo droppers — por análise em runtime e instrumentação dinâmica com Frida." },
          { title: "Security Tooling", text: "Ferramentas e experimentos envolvendo eBPF com Rust, além de Java, Kotlin e conceitos de Assembly para compreender o comportamento do sistema." },
          { title: "Samsung Knox", text: "Participação no projeto global Samsung Knox durante a atuação em segurança Android." },
        ],
        technologies: ["Samsung Knox", "Android internals", "Kernel", "HAL", "Frida", "eBPF", "Rust", "Java", "Kotlin"],
      },
      {
        org: "Independente",
        role: "Engenheiro de Software Freelancer",
        period: "Jan — Mar 2025",
        summary: "Desenvolvi sites em WordPress e automatizei tarefas repetitivas com n8n. Conversei diretamente com os clientes para definir o escopo e ajustar as entregas a partir do feedback.",
        focus: [
          { title: "Problema & escopo", text: "Transformação de necessidades de clientes em requisitos concretos, prioridades e um escopo técnico viável." },
          { title: "Desenvolvimento & entrega", text: "Implementação das soluções, incorporação de feedback e responsabilidade pelo caminho entre o problema inicial e a entrega final." },
        ],
        technologies: ["Requisitos", "Comunicação com clientes", "Desenvolvimento de software", "Visão de produto", "Entrega"],
      },
    ] satisfies Experience[],
    featured: {
      kicker: "Pesquisa em andamento · PIBITI/CNPq · Colaborativo",
      title: "Avaliação de respostas de modelos de linguagem em cibersegurança.",
      summary: "O chat público do PonderSec responde a perguntas de cibersegurança. Em um protótipo de pesquisa separado, nossa equipe investiga como as respostas variam entre modelos.",
      evidence: "Como pesquisador PIBITI/CNPq, participei do desenvolvimento do protótipo em Django e da integração com APIs de modelos para comparar respostas à mesma pergunta.",
      official: "Site oficial",
      source: "Código-fonte",
      caseStudy: "Case study técnico",
      imageAlt: "Interface oficial do chat público do PonderSec para perguntas de cibersegurança",
    },
    projects: [
      {
        title: "Alugaí",
        kicker: "Engenharia de produto · Protótipo colaborativo",
        summary: "Como comparar imóveis para alugar em diferentes regiões de Manaus? Neste protótipo colaborativo, quem procura um imóvel pode explorar anúncios de demonstração no mapa e comparar localizações.",
        details: ["Interface orientada a produto e modelagem de imóveis", "Integração do Leaflet com OpenStreetMap"],
        technologies: ["Next.js", "TypeScript", "Leaflet", "OpenStreetMap"],
        href: "https://github.com/miguelmoraesx/alugai",
        hrefLabel: "Ver repositório",
      },
      {
        title: "PortScanner",
        kicker: "Android · Redes · Segurança",
        summary: "Scanner TCP educacional para Android que retira operações de rede da UI thread, verifica intervalos de portas concorrentemente, associa portas conhecidas a serviços, informa progresso e permite cancelamento.",
        details: ["Pool fixo de threads para conexões via socket", "Ponte com Handler/Looper para progresso e resultados na UI thread"],
        technologies: ["Java", "Android", "TCP sockets", "ExecutorService", "Handler/Looper"],
        href: "https://github.com/miguelmoraesx/PortScanner",
        hrefLabel: "Ver repositório",
      },
    ] satisfies Project[],
    secondaryProjects: [
      {
        title: "Controle de Concorrência em Sistemas Operacionais",
        kicker: "Sistemas · Projeto acadêmico colaborativo",
        summary: "Implementação em C de problemas clássicos de sincronização em um cenário de portal acadêmico e buffers produtor–consumidor, incluindo leitores/escritores e comparações controladas entre versões sincronizadas e sem controle.",
        details: ["Coordenação de threads e integridade de estado compartilhado", "Múltiplas implementações de buffers e portal para comparação"],
        technologies: ["C", "pthreads", "Sincronização", "Leitores–escritores", "Produtor–consumidor"],
        href: "https://github.com/miguelmoraesx/SO-Controle-de-Concorrencia",
        hrefLabel: "Ver repositório",
      },
      {
        title: "Experimentos de Computação Paralela",
        kicker: "Sistemas operacionais · Projeto acadêmico colaborativo",
        summary: "Experimentos sequenciais e multithread em Java e C: produto escalar de vetores, multiplicação de matrizes e um exercício controlado de busca de hash para estudar particionamento de trabalho e execução paralela.",
        details: ["Implementações com Java Thread para vetores e matrizes", "Versões em C com pthread e logs de execução para comparação"],
        technologies: ["Java", "C", "pthreads", "Paralelismo", "Experimentos de desempenho"],
        href: "https://github.com/miguelmoraesx/Trabalho-de-SO-part2",
        hrefLabel: "Ver repositório",
      },
      {
        title: "Farkle Funcional",
        kicker: "Algoritmos · Projeto acadêmico colaborativo",
        summary: "Motor completo do jogo Farkle implementado em estilo funcional em Python e traduzido para Kotlin, usando recursão, funções de alta ordem, transformações imutáveis e uma estratégia heurística comparada a jogadas aleatórias.",
        details: ["Estado de turnos e partidas por recursão, sem loops imperativos", "Testes de pontuação nas duas implementações"],
        technologies: ["Python", "Kotlin", "Programação funcional", "Recursão", "Testes"],
        href: "https://github.com/miguelmoraesx/farkle-functional-python-kotlin",
        hrefLabel: "Ver repositório",
      },
      {
        title: "Android Smart Notifications",
        kicker: "Android / IA on-device",
        status: "Proposta de arquitetura · implementação ainda não publicada",
        summary: "Proposta documentada para agrupar notificações Android e resumi-las localmente com LiteRT e Gemma. O repositório contém atualmente a arquitetura e os pontos de integração pretendidos — não código de implementação — e por isso aparece como trabalho em andamento.",
        details: ["Integração proposta com NotificationListenerService e SystemUI", "Inferência local planejada para manter notificações no dispositivo"],
        technologies: ["AOSP 14", "Kotlin", "LiteRT", "Gemma", "Android services"],
        href: "https://github.com/miguelmoraesx/android-smart-notifications",
        hrefLabel: "Ver proposta",
      },
    ] satisfies Project[],
    projectLabels: { featured: "Trabalhos de maior profundidade técnica", secondary: "Outros trabalhos e experimentos" },
    research: {
      items: [
        { type: "Pesquisa em andamento", year: "2025 — Presente", title: "PonderSec — avaliação de LLMs em cibersegurança", meta: "UFAM · PIBITI/CNPq · Colaborativo", text: "Software e metodologia de pesquisa para gerar, comparar e avaliar respostas de modelos de linguagem em cibersegurança. O protótipo explora avaliação cruzada entre modelos; avaliação humana controlada e experimentos reproduzíveis permanecem direções de pesquisa quando não representados por artefato público.", links: [["Site oficial", "https://pondersec.icomp.ufam.edu.br/"], ["Case study", "/pt/pondersec/"]] },
        { type: "Workshop / Minicurso", year: "2026 · 2 horas", title: "Cibersegurança no Cotidiano: Boas Práticas para uma Vida Digital Mais Segura", meta: "XXXI ENAPET · Botucatu, São Paulo, Brasil", text: "Atividade de educação e extensão em cibersegurança voltada à conscientização em segurança digital e a práticas para o uso mais seguro de dispositivos, contas e serviços digitais.", links: [["Evento", "https://eventos.reitoria.unesp.br/enapet-2026/"]] },
        { type: "Trabalho apresentado · Extensão", year: "2026", title: "Do ensino médio à Computação: abordagem extensionista do PET para divulgação científica", meta: "XXXI ENAPET · Botucatu, São Paulo, Brasil", text: "Comunicação científica baseada em uma iniciativa do PET Computação que aproximou estudantes da rede pública dos cursos de Computação, acesso à universidade, pesquisa e possibilidades profissionais. Os instrumentos estão públicos; nenhum DOI ou link formal em anais foi confirmado.", links: [["Evento", "https://eventos.reitoria.unesp.br/enapet-2026/"], ["Materiais da pesquisa", "https://github.com/miguelmoraesx/enapet"]] },
      ],
      education: { degree: "Bacharelado em Ciência da Computação", school: "Universidade Federal do Amazonas · Instituto de Computação", text: "Graduando desde 2024 e integrante do PET Computação, articulando ensino, pesquisa e extensão. Participei do projeto global Samsung Knox durante minha atuação em segurança Android." },
    },
    skills: [
      { title: "AI Security", description: "Análise de segurança para software baseado em IA e sistemas agentic.", items: ["Sistemas agentic", "MCP Security", "Superfícies de LLMs", "Secure code analysis"] },
      { title: "Systems Security", description: "Investigação entre aplicações Android, framework, HAL e limites de baixo nível.", items: ["Android internals", "Conceitos de Kernel", "HAL", "Análise em runtime", "eBPF"] },
      { title: "Cibersegurança", description: "Atuação ofensiva e defensiva em ambientes controlados e autorizados.", items: ["Pentest", "Malware analysis", "Instrumentação dinâmica", "Security research", "Frida"] },
      { title: "Engenharia", description: "Construção e entrega de software com segurança integrada ao fluxo.", items: ["Engenharia de software", "Security automation", "DevSecOps", "Rust", "Java / Kotlin", "Python / C"] },
    ],
    awards: [
      ["2023", "Medalha de ouro · 26ª Olimpíada Brasileira de Astronomia e Astronáutica", "Olimpíada científica nacional; também relacionado no processo de seletivas internacionais 2023–24."],
      ["2022", "Medalha de prata · 25ª Olimpíada Brasileira de Astronomia e Astronáutica", "Premiação da Olimpíada Brasileira de Astronomia e Astronáutica (OBA)."],
    ],
    about: ["Faço parte da nona turma do Motorola DevTitans, onde estudo Android embarcado e a integração entre software e dispositivos.", "Também participei do projeto global Samsung Knox durante minha atuação em segurança Android."],
    contact: { heading: "Tem um problema que podemos resolver juntos?", linkedinCta: "Conectar no LinkedIn", emailLabel: "E-mail", locationLabel: "Localização", location: "Manaus, Amazonas, Brasil" },
  },
} as const;

export function getContent(locale: Locale) {
  return content[locale];
}
