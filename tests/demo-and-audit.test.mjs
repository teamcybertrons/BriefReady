import test from "node:test";
import assert from "node:assert/strict";
import { analyse, compareAnalyses, mergeIncrementalUpdate, InputError } from "../lib/engine.mjs";
import { handleAnalysis } from "../lib/http.mjs";
import { createVersion, parseVersionStore, VERSIONS_STORAGE_KEY } from "../lib/versions.mjs";
import { applyItemDecision, approveBrief, getReviewSummary, parseReviewStore, reconcileItemReviews, REVIEW_STORAGE_KEY } from "../lib/review.mjs";

test("all 7 interactive demo steps execute cleanly on the live engine without mutating storage keys", () => {
  const DEMO_REQUEST =
    "Build a 5-page website. Include product catalog, shopping cart, Stripe payments and an admin dashboard. Budget is INR 20,000. Budget is INR 40,000. Delivery deadline: Friday. Also Monday works too. Target audience is small shop owners. Acceptance criteria: all pages pass QA. The client will supply copy and images.";

  // Step 1 & 2: Client request -> Analysis
  const initial = analyse({ request: DEMO_REQUEST, answers: [] });
  assert.ok(initial.questions.length >= 2, "Demo should surface budget & deadline conflicts");

  // Step 3: Clarification
  const budgetQ = initial.questions.find(q => /budget/i.test(q.question || ""));
  const dateQ = initial.questions.find(q => /deadline|launch/i.test(q.question || ""));
  assert.ok(budgetQ && dateQ);
  const demoAnswers = [
    { target: budgetQ.id, text: "Budget is INR 40,000." },
    { target: dateQ.id, text: "Yes, Monday." }
  ];
  const clarified = analyse({ request: DEMO_REQUEST, answers: demoAnswers });
  assert.equal(clarified.questions.length, 0);

  // Step 4: Baseline
  const baseline = createVersion({
    versions: [],
    baselineId: null,
    request: DEMO_REQUEST,
    answers: demoAnswers,
    result: clarified,
    brief: clarified.brief,
    checked: [],
    setAsBaseline: true,
    now: () => "2026-12-19T02:00:00.000Z"
  });
  assert.equal(baseline.ok, true);

  // Step 5: Scope change
  const merged = mergeIncrementalUpdate(clarified, analyse({ request: "Remove Stripe payments.", answers: [] }));
  const diff = compareAnalyses(clarified, merged);
  assert.equal(diff.counts.Removed, 1);
  assert.ok(merged.checklist.some(f => /product catalog/i.test(f.text)));
  assert.ok(merged.checklist.some(f => /shopping cart/i.test(f.text)));
  assert.ok(merged.checklist.some(f => /admin dashboard/i.test(f.text)));

  // Step 6: Revision request
  const reviewInit = reconcileItemReviews(merged.findings, {}).itemReviews;
  const target = merged.findings.find(f => /product catalog/i.test(f.text));
  const revReq = applyItemDecision({
    itemReviews: reviewInit,
    finding: target,
    decision: "revision_requested",
    feedback: "Specify product filter categories before sign-off.",
    approvalRecord: null
  });
  assert.equal(revReq.ok, true);
  const revSummary = getReviewSummary({
    result: merged,
    itemReviews: revReq.itemReviews,
    approvalRecord: null,
    currentFingerprint: "demo-merged",
    reviewStarted: true
  });
  assert.equal(revSummary.status, "Changes Requested");
  assert.equal(revSummary.canApprove, false);

  // Step 7: Fresh approval with preserved history
  const corrected = mergeIncrementalUpdate(
    merged,
    analyse({ request: "Include searchable product catalog with category filters.", answers: [] })
  );
  const correctedReviews = reconcileItemReviews(corrected.findings, revReq.itemReviews).itemReviews;
  const approvedAll = Object.fromEntries(
    Object.entries(correctedReviews).map(([k, v]) => [k, { ...v, decision: "approved", needsReapproval: false }])
  );
  const approved = approveBrief({
    versions: baseline.versions,
    baselineId: baseline.baselineId,
    request: corrected.documents.request,
    answers: [],
    result: corrected,
    brief: corrected.brief,
    checked: [],
    itemReviews: approvedAll,
    approvalRecord: null,
    now: () => "2026-12-19T02:05:00.000Z"
  });
  assert.equal(approved.ok, true);
  assert.equal(approved.versions.length, 2);
  assert.equal(VERSIONS_STORAGE_KEY, "briefready-versions-v1");
  assert.equal(REVIEW_STORAGE_KEY, "briefready-review-v1");
});

test("empty, punctuation-only, and oversized inputs fail cleanly via engine and HTTP API", async () => {
  for (const bad of ["", "  ", "...", "a".repeat(16001)]) {
    assert.throws(() => analyse({ request: bad }), InputError);
    const req = new Request("http://localhost:3000/api/analyse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ request: bad })
    });
    const res = await handleAnalysis(req);
    assert.equal(res.status, 422);
    const json = await res.json();
    assert.equal(typeof json.error, "string");
  }
});

test("Markdown export and refresh serialization preserve structure and corrupt storage degrades safely", () => {
  const res = analyse({ request: "Build a 5-page website. Launch date is May 1." });
  assert.match(res.brief, /^# Project brief\n/);
  assert.match(res.brief, /## Confirmed deliverables/);
  assert.match(res.brief, /## Needs clarification/);
  assert.match(res.brief, /## Missing information/);

  assert.deepEqual(parseVersionStore("not-json"), { versions: [], baselineId: null });
  assert.deepEqual(parseReviewStore("not-json"), { itemReviews: {}, approvalRecord: null, reviewStarted: false });
});
