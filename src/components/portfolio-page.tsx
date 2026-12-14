import Image from "next/image";
import { getContent, type Locale } from "@/data/content";
import { ArrowUpRight } from "./icons";
import { ExperienceList } from "./experience-list";
import { Footer } from "./footer";
import { Header } from "./header";
import { ProjectList } from "./project-list";
import { Section } from "./section";
import { SkillsGrid } from "./skills-grid";
import { PortfolioMotion } from "./portfolio-motion";
import { SecurityDisclosures } from "./security-disclosures";
import { disclosures } from "@/data/disclosures";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const home = locale === "en" ? "/" : "/pt/";
  const caseHref = locale === "en" ? "/pondersec/" : "/pt/pondersec/";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    url: "https://miguelmoraesx.github.io",
    email: `mailto:${c.email}`,
    sameAs: [c.github, c.linkedin, c.lattes],
    homeLocation: { "@type": "Place", name: c.contact.location },
    affiliation: { "@type": "CollegeOrUniversity", name: "Universidade Federal do Amazonas" },
    jobTitle: "Software Engineer — AI Security",
    worksFor: { "@type": "Organization", name: "iFood" },
    knowsAbout: ["AI Security", "Software Engineering", "Android System Security", "Cybersecurity", "Large Language Models"],
  };

  return <>
    <a href="#main-content" className="skip-link">{c.skip}</a>
    <Header brand={c.shortName} nav={c.nav} languageLabel={c.languageLabel} languageHref={c.languageHref} theme={c.theme} menu={c.menu} homeHref={home} linkedin={c.linkedin} github={c.github} />
    <main id="main-content">
      <section id="top" className="hero border-b border-[var(--line)]">
        <div className="page-container hero-layout">
          <div className="hero-main">
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1>{c.hero.headline}</h1>
            <p className="hero-body">{c.hero.body}</p>
            <a className="disclosure-badge focus-ring" href="#cves"><strong>{disclosures.length}</strong><span>{locale === "pt" ? "CVEs publicados" : "Published CVEs"}</span><span className="disclosure-badge-types">XSS · SQLi</span></a>
            <nav className="hero-actions" aria-label={locale === "pt" ? "Atalhos da página" : "Page shortcuts"}>
              <a href="#pondersec" className="button-link focus-ring">{c.hero.primary}</a>
              <a href="#contact" className="text-link focus-ring">{c.hero.contact}</a>
            </nav>
          </div>
          <aside className="hero-aside">
            <PortfolioMotion />
          </aside>
        </div>
      </section>

      <Section id="pondersec" index={c.sections.pondersec[0]} title={c.sections.pondersec[1]} intro={c.sections.pondersec[2]} className="bg-[var(--surface)]">
        <article className="featured-project">
          <a href={c.pondersecSite} target="_blank" rel="noopener noreferrer" className="product-preview focus-ring" aria-label={c.featured.official}><Image src={locale === "en" ? "/pondersec-official-en.png" : "/pondersec-official.png"} alt={c.featured.imageAlt} width={1440} height={900} sizes="(max-width: 900px) 100vw, 52vw" /></a>
          <div className="featured-copy"><p className="eyebrow">{c.featured.kicker}</p><h3>{c.featured.title}</h3><p>{c.featured.summary}</p><div className="evidence-note"><strong>{locale === "pt" ? "Minha contribuição" : "My contribution"}</strong><p>{c.featured.evidence}</p></div><div className="link-cluster"><a href={c.pondersecSite} target="_blank" rel="noopener noreferrer" className="button-link focus-ring">{c.featured.official}<ArrowUpRight className="size-4" /></a><a href={c.pondersecRepo} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">{c.featured.source}<ArrowUpRight className="size-4" /></a><a href={caseHref} className="text-link focus-ring">{c.featured.caseStudy}<ArrowUpRight className="size-4" /></a></div></div>
        </article>
        <article className="client-case">
          <p className="eyebrow">{locale === "pt" ? "Freelance · 2025" : "Client work · 2025"}</p>
          <h3>{locale === "pt" ? "Sites e automação para clientes" : "Websites and workflow automation"}</h3>
          <p>{locale === "pt" ? "Os clientes precisavam manter seus sites e reduzir tarefas manuais. Trabalhei com eles para definir o que precisava mudar, desenvolvi sites em WordPress e usei n8n para automatizar tarefas repetitivas. O feedback dos clientes orientou os ajustes antes da entrega." : "My clients needed to maintain their websites and reduce manual work. We agreed on what needed to change, then I built WordPress sites and used n8n to automate repetitive tasks. I revised the work based on their feedback before handoff."}</p>
        </article>
      </Section>

      <Section id="experience" index={c.sections.experience[0]} title={c.sections.experience[1]} intro={c.sections.experience[2]}>
        <ExperienceList items={c.experience} />
      </Section>

      <Section id="projects" index={c.sections.work[0]} title={c.sections.work[1]} intro={c.sections.work[2]}>
        <div className="project-group"><p className="eyebrow">{c.projectLabels.featured}</p><ProjectList projects={c.projects} /></div>
        <div className="project-group secondary-projects"><p className="eyebrow">{c.projectLabels.secondary}</p><ProjectList projects={c.secondaryProjects} compact /></div>
      </Section>

      <SecurityDisclosures locale={locale} />

      <Section id="research" index={c.sections.research[0]} title={c.sections.research[1]} intro={c.sections.research[2]} className="bg-[var(--surface)]">
        <div className="research-list">{c.research.items.map((item) => <article key={item.title} className="research-item"><div><p className="eyebrow">{item.type}</p><p className="entry-period">{item.year}</p></div><div><h3>{item.title}</h3><p className="research-meta">{item.meta}</p><p className="research-copy">{item.text}</p><div className="link-cluster">{item.links.map(([label, href]) => <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-link focus-ring">{label}<ArrowUpRight className="size-4" /></a>)}</div></div></article>)}</div>
      </Section>

      <Section id="skills" index={c.sections.skills[0]} title={c.sections.skills[1]} intro={c.sections.skills[2]}>
        <SkillsGrid groups={c.skills} />
      </Section>

      <Section id="about" index={c.sections.about[0]} title={c.sections.about[1]} intro={c.sections.about[2]} className="bg-[var(--surface)]">
        <div className="education-layout"><article className="education-card"><p className="eyebrow">UFAM · IComp</p><h3>{c.research.education.degree}</h3><p className="education-school">{c.research.education.school}</p><p>{c.research.education.text}</p></article><div className="about-copy">{c.about.map(p => <p key={p}>{p}</p>)}</div></div>
        <div className="awards-list">{c.awards.map(([year, title, text]) => <article key={`${year}-${title}`}><p className="entry-number">{year}</p><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </Section>

      <Section id="contact" index={c.sections.contact[0]} title={c.sections.contact[1]} intro={c.sections.contact[2]}>
        <div className="contact-layout"><div><h3>{c.contact.heading}</h3><div className="hero-actions"><a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="button-link focus-ring">{c.contact.linkedinCta}<ArrowUpRight className="size-4" /></a><a href={c.github} target="_blank" rel="noopener noreferrer" className="button-link button-link-secondary focus-ring">GitHub<ArrowUpRight className="size-4" /></a></div></div><dl><div><dd><a className="text-link focus-ring" href={locale === "pt" ? "/pt/curriculo/" : "/resume/"}>{locale === "pt" ? "Currículo" : "Résumé"}</a></dd></div><div><dt className="eyebrow">{c.contact.emailLabel}</dt><dd><a href={`mailto:${c.email}`} className="focus-ring">{c.email}</a></dd></div><div><dt className="eyebrow">{c.contact.locationLabel}</dt><dd>{c.contact.location}</dd></div></dl></div>
      </Section>
    </main>
    <Footer name={c.name} location={c.contact.location} email={c.email} linkedin={c.linkedin} github={c.github} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
  </>;
}
