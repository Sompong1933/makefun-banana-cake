// make.fun bounty: u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// "One Pound, One Perfect Banana Cake" — entry writer: validates entry.txt
// against the brief gates and writes it to /output/entry.txt.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const recipe = readFileSync(join(here, "entry.txt"), "utf8");

// Gate: UTF-8 text, 1–1000 characters, not only whitespace.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry length ${chars} chars is outside the 1–1000 gate`);
}
if (!recipe.trim()) {
  throw new Error("entry is whitespace-only");
}

// Brief: all five 1-lb ingredients, each with lb AND gram amounts.
// Each ingredient must appear in a sentence carrying a "1 lb (454 g)" amount.
const needed = ["butter", "sugar", "eggs", "bananas", "flour"];
const sentences = recipe.split(/(?<=[.!?])\s+/);
for (const ing of needed) {
  const ok = sentences.some((s) => /1 lb \(454 g\)/.test(s) && s.toLowerCase().includes(ing));
  if (!ok) throw new Error(`ingredient ${ing} lacks a 1 lb (454 g) amount`);
}
const lbAmounts = (recipe.match(/1 lb \(454 g\)/g) || []).length;
if (lbAmounts < 5) {
  throw new Error(`five-pound check failed: expected 5 one-pound amounts, found ${lbAmounts}`);
}

// Brief: exactly 2 variations and exactly 3 fail-proof tips.
const variations = (recipe.match(/Variation \d/g) || []).length;
const tips = (recipe.match(/Tip \d/g) || []).length;
if (variations !== 2) throw new Error(`expected 2 variations, found ${variations}`);
if (tips !== 3) throw new Error(`expected 3 tips, found ${tips}`);

// Brief: mixing + baking steps with times and temperatures.
if (!/325°F \(165°C\)/.test(recipe) || !/60–70 minutes/.test(recipe)) {
  throw new Error("missing baking temperature or time");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(recipe)} bytes)`);
