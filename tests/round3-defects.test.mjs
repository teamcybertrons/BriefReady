import test from "node:test";
import assert from "node:assert/strict";
import { analyse, compareAnalyses, mergeIncrementalUpdate, mergeSyncedBrief, prepareSyncedBriefAnalysis, replaceRequirementById } from "../lib/engine.mjs";
import { applyItemDecision, approveAllPendingReviews, approveBrief, getReviewSummary, reconcileItemReviews } from "../lib/review.mjs";
import { computeVersionFingerprint, createVersion, parseVersionStore } from "../lib/versions.mjs";

test("P0-1: contradictory budgets (INR prefix, symbols, Indian commas, mixed currencies) block approval until resolved", () => {
  const cases = [
    ["Budget is INR 20,000. Budget is INR 40,000.", "Budget is INR 40,000."],
    ["Budget is Rs. 50,000. Budget is ₹80,000.", "Budget is ₹80,000."],
    ["Budget is $5,000. Budget is EUR 5,000.", "Budget is $5,000."],
    ["Budget is INR 1,00,000. Budget is INR 1,50,000.", "Budget is INR 1,50,000."]
  ];

  for (const [request, resolution] of cases) {
    const initial = analyse({ request, answers: [] });
    const budgetQuestion = initial.questions.find(q => /budget/i.test(q.question || ""));
    assert.ok(budgetQuestion, `Expected budget conflict question for: ${request}`);

    const budgetFindings = initial.findings.filter(f => /\bbudget\b/i.test(f.text) && f.source);
    assert.equal(budgetFindings.length, 2, `Expected 2 linked budget findings for: ${request}`);
    assert.ok(budgetFindings.every(f => f.status === "Unclear"), `Expected both budgets Unclear for: ${request}`);
    assert.ok(budgetFindings[0].relatedSources?.length >= 1, "Expected source evidence preserved");

    const revState = reconcileItemReviews(initial.findings, {}).itemReviews;
    const summary = getReviewSummary({
      result: initial,
      itemReviews: revState,
      approvalRecord: null,
      currentFingerprint: computeVersionFingerprint({ request, answers: [], brief: initial.brief })
    });
    assert.equal(summary.canApprove, false, "Final approval must be blocked on contradictory budget");

    const resolved = analyse({ request, answers: [{ target: budgetQuestion.id, text: resolution }] });
    const confirmedBudgets = resolved.findings.filter(f => f.status === "Confirmed" && /\bbudget\b/i.test(f.text));
    assert.equal(confirmedBudgets.length, 1, `Expected single confirmed budget after resolving: ${request}`);
    assert.equal(confirmedBudgets[0].text, resolution);
    assert.equal(confirmedBudgets[0].relatedSources.length, 2, "Both superseded budget quotes must remain linked");
  }
});

test("P0-1: budget ranges, separate scoped costs, and explicit corrections are not contradictions", () => {
  const range = analyse({ request: "Budget is INR 20,000 to INR 40,000." });
  assert.equal(range.questions.some(q => /Which budget/i.test(q.question || "")), false);

  const separate = analyse({ request: "Design budget is $2,000. Hosting budget is $500." });
  assert.equal(separate.questions.some(q => /Which budget/i.test(q.question || "")), false);
  assert.equal(separate.findings.filter(f => f.status === "Confirmed" && /\bbudget\b/i.test(f.text)).length, 2);

  const corrected = analyse({ request: "Budget is INR 20,000. Actually, budget is INR 40,000." });
  assert.equal(corrected.questions.some(q => /Which budget/i.test(q.question || "")), false);
  const finalBudgets = corrected.findings.filter(f => f.status === "Confirmed" && /\bbudget\b/i.test(f.text));
  assert.equal(finalBudgets.length, 1);
  assert.match(finalBudgets[0].text, /40,000/);
  assert.equal(finalBudgets[0].relatedSources.length, 1);
});

test("P0-2: partial scope cancellation removes only the cancelled feature from compound requirements", () => {
  const orig = analyse({
    request: "Include product catalog, shopping cart, Stripe payments and an admin dashboard."
  });
  const upd = analyse({ request: "Remove Stripe payments." });
  const merged = mergeIncrementalUpdate(orig, upd);

  assert.ok(merged.checklist.some(f => /product catalog/i.test(f.text)));
  assert.ok(merged.checklist.some(f => /shopping cart/i.test(f.text)));
  assert.ok(merged.checklist.some(f => /admin dashboard/i.test(f.text)));
  assert.equal(merged.checklist.some(f => /stripe payments/i.test(f.text)), false);

  const diff = compareAnalyses(orig, merged);
  assert.deepEqual(diff.counts, { Added: 0, Modified: 0, Removed: 1, Unchanged: 3 });
  const removed = diff.changes.find(c => c.changeType === "Removed");
  assert.match(removed.previous.text, /Stripe payments/i);
  assert.match(removed.updated.text, /Remove Stripe payments/i);
  assert.ok(removed.previous.source && removed.updated.source);

  // Non-destructive matching: unrelated feature sharing a generic word is preserved
  const genericOrig = analyse({ request: "Build a user analytics dashboard. Add a user export tool." });
  const genericUpd = analyse({ request: "Remove user export tool." });
  const genericMerged = mergeIncrementalUpdate(genericOrig, genericUpd);
  assert.ok(genericMerged.checklist.some(f => /analytics dashboard/i.test(f.text)));
  assert.equal(genericMerged.checklist.some(f => /export tool/i.test(f.text)), false);
});

test("P0-3: contextual deadline contradictions supersede obsolete dates while preserving independent milestones", () => {
  const request = "Build a website. Delivery deadline: Friday. Also Monday works too.";
  const initial = analyse({ request });
  const q = initial.questions.find(f => /Which delivery deadline/i.test(f.question || ""));
  assert.ok(q);
  assert.equal(initial.findings.filter(f => f.status === "Confirmed" && /Friday|Monday/i.test(f.text)).length, 0);

  const resolved = analyse({ request, answers: [{ target: q.id, text: "Yes, Monday." }] });
  const confirmedDates = resolved.findings.filter(f => f.status === "Confirmed" && /Friday|Monday/i.test(f.text));
  assert.equal(confirmedDates.length, 1);
  assert.equal(confirmedDates[0].text, "Delivery deadline: Monday.");
  assert.equal(confirmedDates[0].relatedSources.length, 2);

  // Independent milestone dates must not be treated as conflicts
  const independent = analyse({ request: "Design review: Friday. Launch date is Monday." });
  assert.equal(independent.questions.some(f => /Which .*deadline|Which launch/i.test(f.question || "")), false);
});

test("P1: revision correction, re-approval, historical version preservation, and duplicate prevention", () => {
  const request = "Build a 5-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 5 pages pass QA.";
  const base = analyse({ request });

  const v1 = approveBrief({
    versions: [],
    baselineId: null,
    request,
    answers: [],
    result: base,
    brief: base.brief,
    checked: [],
    itemReviews: reconcileItemReviews(base.findings, {}).itemReviews,
    approvalRecord: null,
    now: () => "2026-12-19T02:00:00.000Z"
  });
  assert.equal(v1.ok, true);

  // Request revision on deliverable
  const target = base.findings.find(f => f.kind === "Deliverable");
  const revReq = applyItemDecision({
    itemReviews: v1.itemReviews,
    finding: target,
    decision: "revision_requested",
    feedback: "Update website scope to 8 pages.",
    approvalRecord: v1.approvalRecord
  });
  assert.equal(revReq.ok, true);
  assert.equal(revReq.approvalRecord, null);

  // Apply corrected requirement and reconcile
  const merged = mergeIncrementalUpdate(base, analyse({ request: "Change the website to 8 pages." }));
  const reconciled = reconcileItemReviews(merged.findings, revReq.itemReviews);
  const afterSummary = getReviewSummary({
    result: merged,
    itemReviews: reconciled.itemReviews,
    approvalRecord: revReq.approvalRecord,
    currentFingerprint: computeVersionFingerprint({ request: merged.documents.request, answers: [], brief: merged.brief }),
    reviewStarted: true
  });
  assert.equal(afterSummary.status, "In Review");
  assert.notEqual(afterSummary.status, "Approved");

  // Re-approve and ensure historical v1 is preserved alongside v2
  const allApproved = Object.fromEntries(
    Object.entries(reconciled.itemReviews).map(([k, v]) => [k, { ...v, decision: "approved", needsReapproval: false }])
  );
  const v2 = approveBrief({
    versions: v1.versions,
    baselineId: v1.baselineId,
    request: merged.documents.request,
    answers: [],
    result: merged,
    brief: merged.brief,
    checked: [],
    itemReviews: allApproved,
    approvalRecord: null,
    now: () => "2026-12-19T02:10:00.000Z"
  });
  assert.equal(v2.ok, true);
  assert.equal(v2.versions.length, 2);
  assert.equal(v2.versions.find(v => v.version === 1).approvalStatus, "Approved");
  assert.equal(v2.versions.find(v => v.version === 2).approvalStatus, "Approved");

  // Duplicate version and refresh persistence
  const dupVer = createVersion({
    versions: v2.versions,
    baselineId: v2.baselineId,
    request: merged.documents.request,
    answers: [],
    result: merged,
    brief: merged.brief,
    checked: []
  });
  assert.equal(dupVer.ok, false);
  assert.equal(parseVersionStore(JSON.stringify({ versions: v2.versions, baselineId: v2.baselineId })).versions.length, 2);
});

test("Audit-2: natural-language budget confirmation 'The final total budget is INR 40,000.' is accepted", () => {
  const request = "Budget is INR 20,000. Budget is INR 40,000.";
  const initial = analyse({ request });
  const q = initial.questions.find(item => /budget/i.test(item.question || ""));
  assert.ok(q);

  const resolved = analyse({
    request,
    answers: [{ target: q.id, text: "The final total budget is INR 40,000." }]
  });
  const confirmed = resolved.findings.filter(f => f.status === "Confirmed" && /\bbudget\b/i.test(f.text));
  assert.equal(confirmed.length, 1);
  assert.equal(confirmed[0].text, "The final total budget is INR 40,000.");
  assert.equal(confirmed[0].relatedSources.length, 2);
});

test("Audit-3: natural-language deadline 'The final delivery deadline is Monday, 21 December 2026.' is normalized as a single date", () => {
  const request = "Build a website. Delivery deadline: Friday. Also Monday works too.";
  const initial = analyse({ request });
  const q = initial.questions.find(item => /deadline/i.test(item.question || ""));
  assert.ok(q);

  const resolved = analyse({
    request,
    answers: [{ target: q.id, text: "The final delivery deadline is Monday, 21 December 2026." }]
  });
  const confirmedDates = resolved.findings.filter(f => f.status === "Confirmed" && /deadline|Monday|December/i.test(f.text));
  assert.equal(confirmedDates.length, 1);
  assert.equal(confirmedDates[0].text, "The final delivery deadline is Monday, 21 December 2026.");
  assert.equal(confirmedDates[0].relatedSources.length, 2);

  // Contradictory weekday + date (21 Dec 2026 is Monday, not Tuesday) must be rejected
  assert.throws(() =>
    analyse({
      request,
      answers: [{ target: q.id, text: "The final delivery deadline is Tuesday, 21 December 2026." }]
    })
  );
});

test("Audit-4: removing a feature flags dependent acceptance criteria or constraints for human clarification", () => {
  const orig = analyse({
    request: "Include product catalog, shopping cart, Stripe payments and an admin dashboard. Acceptance criteria: Stripe payments pass sandbox tests."
  });
  const upd = analyse({ request: "Remove Stripe payments." });
  const merged = mergeIncrementalUpdate(orig, upd);

  assert.equal(merged.checklist.some(f => /stripe payments/i.test(f.text)), false);
  assert.ok(merged.checklist.some(f => /product catalog/i.test(f.text)));
  const dependent = merged.findings.find(f => /acceptance criteria/i.test(f.text));
  assert.ok(dependent, "Expected dependent acceptance criteria finding to remain visible");
  assert.equal(dependent.status, "Unclear");
  assert.ok(dependent.question, "Expected clarification question on dependent acceptance criteria");
  assert.ok(dependent.relatedSources?.length >= 1, "Expected cancellation source linked");

  const revState = reconcileItemReviews(merged.findings, {}).itemReviews;
  const summary = getReviewSummary({
    result: merged,
    itemReviews: revState,
    approvalRecord: null,
    currentFingerprint: computeVersionFingerprint({ request: merged.documents.request, answers: [], brief: merged.brief })
  });
  assert.equal(summary.canApprove, false, "Final approval must remain blocked while dependent constraint is Unclear");
});

test("Audit-5: overall Approve brief cannot bypass pending re-approval", () => {
  const request = "Build a 5-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 5 pages pass QA.";
  const base = analyse({ request });
  const reviews = reconcileItemReviews(base.findings, {}).itemReviews;
  const target = base.findings.find(f => f.kind === "Deliverable");
  reviews[target.id] = {
    ...reviews[target.id],
    decision: "pending",
    needsReapproval: true,
    updatedAt: "2026-12-19T02:00:00.000Z"
  };

  const summary = getReviewSummary({
    result: base,
    itemReviews: reviews,
    approvalRecord: null,
    currentFingerprint: computeVersionFingerprint({ request, answers: [], brief: base.brief }),
    reviewStarted: true
  });
  assert.equal(summary.canApprove, false);
  assert.equal(summary.needsReapprovalCount, 1);
  assert.notEqual(summary.status, "Approved");

  const attempt = approveBrief({
    versions: [],
    baselineId: null,
    request,
    answers: [],
    result: base,
    brief: base.brief,
    checked: [],
    itemReviews: reviews,
    approvalRecord: null
  });
  assert.equal(attempt.ok, false);
});

test("Scope-Dep-1: removing Stripe payments flags test checkout and payment acceptance criteria for alternative payment clarification", () => {
  const orig = analyse({
    request: "Include Stripe payments. Include a product catalog. Target audience is shoppers. Launch date is May 1. Acceptance criteria: Complete a test checkout and payment."
  });
  const upd = analyse({ request: "Remove Stripe payments." });
  const merged = mergeIncrementalUpdate(orig, upd);

  assert.equal(merged.checklist.some(f => /stripe payments/i.test(f.text)), false);
  assert.ok(merged.checklist.some(f => /product catalog/i.test(f.text)));
  const dep = merged.findings.find(f => /test checkout and payment/i.test(f.text));
  assert.ok(dep, "Dependent acceptance criteria must not be silently removed");
  assert.equal(dep.status, "Unclear");
  assert.match(dep.question || "", /alternative payment method/i);

  const revState = reconcileItemReviews(merged.findings, {}).itemReviews;
  const summary = getReviewSummary({
    result: merged,
    itemReviews: revState,
    approvalRecord: null,
    currentFingerprint: computeVersionFingerprint({ request: merged.documents.request, answers: [], brief: merged.brief })
  });
  assert.equal(summary.canApprove, false, "Final approval must be blocked while dependent payment criteria is Unclear");

  // Answering the dependent clarification question must resolve cleanly without error.
  const resolved = analyse({
    request: merged.documents.request,
    answers: [{ target: dep.id, text: "Acceptance criteria: Complete a test Razorpay checkout and payment." }]
  });
  assert.ok(resolved.findings.some(f => f.status === "Confirmed" && /razorpay checkout/i.test(f.text)));
  assert.equal(resolved.findings.some(f => f.status === "Unclear" && /test checkout and payment/i.test(f.text)), false);
});

test("Scope-Dep-2: single-pass analyse and non-payment dependency (auth/login) flag dependent acceptance criteria", () => {
  const singlePass = analyse({
    request: "Include Stripe payments. Acceptance criteria: Complete a test checkout and payment. Remove Stripe payments."
  });
  const depSingle = singlePass.findings.find(f => /test checkout and payment/i.test(f.text));
  assert.ok(depSingle);
  assert.equal(depSingle.status, "Unclear");
  assert.match(depSingle.question || "", /alternative payment method/i);

  const authOrig = analyse({
    request: "Include user authentication. Include a product catalog. Acceptance criteria: Verify login and password reset."
  });
  const authMerged = mergeIncrementalUpdate(authOrig, analyse({ request: "Remove user authentication." }));
  assert.ok(authMerged.checklist.some(f => /product catalog/i.test(f.text)));
  const authDep = authMerged.findings.find(f => /login and password reset/i.test(f.text));
  assert.ok(authDep);
  assert.equal(authDep.status, "Unclear");
  assert.ok(authDep.question);
});

test("Scope-Dep-3: resolving dependent payment clarification with cash on delivery preserves unrelated compound deliverables and baseline history", () => {
  const baseRequest =
    "Include product catalog, shopping cart, Stripe payments and an admin dashboard. " +
    "Target audience is online shoppers. Launch date is May 1. " +
    "Acceptance criteria: Complete a test checkout and payment.";
  const baseResult = analyse({ request: baseRequest });
  let reviewMap = reconcileItemReviews(baseResult.findings, {}).itemReviews;
  for (const id of Object.keys(reviewMap)) {
    reviewMap[id] = { ...reviewMap[id], decision: "approved", updatedAt: "2026-12-19T02:20:00.000Z" };
  }
  const approval = approveBrief({
    versions: [],
    baselineId: null,
    request: baseRequest,
    answers: [],
    result: baseResult,
    brief: baseResult.brief,
    checked: [],
    itemReviews: reviewMap,
    approvalRecord: null
  });
  assert.equal(approval.ok, true);
  const versions = approval.versions;
  const baselineVersion = versions[0];

  // Step 2: Apply "Remove Stripe payments." as a partial update.
  const partialUpdate = analyse({ request: "Remove Stripe payments." });
  const merged = mergeIncrementalUpdate(baselineVersion.result, partialUpdate);
  reviewMap = reconcileItemReviews(merged.findings, reviewMap).itemReviews;

  const dep = merged.findings.find(f => /test checkout and payment/i.test(f.text));
  assert.ok(dep);
  assert.equal(dep.status, "Unclear");

  // Step 3: Resolve the payment-related acceptance criterion with "Cash on delivery".
  const afterClarification = analyse({
    request: merged.documents.request,
    answers: [{ target: dep.id, text: "Cash on delivery" }]
  });
  reviewMap = reconcileItemReviews(afterClarification.findings, reviewMap).itemReviews;

  // All unrelated confirmed requirements must remain in checklist & brief.
  assert.ok(afterClarification.checklist.some(f => /product catalog/i.test(f.text)), "product catalog must be preserved");
  assert.ok(afterClarification.checklist.some(f => /shopping cart/i.test(f.text)), "shopping cart must be preserved");
  assert.ok(afterClarification.checklist.some(f => /admin dashboard/i.test(f.text)), "admin dashboard must be preserved");
  assert.match(afterClarification.brief, /product catalog/i);
  assert.match(afterClarification.brief, /shopping cart/i);
  assert.match(afterClarification.brief, /admin dashboard/i);

  // Stripe must stay excluded.
  assert.equal(afterClarification.checklist.some(f => /stripe/i.test(f.text)), false);
  assert.ok(afterClarification.findings.some(f => f.kind === "Exclusion" && /stripe/i.test(f.text)));

  // Cash on delivery is confirmed with preserved source evidence.
  const cod = afterClarification.findings.find(f => /cash on delivery/i.test(f.text));
  assert.ok(cod, "Cash on delivery should be recorded");
  assert.equal(cod.status, "Confirmed");
  assert.ok(cod.relatedSources?.length >= 1, "Expected preserved source evidence");

  // Baseline history remains intact.
  assert.equal(versions.length, 1);
  assert.equal(versions[0].approvalStatus, "Approved");
});

test("Audit-P0-1: resolved budget and deadline conflicts do not reappear after partial scope update and dependent clarification", () => {
  const raw =
    "Budget is INR 20,000. Budget is INR 40,000. Launch Friday or Monday. " +
    "Include product catalog, shopping cart, Stripe payments and an admin dashboard. " +
    "Target audience is shoppers. Acceptance criteria: Complete a test checkout and payment.";
  const initial = analyse({ request: raw });
  const budgetQ = initial.questions.find(q => /budget/i.test(q.question));
  const deadlineQ = initial.questions.find(q => /launch|date|deadline/i.test(q.question));
  assert.ok(budgetQ && deadlineQ);

  const resolvedBaseline = analyse({
    request: raw,
    answers: [
      { target: budgetQ.id, text: "The final total budget is INR 40,000." },
      { target: deadlineQ.id, text: "Monday" }
    ]
  });
  assert.equal(resolvedBaseline.questions.length, 0);

  const partial = mergeIncrementalUpdate(resolvedBaseline, analyse({ request: "Remove Stripe payments." }));
  const depQ = partial.questions.find(q => /alternative payment method/i.test(q.question));
  assert.ok(depQ);

  const finalState = analyse({
    request: partial.documents.request,
    answers: [{ target: depQ.id, text: "Cash on delivery" }]
  });
  assert.equal(finalState.questions.length, 0, "Previously resolved budget/deadline conflicts must not reappear");
  assert.ok(finalState.findings.some(f => f.status === "Confirmed" && /40,000/.test(f.text)));
  assert.ok(finalState.findings.some(f => f.status === "Confirmed" && /monday/i.test(f.text)));
  assert.ok(finalState.checklist.some(f => /product catalog/i.test(f.text)));
  assert.ok(finalState.checklist.some(f => /shopping cart/i.test(f.text)));
  assert.ok(finalState.checklist.some(f => /admin dashboard/i.test(f.text)));
  assert.equal(finalState.checklist.some(f => /stripe/i.test(f.text)), false);
  assert.ok(finalState.findings.some(f => f.status === "Confirmed" && /cash on delivery/i.test(f.text)));
});

test("Audit-P0-2: comparing identical compound + individual duplicate analysis produces zero additions, modifications, or removals", () => {
  const req = "Include product catalog, shopping cart, Stripe payments and an admin dashboard. Include product catalog.";
  const a = analyse({ request: req });
  const b = analyse({ request: req });
  const diff = compareAnalyses(a, b);
  assert.equal(diff.counts.Added, 0);
  assert.equal(diff.counts.Modified, 0);
  assert.equal(diff.counts.Removed, 0);
  assert.equal(diff.counts.Unchanged, 4);
});

test("Audit-P0-3: manual brief edits out of sync with structured requirements block approval", () => {
  const req = "Build an 8-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 8 pages pass QA.";
  const res = analyse({ request: req });
  let reviews = reconcileItemReviews(res.findings, {}).itemReviews;
  reviews = approveAllPendingReviews({ reviewableItems: res.findings.filter(f => f.kind !== "Gap"), itemReviews: reviews }).itemReviews;

  const tamperedBrief = res.brief.replace(/8-page/gi, "99-page");
  const summary = getReviewSummary({
    result: res,
    itemReviews: reviews,
    approvalRecord: null,
    currentFingerprint: computeVersionFingerprint({ request: req, answers: [], brief: tamperedBrief }),
    reviewStarted: true,
    brief: tamperedBrief
  });
  assert.equal(summary.hasManualBriefDrift, true);
  assert.equal(summary.canApprove, false);

  const attempt = approveBrief({
    versions: [],
    baselineId: null,
    request: req,
    answers: [],
    result: res,
    brief: tamperedBrief,
    checked: [],
    itemReviews: reviews,
    approvalRecord: null
  });
  assert.equal(attempt.ok, false);
});

test("Audit-P0-4: revision_requested cannot be approved directly or via bulk approve, and requires edit or explicit withdrawal", () => {
  const req = "Build a 5-page website. Target audience is shoppers. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA.";
  const res = analyse({ request: req });
  const item = res.findings.find(f => f.kind === "Deliverable");
  const rev = applyItemDecision({
    itemReviews: reconcileItemReviews(res.findings, {}).itemReviews,
    finding: item,
    decision: "revision_requested",
    feedback: "Clarify responsive breakpoints."
  });
  assert.equal(rev.ok, true);

  // Direct approval must be rejected
  const directApprove = applyItemDecision({
    itemReviews: rev.itemReviews,
    finding: item,
    decision: "approved"
  });
  assert.equal(directApprove.ok, false);

  // Resolving without wording change or withdrawal reason must be rejected
  const emptyResolve = applyItemDecision({
    itemReviews: rev.itemReviews,
    finding: item,
    decision: "pending"
  });
  assert.equal(emptyResolve.ok, false);

  // Bulk approve must skip revision_requested
  const bulk = approveAllPendingReviews({
    reviewableItems: res.findings.filter(f => f.kind !== "Gap"),
    itemReviews: rev.itemReviews
  });
  assert.equal(bulk.itemReviews[item.id].decision, "revision_requested");

  // Explicit withdrawal records reason and forces needsReapproval
  const withdrawn = applyItemDecision({
    itemReviews: rev.itemReviews,
    finding: item,
    decision: "pending",
    withdrawalReason: "Client confirmed standard breakpoints are fine."
  });
  assert.equal(withdrawn.ok, true);
  assert.equal(withdrawn.itemReviews[item.id].decision, "pending");
  assert.equal(withdrawn.itemReviews[item.id].needsReapproval, true);
  assert.match(withdrawn.itemReviews[item.id].feedback, /^Withdrawn:/);
});

test("Audit-P1: natural audience description 'for retail customers' is recognised without an audience gap", () => {
  const res = analyse({ request: "Build an ecommerce website for retail customers." });
  assert.equal(res.questions.some(q => q.id === "gap-audience"), false);
});

test("Successive-Scope-1: 5-step successive partial updates and CoD clarification preserve all changes and immutable baseline", () => {
  const baseReq =
    "Include product catalog, shopping cart, Stripe payments and an admin dashboard. " +
    "Budget is INR 20,000. Target audience is shoppers. Launch date is May 1. " +
    "Acceptance criteria: Complete a test checkout and payment. Acceptance criteria: Admin dashboard loads under 2 seconds.";
  const baseResult = analyse({ request: baseReq });
  const baseReviews = approveAllPendingReviews({
    reviewableItems: baseResult.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(baseResult.findings, {}).itemReviews
  }).itemReviews;
  const approved = approveBrief({
    versions: [],
    baselineId: null,
    request: baseReq,
    answers: [],
    result: baseResult,
    brief: baseResult.brief,
    checked: [],
    itemReviews: baseReviews,
    approvalRecord: null
  });
  assert.equal(approved.ok, true);
  const baseline = approved.versions[0];

  // 1. Remove Stripe payments
  const step1 = mergeIncrementalUpdate(baseline.result, analyse({ request: "Remove Stripe payments." }));
  // 2. Add order history
  const step2 = mergeIncrementalUpdate(step1, analyse({ request: "Add order history." }));
  // 3. Change budget to INR 45,000
  const step3 = mergeIncrementalUpdate(step2, analyse({ request: "Change budget to INR 45,000." }));
  // 4. Clarify cash on delivery
  const depQ = step3.questions.find(q => /alternative payment method/i.test(q.question));
  assert.ok(depQ, "Expected payment dependency clarification question");
  const step4 = analyse({
    request: step3.documents.request,
    answers: [{ target: depQ.id, text: "Cash on delivery" }]
  });
  // 5. Add a wishlist
  const step5 = mergeIncrementalUpdate(step4, analyse({ request: "Add a wishlist." }));

  assert.ok(step5.checklist.some(f => /product catalog/i.test(f.text)));
  assert.ok(step5.checklist.some(f => /shopping cart/i.test(f.text)));
  assert.ok(step5.checklist.some(f => /admin dashboard/i.test(f.text)));
  assert.ok(step5.checklist.some(f => /order history/i.test(f.text)), "order history must be preserved");
  assert.ok(step5.checklist.some(f => /wishlist/i.test(f.text)), "wishlist must be preserved");
  assert.equal(step5.checklist.some(f => /stripe/i.test(f.text)), false, "Stripe must remain excluded");
  assert.ok(step5.findings.some(f => f.status === "Confirmed" && f.kind === "Constraint" && /45,000/.test(f.text)), "INR 45,000 budget must remain");
  assert.equal(step5.findings.some(f => /20,000/.test(f.text)), false, "Old INR 20,000 budget must be superseded");

  // P1: Cash-on-delivery acceptance criterion is preserved & updated as Constraint, never converted to Missing
  const codCriteria = step5.findings.find(f => f.kind === "Constraint" && f.status === "Confirmed" && /cash on delivery/i.test(f.text));
  assert.ok(codCriteria, "Expected Cash on delivery acceptance criterion to be preserved as Constraint");
  assert.equal(step5.findings.some(f => f.id === "gap-acceptance"), false, "Must not convert into a missing acceptance criteria gap");
  assert.ok(step5.findings.some(f => f.kind === "Constraint" && f.status === "Confirmed" && /admin dashboard loads under 2 seconds/i.test(f.text)));

  // Baseline remains immutable
  assert.equal(baseline.approvalStatus, "Approved");
  assert.ok(baseline.result.checklist.some(f => /stripe payments/i.test(f.text)));
});

test("Sync-Reanalyse-1: editing 8-page to 99-page in Markdown brief preserves unchanged items, avoids spurious questions, and invalidates only affected approval", () => {
  const req = "Build an 8-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 8 pages pass QA.";
  const res = analyse({ request: req });
  const reviews = approveAllPendingReviews({
    reviewableItems: res.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(res.findings, {}).itemReviews
  }).itemReviews;

  const editedBrief = res.brief.replace("Build an 8-page website.", "Build a 99-page website.");
  const { unchangedFindings, changedLines } = prepareSyncedBriefAnalysis(res, editedBrief);
  assert.deepEqual(changedLines, ["Build a 99-page website."]);
  assert.equal(unchangedFindings.length, 4);

  const changedAnalysis = analyse({ request: changedLines.join("\n") });
  const synced = mergeSyncedBrief(res, editedBrief, changedAnalysis);
  assert.equal(synced.questions.length, 0, "Must not create unrelated clarification questions or None identified noise");
  assert.ok(synced.checklist.some(f => /99-page website/i.test(f.text)));

  const reconciled = reconcileItemReviews(synced.findings, reviews);
  assert.equal(reconciled.changedApprovedIds.length, 1, "Only the edited 99-page requirement should require fresh approval");
  const unchangedIds = unchangedFindings.map(f => f.id);
  for (const uid of unchangedIds) {
    assert.equal(reconciled.itemReviews[uid].decision, "approved", "Unchanged items must retain approval");
  }
});

test("Defect-1: replaceRequirementById removes superseded requirement without duplicating even on complete rewrite", () => {
  const req = "Build an 8-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 8 pages pass QA.";
  const base = analyse({ request: req });
  let reviews = approveAllPendingReviews({
    reviewableItems: base.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(base.findings, {}).itemReviews
  }).itemReviews;
  const approved = approveBrief({
    versions: [],
    baselineId: null,
    request: req,
    answers: [],
    result: base,
    brief: base.brief,
    checked: [],
    itemReviews: reviews,
    approvalRecord: null
  });
  assert.equal(approved.ok, true);

  const target = base.findings.find(f => /8-page website/i.test(f.text));
  const rev = applyItemDecision({
    itemReviews: approved.itemReviews,
    finding: target,
    decision: "revision_requested",
    feedback: "Rewrite scope as a responsive marketing portal.",
    approvalRecord: approved.approvalRecord
  });
  assert.equal(rev.ok, true);

  const replacementAnalysis = analyse({ request: "Create a responsive marketing portal with pricing." });
  const replaced = replaceRequirementById(base, target.id, replacementAnalysis);

  assert.equal(replaced.checklist.some(f => /8-page website/i.test(f.text)), false, "Superseded requirement must be removed");
  assert.equal(replaced.checklist.filter(f => /marketing portal/i.test(f.text)).length, 1, "Replacement must appear once without duplication");
  const updatedItem = replaced.findings.find(f => f.id === target.id);
  assert.ok(updatedItem?.relatedSources?.length >= 1, "Original source evidence must be preserved");

  const reconciled = reconcileItemReviews(replaced.findings, rev.itemReviews);
  assert.equal(reconciled.itemReviews[target.id].decision, "pending");
  assert.equal(reconciled.itemReviews[target.id].needsReapproval, true);
  assert.equal(approved.versions[0].approvalStatus, "Approved", "Historical approved version must stay intact");
});

test("Defect-2: compound budget and deadline correction extracts both decisions and supersedes prior budget", () => {
  const req = "Budget is INR 20,000. Actually the budget is INR 60,000 and deadline is 15 February.";
  const res = analyse({ request: req });
  assert.equal(res.questions.some(q => /budget|date|deadline/i.test(q.question)), false, "Superseded budget must not create a conflict");
  assert.ok(res.findings.some(f => f.status === "Confirmed" && f.kind === "Constraint" && /60,000/.test(f.text)));
  assert.equal(res.findings.some(f => f.status === "Confirmed" && /20,000/.test(f.text)), false);
  assert.ok(res.findings.some(f => f.status === "Confirmed" && f.kind === "Constraint" && /15 February/i.test(f.text)));
});

test("Defect-3: system outcome alternatives like 'Payments must show a success or failure confirmation.' are Confirmed", () => {
  const res = analyse({ request: "Payments must show a success or failure confirmation." });
  const item = res.findings.find(f => /success or failure/i.test(f.text));
  assert.ok(item);
  assert.equal(item.status, "Confirmed");
  assert.equal(item.kind, "Deliverable");
});

test("Defect-4: natural-language deadline clarification ignoring an earlier date resolves the conflict", () => {
  const req = "Delivery deadline is January 10 or February 15.";
  const initial = analyse({ request: req });
  const q = initial.questions.find(f => /date|deadline/i.test(f.question));
  assert.ok(q);

  const resolved = analyse({
    request: req,
    answers: [{ target: q.id, text: "The final agreed deadline is 15 February; ignore the earlier January date." }]
  });
  assert.equal(resolved.questions.some(f => /date|deadline/i.test(f.question)), false);
  const confirmed = resolved.findings.find(f => f.status === "Confirmed" && /15 February/i.test(f.text));
  assert.ok(confirmed);
  assert.ok(confirmed.relatedSources?.length >= 1, "Superseded date evidence must be preserved");
});
