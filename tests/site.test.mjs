import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pages = [
  ["out/index.html", "Engineering secure systems across AI, Android, and research"],
  ["out/pt/index.html", "Engenharia de sistemas seguros entre IA, Android e pesquisa"],
  ["out/pondersec/index.html", "Technical &amp; research case study"],
  ["out/pt/pondersec/index.html", "Case study técnico e de pesquisa"],
];

for (const [path, marker] of pages) {
  test(`${path} is exported with expected content`, async () => {
    const html = await readFile(path, "utf8");
    assert.match(html, /<main/);
    assert.ok(html.includes(marker));
    assert.ok(!html.includes("vercel.app"));
  });
}

test("crawl and social files are exported", async () => {
  for (const path of ["out/robots.txt", "out/sitemap.xml", "out/404.html", "out/og-image.png"]) {
    const data = await readFile(path);
    assert.ok(data.length > 0, `${path} must not be empty`);
  }
});

test("homepage includes the required professional, project, and academic content", async () => {
  const html = await readFile("out/index.html", "utf8");
  for (const marker of [
    "Freelance Software Engineer",
    "Android System Security",
    "AI &amp; agentic security",
    "Functional Farkle",
    "Concurrency Control in Operating Systems",
    "Workshop / Minicourse",
    "Design proposal · implementation not yet published",
  ]) assert.ok(html.includes(marker), `missing ${marker}`);
});

test("Portuguese homepage keeps academic formats distinct", async () => {
  const html = await readFile("out/pt/index.html", "utf8");
  assert.ok(html.includes("Workshop / Minicurso"));
  assert.ok(html.includes("Trabalho apresentado · Extensão"));
  assert.ok(!html.includes("Cybersecurity expert"));
});

test("both languages publish the CVEs with their corresponding primary sources", async () => {
  for (const path of ["out/index.html", "out/pt/index.html"]) {
    const html = await readFile(path, "utf8");
    assert.ok(html.includes('id="cves"'));
    for (const [id, kind, entry, submission, advisory] of [
      ["CVE-2026-150438", "Cross-Site Scripting (XSS)", "456774", "1093806", "advisory-xss"],
      ["CVE-2026-150468", "SQL Injection (SQLi)", "456817", "1093807", "advisory-sql"],
    ]) {
      const card = html.match(new RegExp(`<article[^>]*aria-labelledby="${id}-title"[\\s\\S]*?</article>`))?.[0];
      assert.ok(card, `${path}: missing ${id}`);
      for (const marker of [kind, `https://www.cve.org/CVERecord?id=${id}`, `https://vuldb.com/vuln/${entry}`, `https://vuldb.com/submit/${submission}`, `/${advisory}/advisory.md`, "miguelmoraesx"])
        assert.ok(card.includes(marker), `${id}: missing ${marker}`);
    }
  }
});
