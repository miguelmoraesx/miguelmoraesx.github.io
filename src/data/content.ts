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
    nav: [["Experience", "#experience"], ["Projects", "#projects"], ["CVEs", "#cves"], ["Research", "#research"], ["Contact", "#contact"]],
    languageLabel: "Português",
    languageHref: "/pt/",
    skip: "Skip to content",
    theme: { light: "Use light theme", dark: "Use dark theme" },
    menu: { open: "Open navigation", close: "Close navigation" },
    hero: {
      eyebrow: "Software Engineer · AI Security",
      headline: "Engineering secure systems across AI, Android, and research.",
      body: "Computer Science undergraduate at the Federal University of Amazonas with practical experience in software engineering, AI security, Android systems security, security automation, and cybersecurity research.",
      primary: "View experience",
      projects: "Selected projects",
      research: "Research & academic work",
      profileLinks: "Professional profiles",
      domains: ["AI Security", "Systems Security", "Cybersecurity", "Research"],
    },
    sections: {
      experience: ["01", "Experience", "A progression from client-facing software delivery to systems security, AI security, and research."],
      pondersec: ["02", "PonderSec", "Ongoing research and software for evaluating language-model answers in cybersecurity."],
      work: ["03", "Selected projects", "Projects selected for engineering depth, systems work, concurrency, Android, and security—not visual polish alone."],
      research: ["04", "Research & scientific communication", "Research, presentations, workshops, and extension activities are classified by their actual format."],
      skills: ["05", "Technical domains", "Capabilities organized by context rather than a wall of disconnected technologies."],
      about: ["06", "Education & recognition", "Computer Science at UFAM, with teaching, research, extension, and technical training."],
      contact: ["07", "Contact", "For conversations about software engineering, AI security, systems security, and research."],
    },
    experience: [
      {
        org: "iFood",
        role: "Software Engineer · AI Security",
        period: "2026 — Present",
        summary: "Software engineering in an AI Security context, working on the security of AI-enabled and agentic systems. The public scope is intentionally limited: no clients, internal architecture, vulnerabilities, tools, endpoints, or proprietary methods are disclosed.",
        focus: [
          { title: "AI & agentic security", text: "Assessment of attack surfaces around LLM-based systems, agent runtimes, MCP servers, skills, harnesses, and the tools agents can invoke." },
          { title: "Security engineering", text: "Secure code analysis, authorized pentesting and its automation, with offensive and defensive perspectives applied to software." },
          { title: "Automation & DevSecOps", text: "Development of security tooling and repeatable automation integrated into engineering and delivery workflows." },
        ],
        technologies: ["MCP", "Agentic systems", "Secure code analysis", "Pentesting", "Security automation", "DevSecOps"],
      },
      {
        org: "SiDi",
        role: "Software Engineer · Android System Security",
        period: "2026",
        summary: "Software engineering and security work spanning Android layers close to the kernel and HAL through system components, frameworks, and applications. The work combined systems investigation, runtime analysis, and security-tool development.",
        focus: [
          { title: "System internals", text: "Android internals, Linux and Android kernel concepts, HAL boundaries, lower-level debugging, and analysis of system attack surfaces." },
          { title: "Dynamic & malware analysis", text: "Investigation of application and malware behavior—including droppers—using runtime analysis and dynamic instrumentation with Frida." },
          { title: "Security tooling", text: "Tooling and experiments involving eBPF with Rust, alongside Java, Kotlin, and assembly-level concepts for understanding system behavior." },
        ],
        technologies: ["Android internals", "Kernel", "HAL", "Frida", "eBPF", "Rust", "Java", "Kotlin"],
      },
      {
        org: "Independent",
        role: "Freelance Software Engineer",
        period: "Jan — Mar 2025",
        summary: "End-to-end delivery of small software solutions, from conversations with clients and requirements analysis to scope, implementation, iteration, feedback, and handoff. This work developed a practical understanding of product decisions and responsibility for the complete delivery cycle.",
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
      summary: "PonderSec investigates how different language models answer cybersecurity questions and how those answers can be compared and assessed. Public artifacts include an official cybersecurity chat and a collaborative Django prototype for multi-model comparison and exploratory LLM-as-a-judge workflows.",
      evidence: "The deployed public interface, the repository prototype, and future research directions are separate artifacts. No unversioned result is presented as a validated scientific finding.",
      official: "Official website",
      source: "Source code",
      caseStudy: "Technical case study",
      imageAlt: "PonderSec official public chat interface for cybersecurity questions",
    },
    projects: [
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
        title: "Android Smart Notifications",
        kicker: "Android / on-device AI",
        status: "Design proposal · implementation not yet published",
        summary: "A documented proposal for grouping Android notifications and summarizing them locally with LiteRT and Gemma. The repository currently contains the architecture and intended integration points—not implementation code—so it is presented as work in progress.",
        details: ["Proposed NotificationListenerService and SystemUI integration", "Local inference intended to keep notification content on-device"],
        technologies: ["AOSP 14", "Kotlin", "LiteRT", "Gemma", "Android services"],
        href: "https://github.com/miguelmoraesx/android-smart-notifications",
        hrefLabel: "View proposal",
      },
      {
        title: "Alugaí",
        kicker: "Product engineering · Collaborative prototype",
        summary: "A rental-discovery prototype for Manaus with a Next.js interface, structured demonstration data, and map-based property exploration.",
        details: ["Product-oriented interface and property data modeling", "Leaflet integration with OpenStreetMap"],
        technologies: ["Next.js", "TypeScript", "Leaflet", "OpenStreetMap"],
        href: "https://github.com/miguelmoraesx/alugai",
        hrefLabel: "View repository",
      },
    ] satisfies Project[],
    projectLabels: { featured: "Featured engineering work", secondary: "Additional work & experiments" },
    research: {
      items: [
        { type: "Research in progress", year: "2025 — Present", title: "PonderSec — LLM evaluation in cybersecurity", meta: "UFAM · PIBITI/CNPq · Collaborative", text: "Research software and methodology for generating, comparing, and evaluating language-model answers in cybersecurity. The repository prototype explores cross-model judging; controlled human evaluation and reproducible experiments remain research directions unless represented by a public artifact.", links: [["Official website", "https://pondersec.icomp.ufam.edu.br/"], ["Case study", "/pondersec/"]] },
        { type: "Workshop / Minicourse", year: "2026 · 2 hours", title: "Cibersegurança no Cotidiano: Boas Práticas para uma Vida Digital Mais Segura", meta: "XXXI ENAPET · Botucatu, São Paulo, Brazil", text: "Cybersecurity education and extension activity focused on digital-safety awareness and practical habits for safer use of devices, online accounts, and digital services.", links: [["Event", "https://eventos.reitoria.unesp.br/enapet-2026/"]] },
        { type: "Work presented · Extension", year: "2026", title: "Do ensino médio à Computação: abordagem extensionista do PET para divulgação científica", meta: "XXXI ENAPET · Botucatu, São Paulo, Brazil", text: "Scientific communication based on a PET Computação outreach initiative connecting public-school students with computing degrees, university access, research, and career paths. Supporting survey instruments are public; no DOI or formal proceedings link was verified.", links: [["Event", "https://eventos.reitoria.unesp.br/enapet-2026/"], ["Research materials", "https://github.com/miguelmoraesx/enapet"]] },
      ],
      education: { degree: "B.Sc. in Computer Science", school: "Federal University of Amazonas · Institute of Computing", text: "Undergraduate since 2024 and a member of PET Computação, integrating teaching, research, and extension." },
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
    about: ["My trajectory connects product delivery, systems engineering, cybersecurity, and applied research. Each stage added a different layer: understanding real requirements, investigating Android internals, engineering AI-security workflows, and building research prototypes.", "Current interests include secure agentic systems, Android and Linux security, dynamic analysis, security automation, concurrent systems, and evidence-based evaluation of language models."],
    contact: { heading: "Let’s talk engineering and security.", linkedinCta: "Connect on LinkedIn", emailLabel: "Email", locationLabel: "Based in", location: "Manaus, Amazonas, Brazil" },
  },
  pt: {
    ...shared,
    lang: "pt-BR",
    metadata: {
      title: "Miguel Moraes — Engenharia de Software, Cibersegurança e AI Security",
      description: "Engenheiro de Software com atuação em AI Security, experiência em segurança de sistemas Android e pesquisa na interseção entre cibersegurança e modelos de linguagem.",
    },
    nav: [["Experiência", "#experience"], ["Projetos", "#projects"], ["CVEs", "#cves"], ["Pesquisa", "#research"], ["Contato", "#contact"]],
    languageLabel: "English",
    languageHref: "/",
    skip: "Pular para o conteúdo",
    theme: { light: "Usar tema claro", dark: "Usar tema escuro" },
    menu: { open: "Abrir navegação", close: "Fechar navegação" },
    hero: {
      eyebrow: "Engenheiro de Software · AI Security",
      headline: "Engenharia de sistemas seguros entre IA, Android e pesquisa.",
      body: "Graduando em Ciência da Computação na Universidade Federal do Amazonas, com experiência prática em engenharia de software, AI Security, segurança de sistemas Android, automação de segurança e pesquisa em cibersegurança.",
      primary: "Ver experiência",
      projects: "Projetos selecionados",
      research: "Pesquisa e atuação acadêmica",
      profileLinks: "Perfis profissionais",
      domains: ["AI Security", "Systems Security", "Cibersegurança", "Pesquisa"],
    },
    sections: {
      experience: ["01", "Experiência", "Uma progressão entre entrega de software para clientes, segurança de sistemas, AI Security e pesquisa."],
      pondersec: ["02", "PonderSec", "Pesquisa em andamento e software para avaliação de respostas de modelos de linguagem em cibersegurança."],
      work: ["03", "Projetos selecionados", "Projetos escolhidos por profundidade de engenharia, sistemas, concorrência, Android e segurança — não apenas pelo acabamento visual."],
      research: ["04", "Pesquisa e comunicação científica", "Pesquisa, apresentações, minicursos e extensão são classificados pelo formato real de cada atividade."],
      skills: ["05", "Domínios técnicos", "Competências organizadas pelo contexto de aplicação, sem uma lista desconectada de tecnologias."],
      about: ["06", "Formação e reconhecimento", "Ciência da Computação na UFAM, conectada a ensino, pesquisa, extensão e formação técnica."],
      contact: ["07", "Contato", "Para conversas sobre engenharia de software, AI Security, segurança de sistemas e pesquisa."],
    },
    experience: [
      {
        org: "iFood",
        role: "Engenheiro de Software · AI Security",
        period: "2026 — Presente",
        summary: "Engenharia de software em um contexto de AI Security, atuando na segurança de sistemas baseados em IA e sistemas agentic. O escopo público é intencionalmente limitado: clientes, arquitetura interna, vulnerabilidades, ferramentas, endpoints e métodos proprietários não são expostos.",
        focus: [
          { title: "AI & Agentic Security", text: "Avaliação de superfícies de ataque envolvendo sistemas com LLMs, runtimes de agentes, MCP Servers, skills, harnesses e ferramentas acionadas por agentes." },
          { title: "Security Engineering", text: "Análise segura de código, pentest autorizado e sua automação, com perspectivas ofensivas e defensivas aplicadas ao software." },
          { title: "Automação & DevSecOps", text: "Desenvolvimento de ferramentas de segurança e automações repetíveis integradas aos fluxos de engenharia e entrega." },
        ],
        technologies: ["MCP", "Sistemas agentic", "Secure code analysis", "Pentest", "Security automation", "DevSecOps"],
      },
      {
        org: "SiDi",
        role: "Engenheiro de Software · Android System Security",
        period: "2026",
        summary: "Engenharia de software e segurança atravessando camadas do Android próximas ao Kernel e à HAL até componentes de sistema, framework e aplicações. A atuação combinou investigação de sistemas, análise em runtime e desenvolvimento de ferramentas de segurança.",
        focus: [
          { title: "System Internals", text: "Android internals, conceitos de Linux e Android Kernel, limites da HAL, debugging de baixo nível e análise de superfícies de ataque do sistema." },
          { title: "Dynamic & Malware Analysis", text: "Investigação do comportamento de aplicações e malware — incluindo droppers — por análise em runtime e instrumentação dinâmica com Frida." },
          { title: "Security Tooling", text: "Ferramentas e experimentos envolvendo eBPF com Rust, além de Java, Kotlin e conceitos de Assembly para compreender o comportamento do sistema." },
        ],
        technologies: ["Android internals", "Kernel", "HAL", "Frida", "eBPF", "Rust", "Java", "Kotlin"],
      },
      {
        org: "Independente",
        role: "Engenheiro de Software Freelancer",
        period: "Jan — Mar 2025",
        summary: "Entrega ponta a ponta de pequenas soluções de software, desde conversas com clientes e análise de requisitos até escopo, desenvolvimento, iteração, feedback e entrega. A experiência consolidou uma visão prática de produto e responsabilidade pelo ciclo completo da solução.",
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
      summary: "O PonderSec investiga como diferentes modelos de linguagem respondem a perguntas de cibersegurança e como essas respostas podem ser comparadas e avaliadas. Os artefatos públicos incluem um chat oficial e um protótipo colaborativo em Django para comparação multi-modelo e fluxos exploratórios de LLM-as-a-judge.",
      evidence: "A interface pública implantada, o protótipo do repositório e as direções futuras de pesquisa são artefatos distintos. Nenhum resultado não versionado é apresentado como conclusão científica validada.",
      official: "Site oficial",
      source: "Código-fonte",
      caseStudy: "Case study técnico",
      imageAlt: "Interface oficial do chat público do PonderSec para perguntas de cibersegurança",
    },
    projects: [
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
        title: "Android Smart Notifications",
        kicker: "Android / IA on-device",
        status: "Proposta de arquitetura · implementação ainda não publicada",
        summary: "Proposta documentada para agrupar notificações Android e resumi-las localmente com LiteRT e Gemma. O repositório contém atualmente a arquitetura e os pontos de integração pretendidos — não código de implementação — e por isso aparece como trabalho em andamento.",
        details: ["Integração proposta com NotificationListenerService e SystemUI", "Inferência local planejada para manter notificações no dispositivo"],
        technologies: ["AOSP 14", "Kotlin", "LiteRT", "Gemma", "Android services"],
        href: "https://github.com/miguelmoraesx/android-smart-notifications",
        hrefLabel: "Ver proposta",
      },
      {
        title: "Alugaí",
        kicker: "Engenharia de produto · Protótipo colaborativo",
        summary: "Protótipo para descoberta de imóveis para aluguel em Manaus, com interface em Next.js, dados demonstrativos estruturados e exploração por mapa.",
        details: ["Interface orientada a produto e modelagem de imóveis", "Integração do Leaflet com OpenStreetMap"],
        technologies: ["Next.js", "TypeScript", "Leaflet", "OpenStreetMap"],
        href: "https://github.com/miguelmoraesx/alugai",
        hrefLabel: "Ver repositório",
      },
    ] satisfies Project[],
    projectLabels: { featured: "Trabalhos de maior profundidade técnica", secondary: "Outros trabalhos e experimentos" },
    research: {
      items: [
        { type: "Pesquisa em andamento", year: "2025 — Presente", title: "PonderSec — avaliação de LLMs em cibersegurança", meta: "UFAM · PIBITI/CNPq · Colaborativo", text: "Software e metodologia de pesquisa para gerar, comparar e avaliar respostas de modelos de linguagem em cibersegurança. O protótipo explora avaliação cruzada entre modelos; avaliação humana controlada e experimentos reproduzíveis permanecem direções de pesquisa quando não representados por artefato público.", links: [["Site oficial", "https://pondersec.icomp.ufam.edu.br/"], ["Case study", "/pt/pondersec/"]] },
        { type: "Workshop / Minicurso", year: "2026 · 2 horas", title: "Cibersegurança no Cotidiano: Boas Práticas para uma Vida Digital Mais Segura", meta: "XXXI ENAPET · Botucatu, São Paulo, Brasil", text: "Atividade de educação e extensão em cibersegurança voltada à conscientização em segurança digital e a práticas para o uso mais seguro de dispositivos, contas e serviços digitais.", links: [["Evento", "https://eventos.reitoria.unesp.br/enapet-2026/"]] },
        { type: "Trabalho apresentado · Extensão", year: "2026", title: "Do ensino médio à Computação: abordagem extensionista do PET para divulgação científica", meta: "XXXI ENAPET · Botucatu, São Paulo, Brasil", text: "Comunicação científica baseada em uma iniciativa do PET Computação que aproximou estudantes da rede pública dos cursos de Computação, acesso à universidade, pesquisa e possibilidades profissionais. Os instrumentos estão públicos; nenhum DOI ou link formal em anais foi confirmado.", links: [["Evento", "https://eventos.reitoria.unesp.br/enapet-2026/"], ["Materiais da pesquisa", "https://github.com/miguelmoraesx/enapet"]] },
      ],
      education: { degree: "Bacharelado em Ciência da Computação", school: "Universidade Federal do Amazonas · Instituto de Computação", text: "Graduando desde 2024 e integrante do PET Computação, articulando ensino, pesquisa e extensão." },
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
    about: ["Minha trajetória conecta entrega de produto, engenharia de sistemas, cibersegurança e pesquisa aplicada. Cada etapa acrescentou uma camada: compreender requisitos reais, investigar o Android internamente, desenvolver fluxos de AI Security e construir protótipos de pesquisa.", "Meus interesses atuais incluem sistemas agentic seguros, segurança de Android e Linux, análise dinâmica, automação de segurança, sistemas concorrentes e avaliação de modelos de linguagem orientada por evidências."],
    contact: { heading: "Vamos conversar sobre engenharia e segurança.", linkedinCta: "Conectar no LinkedIn", emailLabel: "E-mail", locationLabel: "Localização", location: "Manaus, Amazonas, Brasil" },
  },
} as const;

export function getContent(locale: Locale) {
  return content[locale];
}
