import type { Locale } from "@/data/content";
import { disclosures } from "@/data/disclosures";
import { Section } from "./section";

export function SecurityDisclosures({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  return <Section id="cves" index="Security research" title={pt ? "Vulnerabilidades publicadas" : "Published vulnerabilities"}
    intro={pt ? "Meus primeiros dois CVEs: pesquisa em software open source, divulgação responsável e submissões aceitas pela VulDB." : "My first two CVEs: open-source security research, responsible disclosure, and submissions accepted by VulDB."}
    className="disclosures-section bg-[var(--surface)]">
    <div className="disclosures-grid">
      {disclosures.map(item => <article key={item.id} className="cve-card" aria-labelledby={`${item.id}-title`}>
        <div className="cve-card-meta"><span>{item.cwe}</span><span>{pt ? "Publicado · VulDB" : "Published · VulDB"}</span></div>
        <h3 id={`${item.id}-title`}><a href={item.record} target="_blank" rel="noopener noreferrer" className="focus-ring">{item.id}</a></h3>
        <p className="cve-class">{item.title}</p>
        <p className="cve-summary">{item.summary[locale]}</p>
        <dl className="cve-details"><div><dt>{pt ? "Componente" : "Component"}</dt><dd>{item.component}</dd></div><div><dt>{pt ? "Arquivo" : "File"}</dt><dd><code>{item.file}</code></dd></div></dl>
        <div className="link-cluster">
          <a href={item.record} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">{pt ? "Registro CVE" : "CVE record"}</a>
          <a href={item.vuldb} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">VulDB</a>
          <a href={item.submission} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">{pt ? "Submissão" : "Submission"}</a>
          <a href={item.advisory} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">Advisory / PoC</a>
        </div>
      </article>)}
    </div>
    <p className="disclosure-credit">{pt ? "Pesquisa desenvolvida durante o curso de Vulnerability Disclosure da " : "Research developed during the Vulnerability Disclosure course at "}<a href="https://www.linkedin.com/in/redscanacademy/" target="_blank" rel="noopener noreferrer">RedScan Academy</a>{pt ? ". Agradeço ao professor " : ". Thanks to Professor "}<a href="https://www.linkedin.com/in/carlos-tuma/" target="_blank" rel="noopener noreferrer">Carlos Tuma</a>{pt ? " pelos ensinamentos e a " : " for his guidance and to "}<a href="https://www.linkedin.com/in/jlcarruda/" target="_blank" rel="noopener noreferrer">João Lucas</a>{pt ? " pelo apoio ao longo do processo." : " for his support throughout the process."}</p>
  </Section>;
}
