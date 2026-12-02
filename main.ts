import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const INPUT = new URL("./entry.txt", import.meta.url);
const OUTPUT = "/output/entry.txt";

const AMOUNT = "1 lb (454 g)";
const INGREDIENTS = ["butter", "dark brown sugar", "eggs", "very ripe bananas", "flour"];

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

const recipe = readFileSync(INPUT, "utf8");

// Gate 1: UTF-8, 1-1000 chars.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  fail(`recipe must be 1-1000 chars, got ${chars}`);
}

// Gate 2: exactly five "1 lb (454 g)" amounts, one per ingredient.
const amountCount = recipe.split(AMOUNT).length - 1;
if (amountCount !== 5) {
  fail(`expected exactly 5 amounts of "${AMOUNT}", got ${amountCount}`);
}
for (const ingredient of INGREDIENTS) {
  const ok = recipe.split("\n").some(
    (line) => line.includes(AMOUNT) && line.toLowerCase().includes(ingredient),
  );
  if (!ok) {
    fail(`no line pairs "${AMOUNT}" with ingredient "${ingredient}"`);
  }
}

// Gate 3: exactly 2 variations, exactly 3 tips.
const variations = recipe.split("\n").filter((line) => line.startsWith("Variation ")).length;
if (variations !== 2) {
  fail(`expected exactly 2 variations, got ${variations}`);
}
const tips = recipe.split("\n").filter((line) => line.startsWith("Tip ")).length;
if (tips !== 3) {
  fail(`expected exactly 3 tips, got ${tips}`);
}

// Gate 4: baking temperature and baking time present.
if (!/bake at \d+°F/i.test(recipe)) {
  fail("baking temperature missing (expected e.g. 'Bake at 325°F')");
}
if (!/for \d+ minutes/i.test(recipe)) {
  fail("baking time missing (expected e.g. 'for 70 minutes')");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT, recipe, "utf8");
const written = readFileSync(OUTPUT, "utf8");
if (written !== recipe) {
  fail("/output/entry.txt does not match entry.txt after write");
}
console.log(`OK: wrote ${chars} chars to /output/entry.txt (verified)`);
