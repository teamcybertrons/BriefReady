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
npm test
npm run typecheck
npm run build
npm start
```

Open http://localhost:3000. For development, use `npm run dev`.

## Judge walkthrough

1. Paste a request or load one of 24 demo messages; select **Analyse request**.
2. Review readiness, Confirmed, Unclear and Missing findings. Use the filters and **View source** to inspect evidence.
3. Open **Questions** and record explicit clarification answers. The review and brief regenerate; ambiguous answers may need another question.
4. Review the confirmed-only **Checklist** and editable **Project brief**. Copy the brief, download Markdown, or open the browser print dialog to save a PDF.
5. In **Version history**, save a version as a baseline. In **Scope changes**, choose Auto-detect, Partial client update or Complete revised brief. Compare additions, modifications, removals and unchanged decisions with their evidence.
6. In **Client review**, approve confirmed items, request revisions and resolve feedback. A resolved revision returns to pending review; final approval is blocked by open clarifications or required re-approval. Approve the brief to save an approved version.
7. View or restore historical versions. Theme, sound preference and saved review/version state are browser-local; the current workspace uses session storage.

## Implementation

Next.js App Router, React 19, TypeScript, Node.js 22, Tailwind CSS, Framer Motion, Lucide, Manrope and OpenType.js. The browser sends JSON to the same-origin POST /api/analyse API. The deterministic lexical engine preserves source offsets, detects conflict and tentative phrasing, deduplicates equivalent findings and replays clarifications. The scope and approval modules manage baseline comparisons and review transitions. No external AI model runs at runtime.

Readiness is the rounded proportion of confirmed findings among all unique findings (including gaps); it is not a feasibility estimate or a guarantee of success.

## Privacy and limitations

The server processes requests without an application database and returns no-store responses. Workspace state is in sessionStorage; saved versions, review records, theme and sound preferences use localStorage. This is local single-browser review, not remote client collaboration. Data is not synchronized across devices. Avoid sharing confidential requests on a shared browser and review hosting log settings. Rules support English and may miss nuanced, domain-specific or indirect wording; human review is required.

## Verification

`npm test` runs analysis, HTTP, scope/versioning, approval/review and Round 3 defect regression suites (**69 / 69 passed**). `node scripts/run-eval.mjs` evaluates an independent 32-message labelled dataset ([tests/eval-dataset.json](tests/eval-dataset.json)): **31 / 32 passed (96.9%)** — 1 genuine miss (`eval-07`: `"Design review: Friday. Launch date is Monday."`, where `"Design review:"` matched the leading `design` delivery verb instead of a milestone constraint). `npm run typecheck` checks types. `npm run build` creates the production bundle. There is no dedicated lint script in the current `package.json`.

## Roadmap

- Server-backed project persistence with shareable, authenticated external client review links.
- Improved milestone-noun vs. delivery-verb disambiguation (e.g., `"Design review: Friday"`).
- Multilingual client-request analysis beyond English.
- Automated Playwright end-to-end tests covering mobile/tablet/desktop viewports, Markdown export, and rendered PDF print output.

See [Architecture](docs/ARCHITECTURE.md), [Deployment](docs/DEPLOYMENT.md), [Credits](docs/CREDITS.md) and [Third-party notices](THIRD_PARTY_NOTICES.md). AI coding assistance and reused components are disclosed in the credits.
