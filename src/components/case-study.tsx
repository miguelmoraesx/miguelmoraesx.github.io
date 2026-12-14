import type { Locale } from "@/data/content";
import { getContent } from "@/data/content";
import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { Footer } from "./footer";
import { Header } from "./header";

const copy = {
  en: {
    label: "Technical & research case study", title: "PonderSec", lead: "Exploring cross-model evaluation for cybersecurity answers — and making the gap between a working prototype and validated research explicit.",
    status: "Collaborative prototype · PIBITI/CNPq research", back: "Back to PonderSec", official: "Visit official website", repo: "View source code", surface: "Official public interface", surfaceText: "The official PonderSec website currently offers a public cybersecurity chat in Portuguese, English, and Spanish. It is a distinct public artifact from the multi-model Django prototype documented below.", sections: ["Research problem", "Implemented system", "Evaluation method", "Engineering decisions", "Current boundary", "Future directions"],
    problem: "Language models can produce fluent cybersecurity answers while still being incomplete, misleading, or technically wrong. PonderSec investigates whether models can act both as respondents and peer judges — and what evidence is needed before trusting those judgments.",
    implemented: "The checked-in prototype is an authenticated Django application. One question is sent to up to four configured model providers. For every successful answer, each other available model is asked to judge it, producing a complete directed matrix of up to twelve evaluations.",
    method: "Each judge receives the original question, one candidate answer, and a fixed rubric: relevance, depth, accuracy, and directness, scored from 0 to 5, plus a written rationale. The browser parses and presents the results. This is an exploratory LLM-as-a-judge workflow — not yet a controlled benchmark.",
    engineering: ["Normalizes four provider SDKs behind one request flow.", "Keeps partial results visible when an individual provider fails.", "Transforms a research rubric into a navigable comparison interface.", "Uses Django authentication and CSRF protection for the interactive path."],
    limitations: ["No committed dataset, batch runner, repeated trials, or statistical analysis.", "No human-annotation workflow or agreement measurement is implemented.", "Experiment prompts, parameters, model revisions, and outputs are not persisted.", "Provider keys and development configuration require security hardening before any public deployment.", "The repository contains no quantitative result that supports accuracy, ranking, scale, or performance claims."],
    future: ["Versioned datasets and experiment provenance", "Structured judge outputs and validation", "Blinded human annotation and inter-rater agreement", "Calibration against reference answers", "Repeated trials, uncertainty, and statistical analysis", "Secure credential and cost controls"],
    contributionTitle: "Contribution & collaboration", contribution: "PonderSec is a collaborative UFAM project by Gabriel Assis, Miguel Moraes, and Luiz Barbosa. Repository history evidences Miguel's work on project framing, documentation, networking configuration, and substantial iterations of the comparison interface. The case study treats the system as team work rather than claiming sole authorship.",
    note: "Evidence standard", noteText: "Implemented, planned, and unverified claims are separated throughout this page. No experimental result is claimed because no reproducible result artifact is committed.",
  },
  pt: {
    label: "Case study técnico e de pesquisa", title: "PonderSec", lead: "Explorando avaliação cruzada de respostas de cibersegurança — com separação explícita entre um protótipo funcional e pesquisa validada.",
    status: "Protótipo colaborativo · Pesquisa PIBITI/CNPq", back: "Voltar ao PonderSec", official: "Visitar site oficial", repo: "Ver código-fonte", surface: "Interface pública oficial", surfaceText: "O site oficial do PonderSec oferece atualmente um chat público de cibersegurança em português, inglês e espanhol. Ele é um artefato público distinto do protótipo Django multi-modelo documentado abaixo.", sections: ["Problema de pesquisa", "Sistema implementado", "Método de avaliação", "Decisões de engenharia", "Limites atuais", "Próximos passos"],
    problem: "Modelos de linguagem podem produzir respostas de cibersegurança fluentes e ainda assim incompletas, enganosas ou tecnicamente incorretas. O PonderSec investiga se modelos podem atuar como respondentes e avaliadores — e quais evidências são necessárias antes de confiar nesses julgamentos.",
    implemented: "O protótipo versionado é uma aplicação Django autenticada. Uma pergunta é enviada a até quatro provedores configurados. Para cada resposta bem-sucedida, os demais modelos disponíveis são convidados a avaliá-la, produzindo uma matriz direcionada completa com até doze avaliações.",
    method: "Cada avaliador recebe a pergunta original, uma resposta candidata e uma rubrica fixa: relevância, profundidade, precisão e objetividade, com notas de 0 a 5 e justificativa textual. O navegador interpreta e apresenta os resultados. É um fluxo exploratório de LLM-as-a-judge — ainda não um benchmark controlado.",
    engineering: ["Normaliza quatro SDKs de provedores em um único fluxo.", "Preserva resultados parciais quando um provedor falha.", "Transforma uma rubrica de pesquisa em uma interface comparativa navegável.", "Usa autenticação Django e proteção CSRF no caminho interativo."],
    limitations: ["Não há dataset versionado, execução em lote, repetições ou análise estatística.", "Não existe fluxo implementado de anotação humana ou medição de concordância.", "Prompts, parâmetros, revisões de modelos e saídas não são persistidos.", "Chaves de provedores e configuração de desenvolvimento exigem hardening antes de qualquer deploy público.", "O repositório não contém resultado quantitativo que sustente alegações de acurácia, ranking, escala ou desempenho."],
    future: ["Datasets versionados e proveniência experimental", "Saídas estruturadas e validação de julgamentos", "Anotação humana cega e concordância entre avaliadores", "Calibração com respostas de referência", "Repetições, incerteza e análise estatística", "Controles seguros de credenciais e custos"],
    contributionTitle: "Contribuição e colaboração", contribution: "O PonderSec é um projeto colaborativo da UFAM desenvolvido por Gabriel Assis, Miguel Moraes e Luiz Barbosa. O histórico evidencia a atuação de Miguel no enquadramento do projeto, documentação, configuração de rede e iterações substanciais da interface comparativa. Este case apresenta o sistema como trabalho de equipe, sem atribuir autoria exclusiva.",
    note: "Padrão de evidência", noteText: "Funcionalidades implementadas, planejadas e não comprovadas são separadas em toda a página. Nenhum resultado experimental é alegado porque não há artefato reproduzível versionado.",
  },
} as const;

function Architecture({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const boxes = pt ? ["Pergunta ou TXT/JSON local", "Interface Django autenticada", "4 provedores configurados", "Até 4 respostas", "Até 12 julgamentos cruzados", "Tabelas e justificativas no navegador"] : ["Question or local TXT/JSON", "Authenticated Django UI", "4 configured providers", "Up to 4 answers", "Up to 12 cross-judgments", "Browser tables and rationales"];
  return <figure className="architecture" aria-label={pt ? "Arquitetura implementada do PonderSec" : "Implemented PonderSec architecture"}>
    {boxes.map((box, index) => <div key={box} className="architecture-step"><span>{String(index + 1).padStart(2, "0")}</span><strong>{box}</strong>{index < boxes.length - 1 && <i aria-hidden="true">↓</i>}</div>)}
    <figcaption>{pt ? "Fluxo observado no código; os resultados não são persistidos." : "Flow observed in code; results are not persisted."}</figcaption>
  </figure>;
}

export function CaseStudy({ locale }: { locale: Locale }) {
  const c = getContent(locale); const t = copy[locale]; const home = locale === "en" ? "/" : "/pt/";
  const languageHref = locale === "en" ? "/pt/pondersec/" : "/pondersec/";
  return <>
    <a href="#case-content" className="skip-link">{c.skip}</a>
    <Header brand={c.shortName} nav={[[t.back, `${home}#pondersec`]]} languageLabel={c.languageLabel} languageHref={languageHref} theme={c.theme} menu={c.menu} homeHref={home} linkedin={c.linkedin} github={c.github} />
    <main id="case-content">
      <header className="case-hero border-b border-[var(--line)]"><div className="page-container py-16 sm:py-20"><p className="eyebrow">{t.label}</p><h1 className="mt-5 text-[clamp(3.2rem,8vw,4.5rem)] font-semibold leading-[.9] tracking-[-.065em]">{t.title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 tracking-[-.02em] text-[var(--muted-strong)] sm:text-2xl sm:leading-[1.4]">{t.lead}</p><div className="mt-8 flex flex-wrap items-center gap-5"><span className="status-dot">{t.status}</span><a href={c.pondersecSite} target="_blank" rel="noopener noreferrer" className="button-link">{t.official}<ArrowUpRight className="size-4" /></a><a href={c.pondersecRepo} target="_blank" rel="noopener noreferrer" className="text-link">{t.repo}<ArrowUpRight className="size-4" /></a></div></div></header>
      <div className="page-container py-16 sm:py-20">
        <section className="case-surface"><a href={c.pondersecSite} target="_blank" rel="noopener noreferrer" className="product-preview focus-ring"><Image src={locale === "en" ? "/pondersec-official-en.png" : "/pondersec-official.png"} alt={c.featured.imageAlt} width={1440} height={900} sizes="(max-width: 900px) 100vw, 70vw" /></a><div><p className="eyebrow">{t.surface}</p><p>{t.surfaceText}</p></div></section>
        <section className="case-grid"><p className="case-index">01 · {t.sections[0]}</p><div><h2>{t.sections[0]}</h2><p className="case-lead">{t.problem}</p></div></section>
        <section className="case-grid"><p className="case-index">02 · {t.sections[1]}</p><div><h2>{t.sections[1]}</h2><p>{t.implemented}</p><Architecture locale={locale} /></div></section>
        <section className="case-grid"><p className="case-index">03 · {t.sections[2]}</p><div><h2>{t.sections[2]}</h2><p>{t.method}</p><div className="rubric-grid">{(locale === "pt" ? ["Relevância", "Profundidade", "Precisão", "Objetividade"] : ["Relevance", "Depth", "Accuracy", "Directness"]).map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><small>0—5</small></div>)}</div></div></section>
        <section className="case-grid"><p className="case-index">04 · {t.sections[3]}</p><div><h2>{t.sections[3]}</h2><ul className="case-list">{t.engineering.map(item => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="case-grid"><p className="case-index">05 · {t.sections[4]}</p><div><h2>{t.sections[4]}</h2><div className="evidence-note"><strong>{t.note}</strong><p>{t.noteText}</p></div><ul className="case-list limitations">{t.limitations.map(item => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="case-grid"><p className="case-index">06 · {t.sections[5]}</p><div><h2>{t.sections[5]}</h2><ol className="future-grid">{t.future.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>)}</ol></div></section>
        <section className="case-grid contribution"><p className="case-index">07 · Team</p><div><h2>{t.contributionTitle}</h2><p>{t.contribution}</p></div></section>
      </div>
    </main>
    <Footer name={c.name} location={c.contact.location} email={c.email} linkedin={c.linkedin} github={c.github} />
  </>;
}
