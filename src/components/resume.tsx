import { getContent, type Locale } from "@/data/content";
import { disclosures } from "@/data/disclosures";

export function Resume({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const pt = locale === "pt";
  return <main className="resume">
    <nav><a href={pt ? "/pt/" : "/"}>← {pt ? "Portfólio" : "Portfolio"}</a> · <a href={pt ? "/resume/" : "/pt/curriculo/"}>{pt ? "English" : "Português"}</a></nav>
    <h1>{c.name}</h1>
    <p>{c.experience[0].role} · iFood · {c.contact.location}</p>
    <p><a href={`mailto:${c.email}`}>{c.email}</a> · <a href={c.linkedin}>LinkedIn</a> · <a href={c.github}>GitHub</a></p>
    <h2>{c.sections.experience[1]}</h2>
    {c.experience.map(item => <article key={item.org}><h3>{item.org} · {item.role}</h3><p>{item.period}</p><p>{item.summary}</p></article>)}
    <h2>{pt ? "Pesquisa e divulgação responsável" : "Research and responsible disclosure"}</h2>
    <h3>PonderSec · UFAM · PIBITI/CNPq</h3><p>{c.featured.evidence}</p>
    <ul>{disclosures.map(item => <li key={item.id}><a href={item.record}>{item.id}</a> · {item.summary[locale]}</li>)}</ul>
    <h2>{c.research.education.degree}</h2><p>{c.research.education.school} · 2024–2028 ({pt ? "previsão" : "expected"})</p>
    <p>{c.about[0]}</p>
    <p>{c.about[1]}</p>
    <h2>{pt ? "Prêmios" : "Awards"}</h2>
    {c.awards.map(([year, title, text]) => <article key={`${year}-${title}`}><h3>{year} · {title}</h3><p>{text}</p></article>)}
  </main>;
}
