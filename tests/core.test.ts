import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demoText, graficoSvg, DEMO, PAGE } from "../src/core.ts";
test("demo score", () => {
  const s = analyze(DEMO);
  assert.equal(s.score, 52); assert.equal(s.done, 4);
  assert.equal(s.flagged, 3); assert.equal(s.overdue, 1);
  assert.ok(s.insights.length > 0);
});
test("empty input", () => { const s = analyze({ items: [] }); assert.equal(s.score, 0); assert.equal(s.total, 0); });
test("grafico deterministic and matches asset", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.equal(readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf8"), graficoSvg());
});
test("demo text", () => assert.ok(demoText().includes("score 52/100")));
function keysOf(lg: string): Set<string> {
  const i = PAGE.indexOf(lg + ": {"); assert.ok(i >= 0, lg);
  const rest = PAGE.slice(i); const j = rest.indexOf("}\n") >= 0 ? rest.indexOf("}\n") : rest.indexOf("},");
  return new Set([...rest.slice(0, j).matchAll(/"([a-zA-Z]+)":/g)].map(m => m[1]));
}
test("trilingual page dictionaries have identical keys", () => {
  const en = keysOf("en");
  for (const lg of ["pt", "es"]) assert.deepEqual([...keysOf(lg)].sort(), [...en].sort());
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1593-lang"]) assert.ok(PAGE.includes(want), want);
});
test("readmes link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(txt.includes(link), f + " " + link);
  }
});
