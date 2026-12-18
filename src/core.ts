// Salt and Seasoning Lab core: types, timing and the finishing pinch.
// Culinary seasoning aid only — no health advice.
export interface SaltInput {
  dish: string;
  weight_g: number;
  salt_type: string;
  timing: string;
  target_pct: number;
}

export interface SaltResult {
  dish: string;
  salt_type: string;
  pct_used: number;
  salt_g: number;
  teaspoons: number;
  tablespoons: number;
  early_g: number;
  finishing_g: number;
  pinches: number;
  warnings: string[];
}

// Default salt target as % of dish (or pasta-water) weight.
const DISH_PCT: Record<string, number> = {
  pasta_water: 1.0, soup: 0.8, sauce: 0.9, meat: 1.1,
  vegetables: 0.7, dough: 2.0, salad: 0.5, eggs: 0.6,
};
// Grams per teaspoon: crystal shape changes density a lot.
const DENSITY_G_TSP: Record<string, number> = {
  fine_table: 6.0, kosher_flake: 3.0, coarse_sea: 5.0,
  flaky_finishing: 1.8, smoked: 4.5, fleur_de_sel: 2.2,
};
// Share of the salt that goes in early, by timing choice.
const EARLY_SHARE: Record<string, number> = {
  start: 0.8, middle: 0.6, end: 0.3, finishing: 0.0,
};

export function demoInput(): SaltInput {
  return { dish: "pasta_water", weight_g: 4000, salt_type: "fine_table", timing: "start", target_pct: 0 };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;
const round2 = (v: number): number => Math.round(v * 100) / 100;

export function planSalt(input: SaltInput): SaltResult {
  if (!(input.dish in DISH_PCT)) throw new Error(`unknown dish "${input.dish}"`);
  if (!(input.salt_type in DENSITY_G_TSP)) throw new Error(`unknown salt_type "${input.salt_type}"`);
  if (!(input.timing in EARLY_SHARE)) throw new Error(`unknown timing "${input.timing}"`);
  if (!(input.weight_g > 0) || input.weight_g > 100000) throw new Error("weight_g must be between 1 and 100000");
  const pct = input.target_pct > 0 ? input.target_pct : DISH_PCT[input.dish];
  if (pct > 5) throw new Error("target_pct must be at most 5");
  const saltG = input.weight_g * pct / 100;
  const tsp = saltG / DENSITY_G_TSP[input.salt_type];
  const early = saltG * EARLY_SHARE[input.timing];
  const warnings: string[] = [];
  if ((input.salt_type === "flaky_finishing" || input.salt_type === "fleur_de_sel") &&
      (input.timing === "start" || input.timing === "middle")) warnings.push("flaky_early");
  if (input.dish === "dough" && pct > 2.2) warnings.push("dough_high");
  if (input.dish === "pasta_water" && pct < 0.8) warnings.push("pasta_under");
  if (input.timing === "finishing" && (input.dish === "meat" || input.dish === "soup")) warnings.push("finishing_only");
  if (input.salt_type === "smoked" && pct > 1) warnings.push("smoked_strong");
  return {
    dish: input.dish,
    salt_type: input.salt_type,
    pct_used: round2(pct),
    salt_g: round1(saltG),
    teaspoons: round1(tsp),
    tablespoons: round2(tsp / 3),
    early_g: round1(early),
    finishing_g: round1(saltG - early),
    pinches: Math.round(saltG / 0.4),
    warnings,
  };
}
