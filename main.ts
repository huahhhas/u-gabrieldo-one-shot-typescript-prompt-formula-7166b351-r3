// One-Shot TypeScript Prompt Formula (R2) — make.fun bounty entry.
// Writes the reusable prompt formula to /output/entry.txt.
// Runs on plain Node 22+ (TypeScript type-stripping), no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `CONTRACT — restate before coding: APP [one line: what it does], STACK [TypeScript strict + runtime], COMMANDS [build/test/lint]. Ambiguous spec? State your assumption in the proof — never guess silently.
BUILD IT LIKE PRODUCTION: strict types, no \`any\` / \`as\` / \`!\` / ts-ignore — fix the type, don't escape it. Validate at every boundary; typed errors only, no swallowed promises, no silent catch. Small pure functions, named constants, no globals.
NEVER: edit a test to make it pass; lower a gate to make it green; leave a TODO; ship dead code.
VERIFY — loop until green: \`tsc --noEmit\`, lint, tests, then run the app end-to-end as a user would. Then break one input on purpose: the test must go red, then green.
PROOF before "shipped": paste gate outputs + the red→green run + this checklist: [ ] types strict [ ] errors typed [ ] tests pass [ ] no TODOs [ ] assumptions listed.
VARIANTS: [FAST: happy path + 1 failure test] [HARD: 100% branch coverage, zero warnings].`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
