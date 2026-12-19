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

Limits are 192 KiB per encoded body, 16,000 UTF-16 units per request, 1,000 per answer, 80 answers, 200 statements per source and 300 combined active statements. The UI serialises submissions and rejects stale clarification attempts after source edits. Source content is rendered as escaped React text. The opening intro (`components/ui/handwriting-svg.tsx`) fetches a `.ttf` font from `cdn.21st.dev` with an SVG text fallback when offline; there are no analytics requests.

## Round 3: scope, versioning and review

| Module | Responsibility |
| --- | --- |
| lib/versions.mjs | Save immutable snapshots and choose baselines |
| lib/review.mjs | Item review states, final approval gates, revision feedback and re-approval after edits |
| lib/engine.mjs | Contextual reconciliation, scope comparison, partial-update merge, compound-deliverable splitting, budget/date conflict detection, duplicate normalization |
| lib/sounds.ts | Local UI sound feedback and preference |
| components/Workspace.tsx | Review and diff controls, requirement-editing revision resolution, next-step guidance, inline clarification loading and local persistence |
| components/InteractiveDemoModal.tsx | Isolated guided 7-step interactive demo powered by the live deterministic engine |

### Defect fixes implemented

- **Contradictory budget detection**: `quantity()` parses currency prefixes/suffixes (`INR`, `Rs.`, `₹`, `USD`, `$`, `EUR`, `€`, `GBP`, `£`), Indian and standard comma grouping, `k` suffixes, and multi-word natural-language confirmation modifiers (`"The final total budget is INR 40,000."`) while distinguishing ranges, scoped costs (`design budget` vs. `hosting budget`), and explicit corrections (`Actually, budget is ...`). Incompatible budgets for the same scope are marked `Unclear`, linked with both sources, and block final approval until resolved.
- **Partial scope cancellation & dependent constraints**: `splitCompoundItems()` splits comma/and-separated deliverable lists while preserving exact UTF-16 spans, and `termsMatchExclusion()` prevents destructive single-word overlap matching. Cancelling `"Stripe payments"` removes only that item and preserves sibling deliverables as `Unchanged`. `dependentConstraintMatch()` checks remaining acceptance criteria, constraints, and dependent deliverables for both direct non-generic term overlap and domain-coupled concepts (such as `Stripe` / `payment` / `checkout` / `billing` or `authentication` / `login` / `password`) in both `mergeIncrementalUpdate()` and single-pass `analyse()`, marking affected items `Unclear`, asking whether an alternative method (e.g., alternative payment method) is needed, blocking final approval until resolved, and preserving unrelated requirements and historical approved versions.
- **Contextual deadline reconciliation**: `followUpAlternative()` recognizes `"Also Monday works too."`, `collapseWeekdayDatePairs()` normalizes weekday-plus-date forms (`"The final delivery deadline is Monday, 21 December 2026."`) into a single deadline reference, `settledDate` handles natural confirmations (`"Yes, Monday."`), and conflict resolution retires all superseded dates into `relatedSources` while keeping independent milestone dates separate.
- **Loading overlay lifecycle & approval gating**: `fullBusy` separates full-screen analysis loading from inline clarification updates, clears cleanly on result render and via a `1500ms` safety timeout after navigation, and scopes scroll-locking strictly to `fullBusy`. `approveAllPending()` skips items with `needsReapproval`, and both `getReviewSummary()` and `approveBrief()` enforce `pendingCount === 0 && revisionCount === 0 && needsReapprovalCount === 0 && approvedCount === reviewableItems.length`.
- **Revision resolution editing workflow**: Resolving a revision request in **Client review** opens an inline editor that rejects unchanged text, reanalyses the corrected requirement via `POST /api/analyse`, returns it to Pending Review requiring fresh approval, and preserves all historical approved versions.
- **Guided interactive demo & print polish**: `components/InteractiveDemoModal.tsx` caches live-engine step outputs with `useMemo`, handles `Escape` dismissal, marks active steps with `aria-current="step"`, and stays completely isolated from user `localStorage`/`sessionStorage`. `@media print` in `app/globals.css` hides overlays/dialogs and enforces readable black-on-white wrapped output.

A partial client update merges with the baseline; omitted requirements are retained unless withdrawn or replaced. A complete revised brief is compared against the baseline as a replacement. The comparison distinguishes added, modified, removed and unchanged findings; tentative changes are not promoted to confirmed commitments.

The approval lifecycle is `Approved → Changes Requested → Corrected / Withdrawn → Pending Review → Approved` (with `Draft` and `In Review` prior to first approval). Final approval is gated on zero open clarifications, zero unresolved revision requests, zero items requiring re-approval, and zero unsynchronised manual brief edits (`hasManualBriefDrift`). `applyItemDecision()` rejects direct `revision_requested → approved` transitions and requires either a wording change or an explicit recorded `withdrawalReason`; `approveAllPendingReviews()` skips both `revision_requested` and `needsReapproval` items. Approved snapshots remain immutable in history.

### Additional P0/P1 root-cause fixes

- **Canonical state & successive scope updates**: Partial updates in `components/Workspace.tsx` merge against the latest working `result` (falling back to `baselineVersion.result`) via `mergeIncrementalUpdate()`, keeping `baselineVersion` immutable for `compareAnalyses()` while preserving earlier additions, cancellations, budget changes, and clarifications across successive updates. `mergeIncrementalUpdate()` rebuilds `mergedDocuments.request` from surviving canonical items (with matching `s-{start}-{end}` IDs for open questions) while keeping `baseline` and `baseline-reply-*` source offsets intact.
- **Structured Markdown brief sync**: `parseStructuredBrief()`, `prepareSyncedBriefAnalysis()`, and `mergeSyncedBrief()` parse edited Markdown briefs while ignoring headings, `Readiness:` lines, `None identified.` placeholders, and `## Missing information` prompts. Unchanged items retain their exact IDs, sources, classifications, and approval status; only genuinely modified/added lines are re-analysed and require fresh approval.
- **Alternative payment acceptance criteria**: Resolving a dependent payment clarification with a concrete confirmation (such as `"Cash on delivery"`) updates and preserves the existing acceptance criterion as a confirmed `Constraint` rather than converting it into a `Deliverable` or triggering a missing-acceptance-criteria gap.
- **Consistent comparison decomposition**: `compareAnalyses()` applies `decomposeAndDeduplicate()` to both baseline and updated findings, consolidating compound and individual duplicates while preserving `relatedSources` so identical analyses always produce `0` additions, `0` modifications, and `0` removals.
- **Natural audience & milestone classification**: `gaps` recognizes `"for <audience>"` descriptions (e.g., `"Build an ecommerce website for retail customers."`), and `classify()` classifies milestone-date notes (`"Design review: Friday."`, `"QA sign-off: Thursday."`) as `Constraint` rather than `Deliverable`.

The server is stateless. Browser sessionStorage holds the active request, answers, result, draft and checklist. localStorage holds saved versions and baseline, review records, theme and sound preference. There is no cross-browser or external client portal, database or runtime model.

Readiness is calculated after duplicate normalization; repetitions do not boost the confirmed count. Separate contradictory values remain evidence-linked and require resolution.
