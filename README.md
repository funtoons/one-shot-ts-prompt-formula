# one-shot-ts-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/funtoons/one-shot-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/funtoons/one-shot-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes out a reusable one-shot TypeScript prompt formula: the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. It sets the agent's role, names concrete non-negotiable constraints (strict typing with no escape hatches, typed error handling, tests, a clean build and lint gate), defines a verification loop with proof before the word "shipped" is earned, and stays adaptable across projects through `[APP]`, `[FEATURES]` and `[STACK]` placeholders.

## Run it

```sh
node main.ts
```

This writes the formula to `/output/entry.txt` (Node 22.18 or later runs the TypeScript directly, no install needed).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
