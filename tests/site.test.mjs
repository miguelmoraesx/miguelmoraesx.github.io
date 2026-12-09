import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pages = [
  ["out/index.html", "I build and evaluate systems"],
  ["out/pt/index.html", "Construo e avalio sistemas"],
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
