# BriefReady

Team Cybertrons | CodeEncoders India 2026 | Round 3 - The Final Product

BriefReady converts English-language client messages into an evidence-linked, editable project brief for freelancers and small teams. It separates confirmed requirements, ambiguities and missing decisions instead of guessing what the client meant.

**Live product:** https://brief-ready-henna.vercel.app/

## Quick start

Requirements: Node.js 22.x and npm. The repository includes a lockfile; no environment variables, API keys or database setup are required.

```sh
git clone https://github.com/teamcybertrons/BriefReady.git
cd BriefReady
npm ci
npx playwright install chromium
npm test
npm run typecheck
npm run build
node scripts/run-eval.mjs
npm run test:e2e
npm start
```

> **Playwright prerequisite:** `npx playwright install chromium` downloads the Chromium binary needed by `npm run test:e2e`. On minimal Linux containers, pass `--with-deps` (`npx playwright install --with-deps chromium`).

Open http://localhost:3000. For development, use `npm run dev`.

## Judge walkthrough

1. Click **Try Interactive Demo** for a guided 7-step tour powered by the live engine (Client request → Analysis → Clarification → Baseline → Scope change → Revision request → Fresh approval). Demo state stays isolated from your own work; press `Escape` to close at any time.
2. Paste a request or load one of 24 demo messages; select **Analyse request**.
3. Review readiness, Confirmed, Unclear and Missing findings. Use the filters and **View source** to inspect evidence.
4. Open **Questions** and record explicit clarification answers (including natural-language confirmations such as `"The final total budget is INR 40,000."` or `"The final delivery deadline is Monday, 21 December 2026."`). The review and brief regenerate without locking the screen behind a full-screen loader; ambiguous answers may prompt a follow-up question.
5. Review the confirmed-only **Checklist** and editable **Project brief**. Copy the brief, download Markdown, or open the browser print dialog to save a PDF (print styles hide overlays/dialogs and enforce readable black-on-white output).
6. In **Version history**, save a version as a baseline. In **Scope changes**, choose Auto-detect, Partial client update or Complete revised brief. Compare additions, modifications, removals and unchanged decisions with their evidence; removing a feature from a compound list preserves sibling deliverables and flags dependent constraints for review.
7. In **Client review**, approve confirmed items, request revisions and resolve feedback via the inline requirement editor (unchanged edits are rejected and resolved items return to Pending Review for fresh approval). Final approval is blocked by open clarifications, revision requests, or pending re-approval—including through bulk **Approve all pending**. Approve the brief to save an approved version snapshot.
8. View or restore historical versions. Theme, sound preference and saved review/version state are browser-local; the current workspace uses session storage.

## Three delivered Round 2 commitments

1. **Evidence-backed clarification & conflict detection** — deterministic source offsets, contradiction detection for incompatible budgets/deadlines, duplicate normalization before readiness scoring, natural-language confirmation handling, and dependent-constraint flagging when features are removed.
2. **Scope change detection & version tracking** — immutable snapshots, baseline selection, auto-detect / partial-update / complete-brief comparison modes, compound-deliverable splitting, and side-by-side Added / Modified / Removed / Unchanged diffs.
3. **Client review & approval workflow** — dedicated **Client review** tab, Draft / In Review / Changes Requested / Approved states, inline revision correction with reanalysis, strict approval gating against bypass, and honest **Local session approval** disclosure.

## Implementation

Next.js 16 App Router (Turbopack), React 19, TypeScript, Node.js (`engines.node: 22.x`), Tailwind CSS, Framer Motion, Lucide, Manrope and OpenType.js. The browser sends JSON to the same-origin `POST /api/analyse` API. The deterministic lexical engine preserves source offsets, detects conflict and tentative phrasing, deduplicates equivalent findings and replays clarifications. The scope and approval modules manage baseline comparisons and review transitions. No external AI model runs at runtime.

Readiness is the rounded proportion of confirmed findings among all unique findings (including gaps); it is not a feasibility estimate or a guarantee of success.

## Privacy and limitations

The server processes requests without an application database and returns `no-store` responses. Workspace state is in `sessionStorage`; saved versions, review records, theme and sound preferences use `localStorage`. This is local single-browser review, not remote client collaboration. Data is not synchronized across devices. Avoid sharing confidential requests on a shared browser and review hosting log settings. The opening intro (`components/ui/handwriting-svg.tsx`) fetches a `.ttf` font from `cdn.21st.dev` with an SVG text fallback when offline; there are no analytics requests. Rules support English and may miss nuanced, domain-specific or indirect wording; human review is required.

## Verification

- `npm test` runs 7 test files (`analysis.test.mjs`, `http.test.mjs`, `scope-versioning.test.mjs`, `review-workflow.test.mjs`, `round3-defects.test.mjs`, `demo-and-audit.test.mjs`, `adversarial-audit.test.mjs`): **152 / 152 passed** (including 50+ adversarial scenarios).
- `node scripts/run-eval.mjs` evaluates an independent 32-message labelled dataset ([tests/eval-dataset.json](tests/eval-dataset.json)): **32 / 32 passed (100.0%)**.
- `npm run test:e2e` runs Playwright Chromium end-to-end tests ([e2e/briefready.spec.ts](e2e/briefready.spec.ts)) with `@axe-core/playwright` accessibility checks and `pdfjs-dist` rendered-PDF text/pagination checks: **8 / 8 passed (17.5s)** covering all 24 requested browser scenarios, successive partial updates, structured brief sync, P0 clarification deadlock, comma-less compound preservation, and dependent 8→99 page QA clarification.
- CI workflow configured in [.github/workflows/ci.yml](.github/workflows/ci.yml) on Node.js 22.
- `npm run typecheck` checks TypeScript types with zero errors.
- `npm run build` creates the Next.js 16.5.1 production bundle cleanly.
- **Notes / Remaining limitations**: Local environment ran Node `v26.13.1` (`package.json` declares `engines.node: "22.x"`). No ESLint `lint` script is configured in `package.json`. Persistence remains browser-local (`sessionStorage` + `localStorage`) with no remote database or shareable external client portal.

## Final rubric alignment (100 points)

| Category | Max | Evidence in repository |
| --- | --- | --- |
| Product completeness | 25 | Full request → analysis → clarification → editable brief → checklist → Markdown/print PDF → versioning → client review workflow + guided 7-step interactive demo. |
| Three promised improvements | 20 | Evidence-linked conflict/clarification engine, scope change & version tracking (`lib/versions.mjs`), and client review & approval workflow (`lib/review.mjs`). |
| Reliability | 20 | 152/152 automated unit/integration/adversarial tests, 32/32 (100%) independent eval dataset, 8/8 Playwright E2E + axe-core + PDF tests, immutable origin evidence + offset validation, budget interval conflict detection, dependent quantity/payment detection, comma-less compound splitting, pronoun replacement & double-negation retention, CI workflow. |
| Usability and real-world fit | 20 | Responsive layout, `Escape` and `aria-current="step"` support in demo modal, `Next:` workflow guidance, reduced-motion respect, print CSS, local sound toggle, honest local-only disclosure. |
| Documentation and roadmap | 15 | Updated `README.md`, `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/CREDITS.md`, `THIRD_PARTY_NOTICES.md`, known limitations, and prioritized roadmap. |

## Roadmap

1. **P1** — Server-backed project persistence with shareable, authenticated external client review links.
2. **P1** — Multi-browser E2E matrix (Firefox and WebKit in addition to Chromium) and CI workflow automation.
3. **P2** — Add ESLint configuration and a `lint` script to CI and `package.json`.
4. **P2** — Multilingual client-request analysis beyond English.

## AI development tool disclosures

BriefReady was built with AI coding assistance (OpenAI Codex, plus subsequent Round 3 reliability, UX and documentation iterations); runtime analysis is strictly deterministic with zero external AI model calls. See [Architecture](docs/ARCHITECTURE.md), [Deployment](docs/DEPLOYMENT.md), [Credits](docs/CREDITS.md) and [Third-party notices](THIRD_PARTY_NOTICES.md).
