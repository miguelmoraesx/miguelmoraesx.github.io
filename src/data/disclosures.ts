// Sources: published CNA records at https://cveawg.mitre.org/api/cve/{id}.
// Verified on 2026-12-13. Summaries intentionally omit exploitation instructions.
export const disclosures = [
  {
    id: "CVE-2026-150438",
    title: "Cross-Site Scripting (XSS)",
    cwe: "CWE-79",
    component: "Parcel Carrier Management",
    file: "admin/parcel_carriers.php",
    summary: {
      pt: "Vulnerabilidade de XSS identificada no gerenciamento de transportadoras do modified eCommerce Shopsoftware 3.3.0. Pesquisa e relato creditados a miguelmoraesx no registro público.",
      en: "XSS vulnerability identified in parcel carrier management in modified eCommerce Shopsoftware 3.3.0. The public record credits miguelmoraesx as the reporter.",
    },
    record: "https://www.cve.org/CVERecord?id=CVE-2026-150438",
    vuldb: "https://vuldb.com/vuln/456774",
    submission: "https://vuldb.com/submit/1093806",
    advisory: "https://github.com/miguelmoraesx/advisory/blob/main/advisory-xss/advisory.md",
  },
  {
    id: "CVE-2026-150468",
    title: "SQL Injection (SQLi)",
    cwe: "CWE-89",
    component: "Module Configuration",
    file: "admin/modules.php",
    summary: {
      pt: "Vulnerabilidade de SQL Injection identificada na configuração de módulos do modified eCommerce Shopsoftware 3.3.0. O registro público credita miguelmoraesx como responsável pelo relato e referencia uma correção do projeto.",
      en: "SQL injection vulnerability identified in module configuration in modified eCommerce Shopsoftware 3.3.0. The public record credits miguelmoraesx as the reporter and references an upstream patch.",
    },
    record: "https://www.cve.org/CVERecord?id=CVE-2026-150468",
    vuldb: "https://vuldb.com/vuln/456817",
    submission: "https://vuldb.com/submit/1093807",
    advisory: "https://github.com/miguelmoraesx/advisory/blob/main/advisory-sql/advisory.md",
  },
] as const;
