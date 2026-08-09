import { portfolio, type PortfolioLink } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import { ArrowUpRight } from "./icons";
import { Footer } from "./footer";
import { Header } from "./header";
import { ProjectList } from "./project-list";
import { Section } from "./section";

export function PortfolioPage() {
  const { profile, links } = portfolio;
  const heroLinks: PortfolioLink[] = [links.github, links.linkedin, links.lattes, links.resume, links.email];
  const footerLinks: PortfolioLink[] = [links.email, links.github, links.linkedin, links.lattes, links.resume];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    url: siteUrl.toString(),
    email: "mailto:miguel.moraes@ecomp.ufa.edu.br",
    sameAs: [links.github.href, links.linkedin.href, links.lattes.href],
    homeLocation: {
      "@type": "Place",
      name: profile.location,
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Federal University of Amazonas",
    },
    jobTitle: "Software Engineer — Android System Security",
    worksFor: {
      "@type": "Organization",
      name: "SiDi",
    },
    knowsAbout: ["Software Engineering", "Android System Security", "Cybersecurity", "Artificial Intelligence"],
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {portfolio.accessibility.skipToContent}
      </a>
      <Header
        brand={profile.shortName}
        navigation={[...portfolio.navigation]}
        github={links.github}
        linkedin={links.linkedin}
        resume={links.resume}
        accessibility={portfolio.accessibility}
      />

      <main id="main-content">
        <section id="top" className="hero-grid relative overflow-hidden border-b border-[var(--line)]">
          <div className="page-container flex min-h-[calc(88svh-4.25rem)] flex-col justify-center py-20 sm:py-28">
            <div className="max-w-5xl">
              <p className="eyebrow">{profile.eyebrow}</p>
              <h1 className="mt-7 max-w-4xl text-[clamp(2.8rem,6.6vw,6rem)] font-medium leading-[0.96] tracking-[-0.062em] text-balance">
                {profile.fullName}
              </h1>
              <p className="mt-8 max-w-4xl text-[clamp(1.08rem,2.3vw,1.65rem)] leading-[1.4] tracking-[-0.03em] text-[var(--muted-strong)]">
                {profile.focus.map((item, index) => (
                  <span key={item}>
                    {item}
                    {index < profile.focus.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-[var(--accent)] sm:mx-3">·</span>
                    )}
                  </span>
                ))}
              </p>
              <p className="mt-8 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
                {profile.introduction}
              </p>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
                {heroLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-link focus-ring"
                  >
                    {link.label}
                    {link.external && <ArrowUpRight className="size-4" />}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Section id="about" index="01" title={portfolio.about.title}>
          <div className="max-w-4xl space-y-6 text-xl leading-[1.6] tracking-[-0.02em] sm:text-2xl sm:leading-[1.55]">
            {portfolio.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Section>

        <Section
          id="experience"
          index="02"
          title={portfolio.experience.title}
          intro={portfolio.experience.introduction}
          className="bg-[var(--surface)]"
        >
          <div className="border-t border-[var(--line-strong)]">
            {portfolio.experience.items.map((item, index) => (
              <article
                key={`${item.organization}-${item.role}`}
                className={`grid gap-5 border-b border-[var(--line)] py-8 sm:grid-cols-[180px_1fr] sm:gap-10 lg:grid-cols-[230px_minmax(0,1fr)] ${
                  index === 0 ? "sm:py-12" : "sm:py-10"
                } ${
                  item.supporting ? "text-[var(--muted-strong)]" : ""
                }`}
              >
                <p className="font-mono text-xs leading-5 text-[var(--muted)]">{item.period}</p>
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--accent)]">
                    {item.organization}
                  </p>
                  <h3 className={`mt-2 font-medium tracking-[-0.025em] ${index === 0 ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
                    {item.role}
                  </h3>
                  {item.program && (
                    <p className="mt-2 font-mono text-xs text-[var(--muted-strong)]">{item.program}</p>
                  )}
                  <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                    {item.description}
                  </p>
                  {item.details && (
                    <ul className="mt-3 space-y-1 text-sm leading-6 text-[var(--muted)]">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-3 before:mt-[0.7em] before:size-1 before:shrink-0 before:rounded-full before:bg-[var(--accent)]">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="work" index="03" title={portfolio.work.title} intro={portfolio.work.introduction}>
          <ProjectList projects={portfolio.work.items} />
        </Section>

        <Section id="education" index="04" title={portfolio.education.title} className="bg-[var(--surface)]">
          <div className="grid gap-16 lg:grid-cols-[minmax(280px,.8fr)_minmax(0,1.2fr)] lg:gap-24">
            <article>
              <p className="eyebrow">Education</p>
              <div className="mt-6 border-t border-[var(--line-strong)] py-7">
                <p className="font-mono text-xs text-[var(--muted)]">{portfolio.education.degree.period}</p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em]">
                  {portfolio.education.degree.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {portfolio.education.degree.institution}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{portfolio.education.degree.location}</p>
              </div>
            </article>
            <div>
              <p className="eyebrow">Activities</p>
              <div className="mt-6 border-t border-[var(--line-strong)]">
                {portfolio.education.activities.map((activity) => (
                  <article key={activity.title} className="border-b border-[var(--line)] py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-xl font-medium tracking-[-0.025em]">{activity.title}</h3>
                      <p className="font-mono text-[10px] text-[var(--muted)]">{activity.period}</p>
                    </div>
                    <p className="mt-2 text-xs font-medium uppercase tracking-[0.1em] text-[var(--accent)]">
                      {activity.organization}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{activity.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <section aria-labelledby="awards-title" className="mt-16 border-t border-[var(--line-strong)] pt-10 sm:mt-20">
            <div className="flex items-baseline gap-3">
              <span aria-hidden="true" className="section-index">—</span>
              <h3 id="awards-title" className="text-2xl font-medium tracking-[-0.03em]">{portfolio.awards.title}</h3>
            </div>
            <div className="mt-7 grid gap-x-10 sm:grid-cols-2">
              {portfolio.awards.items.map((award) => (
                <article key={`${award.year}-${award.title}`} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-[var(--line)] py-6">
                  <p className="font-mono text-xs text-[var(--muted)]">{award.year}</p>
                  <div>
                    <h4 className="text-lg font-medium tracking-[-0.02em]">{award.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted-strong)]">{award.competition}</p>
                    <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{award.officialName}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </Section>

        <Section id="skills" index="05" title={portfolio.skills.title}>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.skills.groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold">{group.title}</h3>
                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" index="06" title={portfolio.contact.title} className="bg-[var(--surface)]">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(320px,.7fr)] lg:gap-24">
            <div>
              <h3 className="text-4xl font-medium tracking-[-0.05em] sm:text-6xl">{portfolio.contact.heading}</h3>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">{portfolio.contact.introduction}</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {[links.github, links.linkedin, links.lattes, links.resume].map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">
                    {link.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            </div>
            <dl className="border-t border-[var(--line-strong)] text-sm">
              <div className="border-b border-[var(--line)] py-5">
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2 break-all">
                  <a href={links.email.href} className="focus-ring hover:text-[var(--accent)]">{portfolio.contact.email}</a>
                </dd>
              </div>
              <div className="border-b border-[var(--line)] py-5">
                <dt className="eyebrow">Phone</dt>
                <dd className="mt-2">
                  <a href={links.phone.href} className="focus-ring hover:text-[var(--accent)]">{links.phone.label}</a>
                </dd>
              </div>
              <div className="border-b border-[var(--line)] py-5">
                <dt className="eyebrow">Location</dt>
                <dd className="mt-2">{portfolio.contact.location}</dd>
              </div>
            </dl>
          </div>
        </Section>
      </main>

      <Footer name={profile.fullName} location={profile.location} links={footerLinks} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </>
  );
}
