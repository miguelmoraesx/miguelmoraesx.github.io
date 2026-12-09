import { getContent, type Locale } from "@/data/content";
import { ArrowUpRight } from "./icons";
import { Footer } from "./footer";
import { Header } from "./header";
import { ProjectList } from "./project-list";
import { Section } from "./section";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const home = locale === "en" ? "/" : "/pt/";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: c.name,
    url: "https://miguelmoraesx.github.io", email: `mailto:${c.email}`,
    sameAs: [c.github, c.linkedin, c.lattes], homeLocation: { "@type": "Place", name: c.contact.location },
    affiliation: { "@type": "CollegeOrUniversity", name: "Universidade Federal do Amazonas" },
    jobTitle: "Software Engineer — AI Security", worksFor: { "@type": "Organization", name: "iFood" },
    knowsAbout: ["AI Security", "Software Engineering", "Large Language Models", "Cybersecurity"],
  };
  return <>
    <a href="#main-content" className="skip-link">{c.skip}</a>
    <Header brand={c.shortName} nav={c.nav} languageLabel={c.languageLabel} languageHref={c.languageHref} theme={c.theme} menu={c.menu} homeHref={home} />
    <main id="main-content">
      <section id="top" className="hero-grid relative overflow-hidden border-b border-[var(--line)]">
        <div className="page-container grid min-h-[calc(91svh-4.25rem)] items-center gap-12 py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,.6fr)] lg:py-28">
          <div className="relative max-w-5xl">
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1 className="mt-7 max-w-5xl text-[clamp(3.3rem,7.5vw,7.7rem)] font-medium leading-[0.9] tracking-[-0.07em] text-balance">{c.hero.headline}</h1>
            <p className="mt-8 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">{c.hero.body}</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href={c.projects[0].href} className="button-link focus-ring">{c.hero.primary}<ArrowUpRight className="size-4" /></a><a href={c.github} target="_blank" rel="noopener noreferrer" className="button-link button-link-secondary focus-ring">{c.hero.secondary}<ArrowUpRight className="size-4" /></a></div>
          </div>
          <aside className="relative border-l border-[var(--line-strong)] pl-6 lg:pl-8" aria-label={c.hero.signal}>
            <p className="eyebrow">{c.hero.signal}</p>
            <ul className="mt-6 space-y-4">{c.hero.focus.map((item, index) => <li key={item} className="flex items-baseline gap-4 text-sm"><span className="font-mono text-[10px] text-[var(--accent)]">0{index + 1}</span><span>{item}</span></li>)}</ul>
          </aside>
        </div>
      </section>

      <Section id="work" index={c.sections.work[0]} title={c.sections.work[1]} intro={c.sections.work[2]}><ProjectList projects={c.projects} /></Section>
      <Section id="experience" index={c.sections.experience[0]} title={c.sections.experience[1]} intro={c.sections.experience[2]} className="bg-[var(--surface)]">
        <div className="border-t border-[var(--line-strong)]">{c.experience.map((item, index) => <article key={item.org} className="grid gap-5 border-b border-[var(--line)] py-8 sm:grid-cols-[150px_1fr] sm:gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-11"><p className="font-mono text-xs text-[var(--muted)]">{item.period}</p><div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--accent)]">{item.org}</p><h3 className={`mt-2 font-medium tracking-[-0.035em] ${index === 0 ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>{item.role}</h3><p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">{item.text}</p></div></article>)}</div>
      </Section>
      <Section id="research" index={c.sections.research[0]} title={c.sections.research[1]} intro={c.sections.research[2]}>
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><article><p className="eyebrow">UFAM · IComp</p><h3 className="mt-5 text-3xl font-medium tracking-[-0.04em]">{c.research.degree}</h3><p className="mt-3 text-sm text-[var(--muted-strong)]">{c.research.school}</p><p className="mt-6 text-sm leading-7 text-[var(--muted)]">{c.research.degreeText}</p></article><div className="border-t border-[var(--line-strong)]">{c.research.items.map(([title, text]) => <article key={title} className="border-b border-[var(--line)] py-7"><h3 className="text-xl font-medium tracking-[-0.025em]">{title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{text}</p></article>)}</div></div>
      </Section>
      <Section id="awards" index={c.sections.awards[0]} title={c.sections.awards[1]} intro={c.sections.awards[2]} className="bg-[var(--surface)]">
        <div className="grid gap-x-10 sm:grid-cols-2">{c.awards.map(([year, title, text]) => <article key={`${year}-${title}`} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-[var(--line-strong)] py-7"><p className="font-mono text-xs text-[var(--accent)]">{year}</p><div><h3 className="text-lg font-medium tracking-[-0.02em]">{title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{text}</p></div></article>)}</div>
      </Section>
      <Section id="about" index={c.sections.about[0]} title={c.sections.about[1]} intro={c.sections.about[2]}><div className="max-w-4xl space-y-6 text-xl leading-[1.6] tracking-[-0.025em] sm:text-2xl">{c.about.map(p => <p key={p}>{p}</p>)}</div></Section>
      <Section id="contact" index={c.sections.contact[0]} title={c.sections.contact[1]} intro={c.sections.contact[2]} className="bg-[var(--surface)]">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_.7fr]"><h3 className="text-5xl font-medium tracking-[-0.06em] sm:text-7xl">{c.contact.heading}</h3><dl className="border-t border-[var(--line-strong)] text-sm"><div className="border-b border-[var(--line)] py-5"><dt className="eyebrow">{c.contact.emailLabel}</dt><dd className="mt-2 break-all"><a href={`mailto:${c.email}`} className="focus-ring hover:text-[var(--accent)]">{c.email}</a></dd></div><div className="border-b border-[var(--line)] py-5"><dt className="eyebrow">{c.contact.locationLabel}</dt><dd className="mt-2">{c.contact.location}</dd></div></dl></div>
      </Section>
    </main>
    <Footer name={c.name} location={c.contact.location} email={c.email} linkedin={c.linkedin} github={c.github} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
  </>;
}
