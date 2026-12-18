import { test } from "node:test";
import assert from "node:assert/strict";
import { planSalt, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo pasta water", () => {
  const r = planSalt(demoInput());
  assert.equal(r.pct_used, 1);
  assert.equal(r.salt_g, 40);
  assert.equal(r.teaspoons, 6.7);
  assert.equal(r.tablespoons, 2.22);
  assert.equal(r.early_g, 32);
  assert.equal(r.finishing_g, 8);
  assert.equal(r.pinches, 100);
  assert.deepEqual(r.warnings, []);
});

test("density and timing matter", () => {
  const flaky = planSalt({ dish: "salad", weight_g: 400, salt_type: "flaky_finishing", timing: "finishing", target_pct: 0 });
  assert.equal(flaky.salt_g, 2);
  assert.equal(flaky.teaspoons, 1.1);
  assert.equal(flaky.early_g, 0);
  const kosher = planSalt({ dish: "meat", weight_g: 1000, salt_type: "kosher_flake", timing: "start", target_pct: 0 });
  assert.equal(kosher.salt_g, 11);
  assert.equal(kosher.teaspoons, 3.7);
});

test("warnings", () => {
  const r = planSalt({ dish: "dough", weight_g: 1000, salt_type: "flaky_finishing", timing: "start", target_pct: 2.6 });
  assert.deepEqual(r.warnings, ["flaky_early", "dough_high"]);
  const r2 = planSalt({ dish: "soup", weight_g: 1000, salt_type: "smoked", timing: "finishing", target_pct: 1.4 });
  assert.deepEqual(r2.warnings, ["finishing_only", "smoked_strong"]);
});

test("validation", () => {
  assert.throws(() => planSalt({ dish: "pizza", weight_g: 100, salt_type: "fine_table", timing: "start", target_pct: 0 }));
  assert.throws(() => planSalt({ dish: "soup", weight_g: 0, salt_type: "fine_table", timing: "start", target_pct: 0 }));
  assert.throws(() => planSalt({ dish: "soup", weight_g: 100, salt_type: "fine_table", timing: "start", target_pct: 9 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
