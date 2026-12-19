import test from "node:test";
import assert from "node:assert/strict";
import {
  analyse,
  compareAnalyses,
  mergeIncrementalUpdate,
  mergeSyncedBrief,
  prepareSyncedBriefAnalysis,
  replaceRequirementById
} from "../lib/engine.mjs";
import {
  applyItemDecision,
  approveAllPendingReviews,
  approveBrief,
  parseReviewStore,
  reconcileItemReviews
} from "../lib/review.mjs";
import {
  computeVersionFingerprint,
  createVersion,
  parseVersionStore
} from "../lib/versions.mjs";

function assertValidEvidence(result) {
  for (const f of result.findings) {
    if (f.source) {
      const doc = result.documents[f.source.document];
      assert.equal(typeof doc, "string", `Missing document '${f.source.document}' for ${f.text}`);
      assert.ok(f.source.start >= 0 && f.source.end <= doc.length && f.source.start < f.source.end,
        `Invalid source offsets for '${f.text}'`);
    }
    for (const rs of f.relatedSources || []) {
      const doc = result.documents[rs.document];
      assert.equal(typeof doc, "string", `Missing relatedSource document '${rs.document}'`);
      assert.ok(rs.start >= 0 && rs.end <= doc.length && rs.start < rs.end, "Invalid relatedSource offsets");
    }
  }
  const ids = result.findings.map(f => f.id);
  assert.equal(new Set(ids).size, ids.length, "All finding IDs must be unique");
}

test("Audit-Bug-1 & 2: clarification state and immutable source offsets survive revisions, scope updates, and Markdown sync", () => {
  const raw =
    "Build a 6-page website. Budget is INR 20,000. Budget is INR 40,000. " +
    "Target audience is fitness studios. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA.";
  const initial = analyse({ request: raw });
  const bq = initial.questions.find(q => /budget/i.test(q.question));
  const resolved = analyse({ request: raw, answers: [{ target: bq.id, text: "The final total budget is INR 40,000." }] });
  assert.equal(resolved.questions.length, 0);

  const site = resolved.findings.find(f => /6-page website/i.test(f.text));
  const revised = replaceRequirementById(resolved, site.id, analyse({ request: "Create a responsive booking portal." }));
  assertValidEvidence(revised);
  assert.equal(revised.questions.length, 0, "Resolved budget clarification must not reopen after unrelated revision");
  assert.ok(revised.documents["origin-request"], "Original request document must remain immutable");
  assert.ok(revised.findings.some(f => f.status === "Confirmed" && /40,000/.test(f.text)));

  const syncedBrief = revised.brief.replace("Target audience is fitness studios.", "Target audience is boutique gyms.");
  const { changedLines } = prepareSyncedBriefAnalysis(revised, syncedBrief);
  const synced = mergeSyncedBrief(revised, syncedBrief, analyse({ request: changedLines.join("\n") }));
  assertValidEvidence(synced);
  assert.equal(synced.questions.length, 0);
  assert.ok(synced.findings.some(f => f.status === "Confirmed" && /40,000/.test(f.text)));
});

test("Audit-Bug-3: budget limits, ranges, and exact values detect contradictions and compatibilities", () => {
  const overMax = analyse({ request: "Budget cannot exceed INR 50,000. Budget is INR 65,000." });
  assert.ok(overMax.questions.some(q => /budget/i.test(q.question)), "INR 65,000 > max INR 50,000 must conflict");

  const withinMax = analyse({ request: "Budget cannot exceed INR 50,000. Budget is INR 40,000." });
  assert.equal(withinMax.questions.some(q => /budget/i.test(q.question)), false, "INR 40,000 <= max INR 50,000 is compatible");

  const minMaxConflict = analyse({ request: "Minimum budget is INR 45,000. Maximum budget is INR 30,000." });
  assert.ok(minMaxConflict.questions.some(q => /budget/i.test(q.question)), "min > max must conflict");

  const rangeConflict = analyse({ request: "Budget is between INR 20,000 and INR 40,000. Budget is INR 55,000." });
  assert.ok(rangeConflict.questions.some(q => /budget/i.test(q.question)), "exact outside range must conflict");
});

test("Audit-Bug-4: replacing Stripe with cash on delivery preserves gateway-agnostic acceptance conditions", () => {
  const base = analyse({
    request:
      "Include Stripe payments. Include product catalog. Target audience is shoppers. Launch date is May 1. " +
      "Payments must display success or failure confirmations."
  });
  const upd = analyse({ request: "Remove Stripe and use cash on delivery." });
  const merged = mergeIncrementalUpdate(base, upd);
  assertValidEvidence(merged);
  assert.ok(
    merged.findings.some(f => f.status === "Confirmed" && /success or failure confirmations/i.test(f.text)),
    "Gateway-agnostic payment acceptance condition must remain Confirmed"
  );
  assert.ok(merged.checklist.some(f => /cash on delivery/i.test(f.text)));
  assert.equal(merged.checklist.some(f => /stripe/i.test(f.text)), false);
});

test("Audit-Bug-5: changing 8-page website to 99 pages flags dependent 8-page acceptance criterion without resetting unrelated approvals", () => {
  const req =
    "Build an 8-page website. Target audience is small business owners. Launch date is May 1. " +
    "The client will supply copy and images. Acceptance criteria: all 8 pages pass QA.";
  const base = analyse({ request: req });
  const approvedMap = approveAllPendingReviews({
    reviewableItems: base.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(base.findings, {}).itemReviews
  }).itemReviews;

  const editedBrief = base.brief.replace("Build an 8-page website.", "Build a 99-page website.");
  const { changedLines } = prepareSyncedBriefAnalysis(base, editedBrief);
  const synced = mergeSyncedBrief(base, editedBrief, analyse({ request: changedLines.join("\n") }));
  assertValidEvidence(synced);

  const dep = synced.findings.find(f => /all 8 pages pass qa/i.test(f.text));
  assert.ok(dep);
  assert.equal(dep.status, "Unclear", "Dependent 8-page criterion must be flagged Unclear");
  assert.match(dep.question || "", /99-page/i);

  const reconciled = reconcileItemReviews(synced.findings, approvedMap);
  const audience = synced.findings.find(f => /small business owners/i.test(f.text));
  assert.equal(reconciled.itemReviews[audience.id].decision, "approved", "Unrelated approval must remain intact");
  assert.equal(reconciled.itemReviews[dep.id].needsReapproval, true, "Dependent criterion must require fresh approval");
});

test("Audit-Bug-6: pronoun-based replacement produces one removal and one addition without 'Remove them'", () => {
  const res = analyse({ request: "Remove Stripe payments and replace them with cash on delivery." });
  assertValidEvidence(res);
  assert.equal(res.findings.some(f => /^remove them$/i.test(f.text.trim())), false, "Must not emit 'Remove them'");
  assert.ok(res.findings.some(f => f.kind === "Exclusion" && /stripe payments/i.test(f.text)));
  assert.ok(res.checklist.some(f => /cash on delivery/i.test(f.text)));
});

test("Audit-Bug-7: double-negation retention ('Do not remove the login feature.') is Confirmed Deliverable, not Exclusion", () => {
  const res = analyse({ request: "Do not remove the login feature." });
  assertValidEvidence(res);
  assert.equal(res.findings.some(f => f.kind === "Exclusion"), false);
  assert.ok(res.checklist.some(f => /login feature/i.test(f.text)));
});

test("Audit-P0-Deadlock: resolving missing audience -> 100% -> approve -> wishlist revision does not reopen gap-audience or drop readiness", () => {
  const req = "Build a 5-page website. Add a wishlist. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA.";
  const initial = analyse({ request: req });
  const audQ = initial.questions.find(q => q.id === "gap-audience");
  assert.ok(audQ, "Expected initial missing audience gap");

  const resolved = analyse({
    request: req,
    answers: [{ target: audQ.id, text: "Online retail customers." }]
  });
  assert.equal(resolved.score, 100);
  assert.equal(resolved.questions.length, 0);

  const v1Reviews = approveAllPendingReviews({
    reviewableItems: resolved.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(resolved.findings, {}).itemReviews
  }).itemReviews;
  const v1 = approveBrief({
    versions: [],
    baselineId: null,
    request: resolved.documents.request,
    answers: [{ target: audQ.id, text: "Online retail customers." }],
    result: resolved,
    brief: resolved.brief,
    checked: [],
    itemReviews: v1Reviews,
    approvalRecord: null
  });
  assert.equal(v1.ok, true);

  const wishlist = resolved.findings.find(f => /wishlist/i.test(f.text));
  const revReq = applyItemDecision({
    itemReviews: v1.itemReviews,
    finding: wishlist,
    decision: "revision_requested",
    feedback: "Allow sharing the wishlist.",
    approvalRecord: v1.approvalRecord
  });
  assert.equal(revReq.ok, true);

  const afterRev = replaceRequirementById(
    resolved,
    wishlist.id,
    analyse({ request: "Add a shareable wishlist." })
  );
  assertValidEvidence(afterRev);
  assert.equal(afterRev.score, 100, "Readiness must remain 100% after resolving revision");
  assert.equal(afterRev.questions.length, 0, "Resolved audience question must not reopen");
  assert.ok(afterRev.findings.some(f => f.status === "Confirmed" && /online retail customers/i.test(f.text)));
  assert.equal(afterRev.checklist.filter(f => /wishlist/i.test(f.text)).length, 1);
});

test("Audit-Compound-NoComma: 'Include Stripe payments and a shopping cart' + 'Remove Stripe payments and replace them with cash on delivery' preserves shopping cart", () => {
  const base = analyse({
    request: "Include Stripe payments and a shopping cart. Target audience is shoppers. Launch date is May 1. Acceptance criteria: all pages pass QA."
  });
  const baseReviews = approveAllPendingReviews({
    reviewableItems: base.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(base.findings, {}).itemReviews
  }).itemReviews;

  const upd = analyse({ request: "Remove Stripe payments and replace them with cash on delivery." });
  const merged = mergeIncrementalUpdate(base, upd);
  assertValidEvidence(merged);

  assert.ok(merged.checklist.some(f => /shopping cart/i.test(f.text)), "shopping cart must be preserved");
  assert.ok(merged.checklist.some(f => /cash on delivery/i.test(f.text)), "cash on delivery must be added");
  assert.equal(merged.checklist.some(f => /stripe/i.test(f.text)), false, "Stripe payments must be removed");

  const reconciled = reconcileItemReviews(merged.findings, baseReviews);
  const audience = merged.findings.find(f => /shoppers/i.test(f.text));
  assert.equal(reconciled.itemReviews[audience.id].decision, "approved", "Unaffected approval must remain intact");
});

test("Audit-Dep-Clarify-99: 8->99 page sync flags 8-page QA criterion, accepts clarification via analyse(), and allows final reapproval", () => {
  const req = "Build an 8-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 8 pages pass QA.";
  const base = analyse({ request: req });
  const editedBrief = base.brief.replace("Build an 8-page website.", "Build a 99-page website.");
  const { changedLines } = prepareSyncedBriefAnalysis(base, editedBrief);
  const synced = mergeSyncedBrief(base, editedBrief, analyse({ request: changedLines.join("\n") }));
  assertValidEvidence(synced);

  const qaQuestion = synced.questions.find(q => /99-page/i.test(q.question || ""));
  assert.ok(qaQuestion, "Expected 99-page QA clarification question");

  const clarified = analyse({
    request: synced.documents.request,
    answers: [{ target: qaQuestion.id, text: "Yes, update to 99 pages." }]
  });
  assertValidEvidence(clarified);
  assert.equal(clarified.questions.length, 0);
  assert.ok(clarified.findings.some(f => f.status === "Confirmed" && /99 pages pass qa/i.test(f.text)));

  const reviews = approveAllPendingReviews({
    reviewableItems: clarified.findings.filter(f => f.kind !== "Gap"),
    itemReviews: reconcileItemReviews(clarified.findings, {}).itemReviews
  }).itemReviews;
  const approved = approveBrief({
    versions: [],
    baselineId: null,
    request: clarified.documents.request,
    answers: [{ target: qaQuestion.id, text: "Yes, update to 99 pages." }],
    result: clarified,
    brief: clarified.brief,
    checked: [],
    itemReviews: reviews,
    approvalRecord: null
  });
  assert.equal(approved.ok, true);
});

test("Audit-Source-Attribution: repeated revisions preserve origin-request and unique revision-* source documents", () => {
  let state = analyse({ request: "Build a 5-page website. Target audience is shoppers. Launch date is May 1." });
  const target = state.findings.find(f => /5-page/i.test(f.text));
  state = replaceRequirementById(state, target.id, analyse({ request: "Build a 7-page website." }));
  state = replaceRequirementById(state, target.id, analyse({ request: "Build a 12-page website." }));
  assertValidEvidence(state);
  assert.ok(state.documents["origin-request"]);
  assert.ok(state.documents[`revision-${target.id}`]);
  assert.ok(state.documents[`revision-${target.id}-2`]);
});

// 50+ varied adversarial scenarios matrix
const adversarialCases = [
  // Negation & retention (1-8)
  { name: "retain-1", req: "Do not remove the login feature.", expectConfirmedDeliverable: /login feature/i, forbidExclusion: true },
  { name: "retain-2", req: "Don't drop the contact form.", expectConfirmedDeliverable: /contact form/i, forbidExclusion: true },
  { name: "retain-3", req: "Never cancel the admin dashboard.", expectConfirmedDeliverable: /admin dashboard/i, forbidExclusion: true },
  { name: "retain-4", req: "Keep the existing product search.", expectConfirmedDeliverable: /product search/i, forbidExclusion: true },
  { name: "retain-5", req: "Retain invoice PDF downloads.", expectConfirmedDeliverable: /invoice pdf/i, forbidExclusion: true },
  { name: "excl-1", req: "Do not include social login.", expectExclusion: /social login/i },
  { name: "excl-2", req: "Keep video autoplay out of this release.", expectExclusion: /video autoplay/i },
  { name: "excl-3", req: "Drop newsletter signup.", expectExclusion: /newsletter/i },

  // Pronoun replacements & compound instructions (9-16)
  { name: "pronoun-1", req: "Remove Stripe payments and replace them with cash on delivery.", forbidText: /^remove them$/i, expectConfirmedDeliverable: /cash on delivery/i },
  { name: "pronoun-2", req: "Drop PayPal and replace it with Razorpay.", forbidText: /^remove it$/i, expectConfirmedDeliverable: /razorpay/i },
  { name: "pronoun-3", req: "Cancel SMS alerts and replace those with email notifications.", forbidText: /^remove those$/i, expectConfirmedDeliverable: /email notifications/i },
  { name: "compound-1", req: "Build a booking page, add user login and include an admin panel.", expectConfirmedCountAtLeast: 2 },
  { name: "compound-2", req: "Actually the budget is INR 60,000 and deadline is 15 February.", expectConfirmedConstraint: /60,000/ },
  { name: "compound-3", req: "Budget is INR 20,000. Actually the budget is INR 60,000 and deadline is 15 February.", expectConfirmedConstraint: /60,000/, forbidConfirmedText: /20,000/ },
  { name: "compound-4", req: "Include catalog, cart, Stripe payments and analytics. Remove Stripe payments.", expectConfirmedDeliverable: /catalog/i, forbidChecklist: /stripe/i },
  { name: "compound-5", req: "Build a 5-page website for dental clinics.", expectNoGap: "gap-audience" },

  // System outcomes vs ambiguous intent (17-24)
  { name: "outcome-1", req: "Payments must show a success or failure confirmation.", expectConfirmedDeliverable: /success or failure/i },
  { name: "outcome-2", req: "Orders must display approved or rejected status.", expectConfirmedDeliverable: /approved or rejected/i },
  { name: "outcome-3", req: "Forms must show valid or invalid field states.", expectConfirmedDeliverable: /valid or invalid/i },
  { name: "outcome-4", req: "Sync indicator must show online or offline mode.", expectConfirmedDeliverable: /online or offline/i },
  { name: "outcome-5", req: "Dashboard must support light or dark theme.", expectConfirmedDeliverable: /light or dark/i },
  { name: "ambig-1", req: "Launch on Friday or Monday.", expectConflictQuestion: /launch date/i },
  { name: "ambig-2", req: "Maybe add a blog later.", expectUnclear: /blog/i, forbidChecklist: /blog/i },
  { name: "ambig-3", req: "Design a fast and modern homepage soon.", expectUnclear: /homepage/i },

  // Numerical & budget constraints (25-34)
  { name: "budget-1", req: "Budget cannot exceed INR 50,000. Budget is INR 65,000.", expectConflictQuestion: /budget/i },
  { name: "budget-2", req: "Budget cannot exceed INR 50,000. Budget is INR 45,000.", expectNoQuestionMatching: /budget/i },
  { name: "budget-3", req: "Minimum budget is USD 2,000. Maximum budget is USD 1,500.", expectConflictQuestion: /budget/i },
  { name: "budget-4", req: "Budget is between INR 20,000 and INR 40,000. Budget is INR 50,000.", expectConflictQuestion: /budget/i },
  { name: "budget-5", req: "Budget is between INR 20,000 and INR 40,000. Budget is INR 30,000.", expectNoQuestionMatching: /budget/i },
  { name: "budget-6", req: "Design budget is INR 15,000. Hosting budget is INR 5,000.", expectNoQuestionMatching: /budget/i },
  { name: "budget-7", req: "Budget is $5k. Budget is $8,000.", expectConflictQuestion: /budget/i },
  { name: "budget-8", req: "Budget is Rs. 25,000. Budget is INR 25,000.", expectNoQuestionMatching: /budget/i },
  { name: "pages-1", req: "Build a 5-page website. Build a 10-page website.", expectConflictQuestion: /page count/i },
  { name: "pages-2", req: "Change the website to 8 pages.", expectConfirmedDeliverable: /8 pages/i },

  // Corrections, duplicates & edge inputs (35-44)
  { name: "dup-1", req: "Build a booking page. Build a booking page. Build a booking page.", expectChecklistCount: 1 },
  { name: "dup-2", req: "Include product catalog, shopping cart and admin panel. Include product catalog.", expectNoSelfDiff: true },
  { name: "milestone-1", req: "Design review: Friday. Launch date is Monday.", expectNoQuestionMatching: /date/i, forbidChecklist: /design review/i },
  { name: "milestone-2", req: "QA sign-off: Thursday. Launch date is Monday.", expectNoQuestionMatching: /date/i, forbidChecklist: /qa sign-off/i },
  { name: "confirm-1", req: "Yes, build the gym class booking page.", expectConfirmedDeliverable: /gym class booking/i },
  { name: "confirm-2", req: "Agreed, add coach schedule view.", expectConfirmedDeliverable: /coach schedule/i },
  { name: "tentative-1", req: "We might need multi-currency support if budget allows.", expectUnclear: /multi-currency/i, forbidChecklist: /multi-currency/i },
  { name: "tentative-2", req: "Could you build a class booking page for our gym?", expectUnclear: /class booking/i },
  { name: "emoji-crlf", req: "Build a 4-page site 🚀.\r\nInclude contact form.\r\nLaunch date is May 1.", expectChecklistCount: 2 },
  { name: "markup-1", req: "Build a <script>alert(1)</script> dashboard.", expectConfirmedDeliverable: /<script>/i },

  // Successive scope updates, repeated revisions & approval consistency (45-52)
  { name: "date-reply-1", req: "Delivery deadline is January 10 or February 15.", answerText: "The final agreed deadline is 15 February; ignore the earlier January date.", expectConfirmedConstraint: /15 February/i },
  { name: "date-reply-2", req: "Launch Friday or Monday.", answerText: "The final delivery deadline is Monday, 21 December 2026.", expectConfirmedConstraint: /Monday, 21 December 2026/i },
  { name: "budget-reply-1", req: "Budget is INR 20,000. Budget is INR 40,000.", answerText: "The final total budget is INR 40,000.", expectConfirmedConstraint: /40,000/ },
  { name: "empty-safe-parse", checkCorruptStorage: true },
  { name: "idempotent-version", checkIdempotentVersion: true },
  { name: "repeated-revisions", checkRepeatedRevisions: true },
  { name: "successive-5", checkSuccessiveUpdates: true },
  { name: "approval-integrity", checkApprovalIntegrity: true }
];

for (const c of adversarialCases) {
  test(`Adversarial scenario: ${c.name}`, () => {
    if (c.checkCorruptStorage) {
      assert.deepEqual(parseVersionStore("{bad-json"), { versions: [], baselineId: null });
      assert.deepEqual(parseReviewStore("not-json"), { itemReviews: {}, approvalRecord: null, reviewStarted: false });
      return;
    }
    if (c.checkIdempotentVersion) {
      const req = "Build a 5-page website. Target audience is shoppers. Launch date is May 1.";
      const res = analyse({ request: req });
      const v1 = createVersion({ versions: [], baselineId: null, request: req, answers: [], result: res, brief: res.brief, checked: [], setAsBaseline: true });
      assert.equal(v1.ok, true);
      const dup = createVersion({ versions: v1.versions, baselineId: v1.baselineId, request: req, answers: [], result: res, brief: res.brief, checked: [] });
      assert.equal(dup.ok, false);
      return;
    }
    if (c.checkRepeatedRevisions) {
      const req = "Build a 5-page website. Target audience is shoppers. Launch date is May 1.";
      let res = analyse({ request: req });
      for (const nextText of ["Build a 6-page website.", "Build a 7-page website.", "Build a 9-page website."]) {
        const target = res.findings.find(f => f.kind === "Deliverable");
        res = replaceRequirementById(res, target.id, analyse({ request: nextText }));
        assertValidEvidence(res);
        assert.equal(res.checklist.length, 1);
      }
      assert.match(res.checklist[0].text, /9-page/);
      return;
    }
    if (c.checkSuccessiveUpdates) {
      let state = analyse({ request: "Include catalog, cart and Stripe payments. Budget is INR 20,000. Target audience is shoppers. Launch date is May 1." });
      for (const upd of ["Remove Stripe payments.", "Add wishlist.", "Add order tracking.", "Change budget to INR 35,000."]) {
        state = mergeIncrementalUpdate(state, analyse({ request: upd }));
        assertValidEvidence(state);
      }
      assert.ok(state.checklist.some(f => /wishlist/i.test(f.text)));
      assert.ok(state.checklist.some(f => /order tracking/i.test(f.text)));
      assert.equal(state.checklist.some(f => /stripe/i.test(f.text)), false);
      assert.ok(state.findings.some(f => /35,000/.test(f.text)));
      return;
    }
    if (c.checkApprovalIntegrity) {
      const req = "Build a 5-page website. Target audience is shoppers. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all pages pass QA.";
      const res = analyse({ request: req });
      const reviews = approveAllPendingReviews({
        reviewableItems: res.findings.filter(f => f.kind !== "Gap"),
        itemReviews: reconcileItemReviews(res.findings, {}).itemReviews
      }).itemReviews;
      const fp = computeVersionFingerprint({ request: req, answers: [], brief: res.brief });
      assert.ok(fp.length > 0);
      const bad = approveBrief({
        versions: [],
        baselineId: null,
        request: req,
        answers: [],
        result: res,
        brief: res.brief.replace("5-page", "50-page"),
        checked: [],
        itemReviews: reviews,
        approvalRecord: null
      });
      assert.equal(bad.ok, false);
      return;
    }

    let res = analyse({ request: c.req });
    assertValidEvidence(res);
    if (c.answerText) {
      const q = res.questions.find(item => !/^gap-/.test(item.id));
      assert.ok(q, `Expected open question for ${c.name}`);
      res = analyse({ request: c.req, answers: [{ target: q.id, text: c.answerText }] });
      assertValidEvidence(res);
    }
    if (c.expectNoSelfDiff) {
      const diff = compareAnalyses(res, analyse({ request: c.req }));
      assert.equal(diff.counts.Added + diff.counts.Modified + diff.counts.Removed, 0);
    }
    if (c.expectConfirmedDeliverable) {
      assert.ok(res.checklist.some(f => c.expectConfirmedDeliverable.test(f.text)), `Expected checklist match in ${c.name}`);
    }
    if (c.expectConfirmedConstraint) {
      assert.ok(res.findings.some(f => f.status === "Confirmed" && f.kind === "Constraint" && c.expectConfirmedConstraint.test(f.text)), `Expected constraint match in ${c.name}`);
    }
    if (c.expectExclusion) {
      assert.ok(res.findings.some(f => f.kind === "Exclusion" && c.expectExclusion.test(f.text)), `Expected exclusion match in ${c.name}`);
    }
    if (c.forbidExclusion) {
      assert.equal(res.findings.some(f => f.kind === "Exclusion"), false, `Unexpected exclusion in ${c.name}`);
    }
    if (c.forbidText) {
      assert.equal(res.findings.some(f => c.forbidText.test(f.text)), false, `Forbidden text in ${c.name}`);
    }
    if (c.forbidConfirmedText) {
      assert.equal(res.findings.some(f => f.status === "Confirmed" && c.forbidConfirmedText.test(f.text)), false);
    }
    if (c.forbidChecklist) {
      assert.equal(res.checklist.some(f => c.forbidChecklist.test(f.text)), false);
    }
    if (c.expectConfirmedCountAtLeast) {
      assert.ok(res.checklist.length >= c.expectConfirmedCountAtLeast);
    }
    if (c.expectChecklistCount !== undefined) {
      assert.equal(res.checklist.length, c.expectChecklistCount);
    }
    if (c.expectNoGap) {
      assert.equal(res.questions.some(q => q.id === c.expectNoGap), false);
    }
    if (c.expectConflictQuestion) {
      assert.ok(res.questions.some(q => c.expectConflictQuestion.test(q.question || "")), `Expected conflict question in ${c.name}`);
    }
    if (c.expectNoQuestionMatching) {
      assert.equal(res.questions.some(q => c.expectNoQuestionMatching.test(q.question || "")), false);
    }
    if (c.expectUnclear) {
      assert.ok(res.findings.some(f => f.status === "Unclear" && c.expectUnclear.test(f.text)), `Expected Unclear in ${c.name}`);
    }
  });
}
