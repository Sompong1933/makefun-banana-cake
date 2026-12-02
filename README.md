# One Pound, One Perfect Banana Cake

Entry for the make.fun bounty "One Pound, One Perfect Banana Cake"
(`u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`).

A banana pound cake built on exactly one pound each of five ingredients —
butter (browned), dark brown sugar, eggs, very ripe bananas, and flour —
with green cardamom and a spoonful of dark rum, plus two variations and
three tips.

## Run

```sh
node main.ts
```

`main.ts` reads `entry.txt`, validates the bounty gates (1–1000 chars,
five `1 lb (454 g)` amounts, exactly 2 variations, exactly 3 tips, baking
temperature and time present), and writes the recipe byte-identical to
`output/entry.txt`. It exits with an error if any gate fails.

Requires Node.js 22+, no dependencies.
