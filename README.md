# payments-api

Node.js 20 TypeScript sample repository for the **GH-600 Module 1 Unified Example** (*Govern and Supervise an Autonomous Security Remediation PR in GitHub*).

## Prerequisites Checklist (Prerequisite 1)

- [x] Node.js 20 TypeScript project scaffolded (`package.json`, `src/`, `tests/`)
- [ ] Dependencies installed & `package-lock.json` generated (`npm install`)
- [ ] Local checks verified (`npm run lint` and `npm test -- --coverage`)
- [ ] GitHub repository `payments-api` created and pushed with **GitHub Actions enabled**

## Quickstart

```powershell
# 1. Install dependencies and generate package-lock.json
npm install

# 2. Verify lint and tests (with coverage output in coverage/)
npm run lint
npm test -- --coverage
```

## Project Layout

- `src/index.ts` — Entrypoint exporting payment payload utilities
- `src/utils/merge.ts` — Payload merge helper (target call-site for remediation exercise `#412`)
- `src/auth/verify.ts` — Auth boundary stub (protected path for `CODEOWNERS` exercise)
- `tests/merge.test.ts` — Unit tests verifying payload merging behavior
