import test from "node:test";
import assert from "node:assert/strict";
import { analyse, mergeIncrementalUpdate } from "../lib/engine.mjs";
import { computeVersionFingerprint, parseVersionStore } from "../lib/versions.mjs";
import {
  approveBrief,
  findingSignature,
  getReviewSummary,
  parseReviewStore,
  reconcileItemReviews
} from "../lib/review.mjs";

test("review workflow transitions Draft -> In Review -> Changes Requested -> Approved and blocks unresolved blockers", () => {
  const request = "Build a 5-page website. Launch date is May 1.";
  const initial = analyse({ request, answers: [] });
  assert.ok(initial.questions.length > 0, "Expected open planning clarifications initially");

  const fp0 = computeVersionFingerprint({ request, answers: [], brief: initial.brief });
  let { itemReviews } = reconcileItemReviews(initial.findings, {});

  // 1. Initial status is Draft and final approval is blocked by open clarifications
  const draftSummary = getReviewSummary({
    result: initial,
    itemReviews,
    approvalRecord: null,
    currentFingerprint: fp0,
    reviewStarted: false
  });
  assert.equal(draftSummary.status, "Draft");
  assert.equal(draftSummary.canApprove, false);
  assert.ok(draftSummary.blockers.some(b => /clarification/i.test(b)));

  const blockedByQuestions = approveBrief({
    versions: [],
    baselineId: null,
    request,
    answers: [],
    result: initial,
    brief: initial.brief,
    checked: [],
    itemReviews,
    approvalRecord: null
  });
  assert.equal(blockedByQuestions.ok, false);

  // 2. Approving an item moves status to In Review
  const deliverable = initial.findings.find(f => f.kind === "Deliverable");
  itemReviews[deliverable.id] = {
    decision: "approved",
    feedback: "",
    findingSignature: findingSignature(deliverable),
    needsReapproval: false,
    updatedAt: "2026-12-18T10:01:00.000Z"
  };
  const inReviewSummary = getReviewSummary({
    result: initial,
    itemReviews,
    approvalRecord: null,
    currentFingerprint: fp0,
    reviewStarted: true
  });
  assert.equal(inReviewSummary.status, "In Review");

  // 3. Requesting revision with feedback moves status to Changes Requested
  itemReviews[deliverable.id] = {
    decision: "revision_requested",
    feedback: "Confirm exact page list before sign-off.",
    findingSignature: findingSignature(deliverable),
    needsReapproval: false,
    updatedAt: "2026-12-18T10:02:00.000Z"
  };
  const changesSummary = getReviewSummary({
    result: initial,
    itemReviews,
    approvalRecord: null,
    currentFingerprint: fp0,
    reviewStarted: true
  });
  assert.equal(changesSummary.status, "Changes Requested");
  assert.equal(changesSummary.canApprove, false);
  assert.ok(changesSummary.blockers.some(b => /revision/i.test(b)));

  // 4. Resolve all open clarifications, but revision request still blocks approval
  const answers = initial.questions.map(q => {
    if (q.id === "gap-audience") return { target: q.id, text: "Target audience is small business owners." };
    if (q.id === "gap-acceptance") return { target: q.id, text: "Approved when all 5 pages pass QA." };
    if (q.id === "gap-content") return { target: q.id, text: "The client will supply copy and images." };
    return { target: q.id, text: "Confirmed." };
  });
  const clarified = analyse({ request, answers });
  assert.equal(clarified.questions.length, 0);
  itemReviews = reconcileItemReviews(clarified.findings, itemReviews).itemReviews;

  const blockedByRevision = approveBrief({
    versions: [],
    baselineId: null,
    request,
    answers,
    result: clarified,
    brief: clarified.brief,
    checked: [],
    itemReviews,
    approvalRecord: null
  });
  assert.equal(blockedByRevision.ok, false);
  assert.match(blockedByRevision.reason, /revision/i);

  // 5. Resolve revision request -> approval succeeds and saves Approved version with timestamp
  itemReviews[deliverable.id] = {
    decision: "approved",
    feedback: "",
    findingSignature: findingSignature(deliverable),
    needsReapproval: false,
    updatedAt: "2026-12-18T10:03:00.000Z"
  };

  const approved = approveBrief({
    versions: [],
    baselineId: null,
    request,
    answers,
    result: clarified,
    brief: clarified.brief,
    checked: [],
    itemReviews,
    approvalRecord: null,
    now: () => "2026-12-18T10:05:00.000Z"
  });
  assert.equal(approved.ok, true);
  assert.equal(approved.version.approvalStatus, "Approved");
  assert.equal(approved.version.approvedAt, "2026-12-18T10:05:00.000Z");

  const fpApproved = computeVersionFingerprint({ request, answers, brief: clarified.brief });
  const approvedSummary = getReviewSummary({
    result: clarified,
    itemReviews: approved.itemReviews,
    approvalRecord: approved.approvalRecord,
    currentFingerprint: fpApproved,
    reviewStarted: true
  });
  assert.equal(approvedSummary.status, "Approved");

  // 6. Duplicate approval of the exact same brief is prevented
  const duplicateApproval = approveBrief({
    versions: approved.versions,
    baselineId: approved.baselineId,
    request,
    answers,
    result: clarified,
    brief: clarified.brief,
    checked: [],
    itemReviews: approved.itemReviews,
    approvalRecord: approved.approvalRecord
  });
  assert.equal(duplicateApproval.ok, false);
  assert.equal(duplicateApproval.duplicate, true);
});

test("re-approval is required when an approved requirement changes and state persists across refresh", () => {
  const request = "Build a 5-page website. Target audience is small business owners. Launch date is May 1. The client will supply copy and images. Acceptance criteria: all 5 pages pass QA.";
  const base = analyse({ request, answers: [] });
  assert.equal(base.questions.length, 0);

  const initialReviews = reconcileItemReviews(base.findings, {}).itemReviews;
  const approved = approveBrief({
    versions: [],
    baselineId: null,
    request,
    answers: [],
    result: base,
    brief: base.brief,
    checked: [],
    itemReviews: initialReviews,
    approvalRecord: null,
    now: () => "2026-12-18T10:10:00.000Z"
  });
  assert.equal(approved.ok, true);

  // Verify persistence round-trip across refresh
  const restoredVersions = parseVersionStore(
    JSON.stringify({ versions: approved.versions, baselineId: approved.baselineId })
  );
  const restoredReview = parseReviewStore(
    JSON.stringify({
      itemReviews: approved.itemReviews,
      approvalRecord: approved.approvalRecord,
      reviewStarted: true
    })
  );
  assert.equal(restoredVersions.versions[0].approvalStatus, "Approved");
  assert.equal(restoredVersions.versions[0].approvedAt, "2026-12-18T10:10:00.000Z");
  assert.equal(restoredReview.approvalRecord.fingerprint, approved.approvalRecord.fingerprint);

  // Modify an approved requirement ("Change the website to 8 pages.")
  const updated = mergeIncrementalUpdate(base, analyse({ request: "Change the website to 8 pages.", answers: [] }));
  const reconciled = reconcileItemReviews(updated.findings, restoredReview.itemReviews);
  const updatedFp = computeVersionFingerprint({
    request: updated.documents.request,
    answers: [],
    brief: updated.brief
  });
  const afterChangeSummary = getReviewSummary({
    result: updated,
    itemReviews: reconciled.itemReviews,
    approvalRecord: restoredReview.approvalRecord,
    currentFingerprint: updatedFp,
    reviewStarted: true
  });

  assert.equal(afterChangeSummary.reapprovalRequired, true);
  assert.notEqual(afterChangeSummary.status, "Approved");
  assert.equal(afterChangeSummary.status, "In Review");
});
