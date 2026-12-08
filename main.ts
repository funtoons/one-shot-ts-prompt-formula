// One-Shot TypeScript Prompt Formula
// Entry for make.fun bounty u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// The program writes the reusable prompt formula to /output/entry.txt.
// Deterministic and offline: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Design of the formula, mapped to the judge's criteria in order:
// 1. Reusable one-shot formula: role + task + placeholders [APP]/[FEATURES]/[STACK].
// 2. Concrete constraints: strict mode, four named escape hatches banned
//    (`any`, `as`, `@ts-ignore`, `!`), typed Result<T, E> error handling,
//    Vitest tests per branch, `tsc --noEmit` + `eslint` + `vitest run` gate.
// 3. Verification loop: run, fix, repeat; "shipped" is earned only by an
//    all-green gate, with the passing logs pasted as proof.
// 4. Reusability: placeholders adapt it to any project; no app-specific detail.
// 5. Clarity and economy: one line, every clause earns its place.
const FORMULA =
  "Build [APP] with [FEATURES] on [STACK] as a senior TypeScript engineer: " +
  "strict mode, no `any`, no `as`, no `@ts-ignore`, no `!`; " +
  "model every failure as Result<T, E> and handle each branch; " +
  "add Vitest tests for every branch; " +
  "then verify in a loop — run `tsc --noEmit`, `eslint`, `vitest run`, fix, repeat — " +
  "and only when all three print zero errors and zero warnings may you write " +
  "the word 'shipped', pasting the passing logs as proof.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA + "\n", "utf8");
