# BriefReady

Team Cybertrons · Round 2 · CodeEncoders Hackathon

BriefReady turns an English-language client request into an evidence-linked requirements review, editable brief, confirmed-deliverable checklist and prioritised clarification queue. It runs as a Next.js App Router application with a stateless Node.js route.

## Run locally

Use Node.js 22 and npm. From the project directory, run:

```sh
npm install
npm test
npm run typecheck
npm run build
npm start
```

Open http://localhost:3000. For development, use `npm run dev`. The engine and HTTP tests also run directly on Node.js without installing UI dependencies. Keep the generated package-lock.json with the project and use npm ci in subsequent clean builds.

## Working with a request

1. Paste the original request and select **Analyse request**.
2. Review the findings. **View source** highlights the exact phrase in context. Missing planning details have no source quotation.
3. Open **Questions**, paste the client's answer and apply it. The workspace replays the answers in order, updates the score and regenerates the brief. A tentative answer can produce a follow-up question.
4. Edit **Project brief** and copy it, export Markdown or print to PDF. When an analysis regenerates a manually edited brief, the previous edited draft is available below the editor. The checklist always comes from the analysis.
5. Download your work before refreshing or closing the tab. Changing the original text starts a new analysis and clarification chain when you select Analyse request.

## Privacy and operations

The browser sends request text and its clarification history to the same-origin Node.js route over a JSON POST. The application keeps this data in memory for the current interaction. Responses set Cache-Control to no-store. The code does not log request bodies, use analytics, call external AI services, or persist client data. The browser stores only the theme preference. Clipboard, downloaded documents and printed files are under the user's control. Use HTTPS for hosted deployments and configure any hosting observability or proxy logs to omit body capture.

## Verification

`npm test` runs the engine and HTTP suites. They exercise evidence offsets, ambiguity, exclusions, conflicting scope, clarifications, scoring, invalid bodies and size limits. `npm run typecheck` checks TypeScript components and route contracts. `npm run build` creates an optimised production bundle.

See [Architecture](docs/ARCHITECTURE.md), [Vercel deployment](docs/DEPLOYMENT.md) and [Credits](docs/CREDITS.md).
