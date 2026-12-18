# Architecture

## Request flow

The App Router serves the workspace. A client component owns the original text, clarification history, editable brief and checklist state. It sends the current inputs to POST /api/analyse. The Node.js route validates transport and body limits, runs the deterministic engine and returns a fresh result. Each operation can be retried with the same payload. There is no shared user state or database.

| Component | Responsibility |
| --- | --- |
| app/api/analyse/route.ts | Node.js route entry point |
| lib/http.mjs | Streaming byte limit, origin checks, JSON parsing, status codes and cache headers |
| lib/engine.mjs | Input validation, exact offsets, classification, conflict detection, gaps, answer replay, score and brief |
| lib/engine.d.mts | Typed interface consumed by React |
| components/Workspace.tsx | Request editor, theme, findings, source highlights, questions, checklist and export |
| app/globals.css | Responsive layout, refractive glass artwork, accessible focus and print styles |

## Evidence and scope

The engine segments requests on sentence endings, newlines, semicolons and selected mixed-modality conjunctions. Each quote retains a source document key and start-inclusive, end-exclusive UTF-16 positions. Every checklist entry is copied from a confirmed deliverable. Explicit exclusions and planning constraints stay in separate sections. Missing information is an editorial prompt with no fabricated quotation.

Tentative phrases, vague terms and context without a delivery instruction prompt clarification. Overlap between an exclusion and a deliverable can flag a conflict. This is conservative lexical matching. Indirect commitments, unfamiliar phrasing, sarcasm, complex negation, dates and domain-specific terminology can require human review. For best results, record one decision per sentence and use explicit delivery verbs.

The engine checks for scope, audience, delivery timing and acceptance criteria. These are planning questions rather than inferred obligations. A client response replaces its targeted unresolved finding and is classified independently. Original request text and all reply documents remain available in the current analysis payload. High-priority scope and ambiguity questions precede medium-priority planning gaps.

## Readiness

Readiness equals round(100 × confirmed findings / all findings). The numerator includes confirmed deliverables, constraints and exclusions. The denominator also includes unclear statements and outstanding planning gaps. Checklist completion and manual edits do not change the score. It measures the proportion of resolved evidence, not cost, feasibility or probability of project success.

## API contract

Send Content-Type application/json. The body has a request string and an optional ordered answers array of objects with target and text. Each target is an open question ID from the preceding analysis. Success returns findings, source documents, checklist, questions, brief, counts and score. Failures have an error string. Responses use 400 for malformed transport, 403 for a mismatched browser origin, 413 for an oversized body, 415 for an unsupported media type and 422 for an invalid request or answer.

Limits are 192 KiB per encoded body, 16,000 UTF-16 units per request, 1,000 per answer, 80 answers, 200 statements per source and 300 combined active statements. The UI serialises submissions and rejects stale clarification attempts after source edits. Source content is rendered as escaped React text. The application has no external font, image or analytics requests.

## Round 3: scope, versioning and review

| Module | Responsibility |
| --- | --- |
| lib/versions.mjs | Save immutable snapshots and choose baselines |
| lib/review.mjs | Item review states, final approval gates, revision feedback and re-approval after edits |
| lib/engine.mjs | Contextual reconciliation, scope comparison, partial-update merge, duplicate normalization and conflict resolution |
| lib/sounds.ts | Local UI sound feedback and preference |
| components/Workspace.tsx | Review and diff controls, local persistence and loading states |

A partial client update merges with the baseline; omitted requirements are retained unless withdrawn or replaced. A complete revised brief is compared against the baseline as a replacement. The comparison distinguishes added, modified, removed and unchanged findings; tentative changes are not promoted to confirmed commitments.

The approval lifecycle is Draft / In Review -> Changes Requested -> Pending Review -> In Review -> Approved. Final approval is gated on no open clarifications or outstanding review blockers. Resolving a revision does not restore prior approval; the affected item needs fresh approval. Approved snapshots remain history.

The server is stateless. Browser sessionStorage holds the active request, answers, result, draft and checklist. localStorage holds saved versions and baseline, review records, theme and sound preference. There is no cross-browser or external client portal, database or runtime model.

Readiness is calculated after duplicate normalization; repetitions do not boost the confirmed count. Separate contradictory values remain evidence-linked and require resolution.
