import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("page is trilingual with equal keys", () => {
  const m = PAGINA.match(/var I18N=(\{.*?\});\nvar FIELDS/s);
  assert.ok(m, "i18n block");
  const dict = JSON.parse(m[1]) as Record<string, Record<string, string>>;
  const en = Object.keys(dict.en).sort();
  for (const lang of ["pt", "es"]) {
    assert.deepEqual(Object.keys(dict[lang]).sort(), en, lang);
  }
  assert.ok(PAGINA.includes("localStorage"));
  assert.ok(PAGINA.includes('data-lang="pt"') && PAGINA.includes('data-lang="es"'));
});

test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png"]) {
      assert.ok(text.includes(link), f + " missing " + link);
    }
  }
});
