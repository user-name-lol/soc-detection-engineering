# SOC Detection Engineering — Session Guide

A public, English-language SOC field guide. It covers eight sessions, team responsibilities, exact exercise steps, expected outputs, lab rules, a Sigma example, and reference links.

## Edit the page

- `src/data/sessions.ts` holds each session's purpose, roles, steps, and deliverable.
- `src/Home.tsx` holds the article layout and shared sections.
- `src/components/SessionCard.tsx` renders the session cards.
- `src/index.css` contains the responsive editorial styling.

## Preview and build

Install pnpm 10.18.0 and Node.js 22, then run:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Build the production site with `pnpm build`. GitHub Actions runs this build whenever a commit is pushed to `main` and deploys the output to GitHub Pages.

## Safety note

The Atomic Red Team references are for instructor-approved exercises in an isolated, authorized lab only. Do not run tests against production or systems outside the approved scope.
