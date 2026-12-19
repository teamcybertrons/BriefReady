import { computeVersionFingerprint, createVersion } from "./versions.mjs";

export const REVIEW_STORAGE_KEY = "briefready-review-v1";

export function findingSignature(finding) {
  return JSON.stringify([String(finding?.text ?? "").trim(), finding?.status ?? "", finding?.kind ?? ""]);
}

export function reconcileItemReviews(findings = [], previousReviews = {}) {
  const nextReviews = {};
  const changedApprovedIds = [];
  const usedPrevKeys = new Set();

  const reviewable = (Array.isArray(findings) ? findings : []).filter(f => f && f.kind !== "Gap");

  for (const f of reviewable) {
    const sig = findingSignature(f);
    const directKey = previousReviews[f.id]
      ? f.id
      : (f.previousId && previousReviews[f.previousId] ? f.previousId : null);
    const direct = directKey ? previousReviews[directKey] : undefined;
    if (direct && !usedPrevKeys.has(directKey)) {
      usedPrevKeys.add(directKey);
      if (direct.findingSignature === sig) {
        nextReviews[f.id] = direct;
      } else {
        const wasApproved = direct.decision === "approved" || direct.needsReapproval;
        const requiresReapproval = wasApproved || direct.decision === "revision_requested";
        if (wasApproved) changedApprovedIds.push(f.id);
        nextReviews[f.id] = {
          decision: "pending",
          feedback: "",
          findingSignature: sig,
          needsReapproval: requiresReapproval,
          updatedAt: ""
        };
      }
      continue;
    }

    // Fallback: match by exact signature if an offset/id shifted
    const shiftedEntry = Object.entries(previousReviews).find(
      ([key, rev]) => !usedPrevKeys.has(key) && rev && rev.findingSignature === sig
    );
    if (shiftedEntry) {
      usedPrevKeys.add(shiftedEntry[0]);
      nextReviews[f.id] = shiftedEntry[1];
    } else {
      nextReviews[f.id] = {
        decision: "pending",
        feedback: "",
        findingSignature: sig,
        needsReapproval: false,
        updatedAt: ""
      };
    }
  }

  return { itemReviews: nextReviews, changedApprovedIds };
}

export function getReviewSummary({
  result = null,
  itemReviews = {},
  approvalRecord = null,
  currentFingerprint = "",
  reviewStarted = false,
  brief = undefined
}) {
  const reviewableItems = result && Array.isArray(result.findings)
    ? result.findings.filter(f => f && f.kind !== "Gap")
    : [];

  let approvedCount = 0;
  let revisionCount = 0;
  let pendingCount = 0;
  let needsReapprovalCount = 0;

  for (const f of reviewableItems) {
    const rev = itemReviews[f.id];
    if (!rev || rev.decision === "pending") {
      pendingCount++;
      if (rev?.needsReapproval) needsReapprovalCount++;
    } else if (rev.decision === "approved") {
      approvedCount++;
    } else if (rev.decision === "revision_requested") {
      revisionCount++;
    }
  }

  const unresolvedClarifications = result && Array.isArray(result.questions) ? result.questions.length : 0;
  const hasManualBriefDrift =
    !!result &&
    typeof brief === "string" &&
    brief.trim() !== String(result.brief || "").trim();
  const blockers = [];
  if (!reviewableItems.length) blockers.push("Analyse a client request with requirements before approving.");
  if (hasManualBriefDrift) {
    blockers.push("Project brief has unsynchronised manual edits. Sync & re-analyse edits or reset to the structured brief before approving.");
  }
  if (unresolvedClarifications > 0) {
    blockers.push(`${unresolvedClarifications} pending client ${unresolvedClarifications === 1 ? "clarification" : "clarifications"} must be resolved.`);
  }
  if (revisionCount > 0) {
    blockers.push(`${revisionCount} revision ${revisionCount === 1 ? "request" : "requests"} must be resolved.`);
  }
  if (needsReapprovalCount > 0) {
    blockers.push(`${needsReapprovalCount} ${needsReapprovalCount === 1 ? "requirement requires" : "requirements require"} fresh approval.`);
  }

  const canApprove = blockers.length === 0;
  const reapprovalRequired = hasManualBriefDrift || needsReapprovalCount > 0 || (!!approvalRecord && approvalRecord.fingerprint !== currentFingerprint);
  const isCurrentApproved =
    !!approvalRecord &&
    approvalRecord.fingerprint === currentFingerprint &&
    canApprove &&
    pendingCount === 0 &&
    revisionCount === 0 &&
    needsReapprovalCount === 0 &&
    approvedCount === reviewableItems.length;

  let status = "Draft";
  if (isCurrentApproved) status = "Approved";
  else if (revisionCount > 0) status = "Changes Requested";
  else if (approvedCount > 0 || reviewStarted || reapprovalRequired) status = "In Review";

  return {
    status,
    reviewableItems,
    approvedCount,
    revisionCount,
    pendingCount,
    needsReapprovalCount,
    unresolvedClarifications,
    hasManualBriefDrift,
    blockers,
    canApprove,
    reapprovalRequired,
    isCurrentApproved
  };
}

export function applyItemDecision({
  itemReviews = {},
  finding,
  decision,
  feedback = "",
  correctedText = undefined,
  withdrawalReason = "",
  approvalRecord = null,
  now = () => new Date().toISOString()
}) {
  if (!finding || typeof finding.id !== "string") {
    return { ok: false, reason: "Select a requirement to review." };
  }
  if (decision === "revision_requested" && !String(feedback).trim()) {
    return { ok: false, reason: "Enter feedback explaining the requested revision." };
  }
  const previous = itemReviews[finding.id];
  const currentSig = findingSignature(finding);
  if (previous?.decision === "revision_requested") {
    if (decision === "approved") {
      return {
        ok: false,
        reason: "Revision requests cannot be approved directly. Correct the requirement wording or explicitly withdraw the revision request first."
      };
    }
    if (decision === "pending") {
      const hasWordChange =
        (typeof correctedText === "string" && correctedText.trim() !== "" && correctedText.trim() !== String(finding.text || "").trim()) ||
        currentSig !== previous.findingSignature;
      const trimmedWithdrawal = String(withdrawalReason || "").trim();
      if (!hasWordChange && trimmedWithdrawal.length < 3) {
        return {
          ok: false,
          reason: "Update the requirement wording or enter an explicit withdrawal reason before resolving this revision."
        };
      }
      const nextItemReviews = {
        ...itemReviews,
        [finding.id]: {
          decision: "pending",
          feedback: trimmedWithdrawal ? `Withdrawn: ${trimmedWithdrawal}` : "",
          findingSignature: currentSig,
          needsReapproval: true,
          updatedAt: now()
        }
      };
      return {
        ok: true,
        itemReviews: nextItemReviews,
        approvalRecord: null,
        resolvedRevision: true
      };
    }
  }

  const isResolvingRevision = previous?.decision === "revision_requested" && decision === "pending";
  const nextReview = {
    decision,
    feedback: decision === "revision_requested" ? String(feedback).trim() : "",
    findingSignature: currentSig,
    needsReapproval: isResolvingRevision,
    updatedAt: now()
  };
  const nextItemReviews = {
    ...itemReviews,
    [finding.id]: nextReview
  };
  const nextApprovalRecord =
    decision === "revision_requested" || isResolvingRevision ? null : approvalRecord;

  return {
    ok: true,
    itemReviews: nextItemReviews,
    approvalRecord: nextApprovalRecord,
    resolvedRevision: isResolvingRevision
  };
}

export function approveAllPendingReviews({
  reviewableItems = [],
  itemReviews = {},
  now = () => new Date().toISOString()
}) {
  const timestamp = now();
  const next = { ...itemReviews };
  let approvedAdded = 0;
  for (const f of reviewableItems) {
    const existing = next[f.id];
    if (existing?.decision === "revision_requested" || existing?.needsReapproval) {
      continue;
    }
    if (!existing || existing.decision === "pending") {
      next[f.id] = {
        decision: "approved",
        feedback: "",
        findingSignature: findingSignature(f),
        needsReapproval: false,
        updatedAt: timestamp
      };
      approvedAdded++;
    }
  }
  return { itemReviews: next, approvedAdded };
}

export function approveBrief({
  versions = [],
  baselineId = null,
  request,
  answers = [],
  result,
  brief,
  checked = [],
  itemReviews = {},
  approvalRecord = null,
  now = () => new Date().toISOString()
}) {
  if (!result || typeof request !== "string" || !Array.isArray(result.findings)) {
    return { ok: false, reason: "Analyse a client request before approving." };
  }

  const currentFingerprint = computeVersionFingerprint({ request, answers, brief });
  const summary = getReviewSummary({
    result,
    itemReviews,
    approvalRecord,
    currentFingerprint,
    reviewStarted: true,
    brief
  });

  if (!summary.canApprove) {
    return { ok: false, reason: summary.blockers[0] || "Resolve all blockers before approving." };
  }

  if (summary.isCurrentApproved) {
    const existingApproved = versions.find(
      v => v.fingerprint === currentFingerprint && v.approvalStatus === "Approved"
    );
    const verLabel = existingApproved ? ` (Version ${existingApproved.version})` : "";
    return {
      ok: false,
      duplicate: true,
      reason: `This brief is already approved${verLabel}. Make changes before approving a new version.`
    };
  }

  const approvedAt = now();
  const nextReviews = { ...itemReviews };
  for (const f of summary.reviewableItems) {
    const existing = nextReviews[f.id];
    nextReviews[f.id] = {
      decision: "approved",
      feedback: existing?.feedback || "",
      findingSignature: findingSignature(f),
      needsReapproval: false,
      updatedAt: existing?.decision === "approved" && existing.updatedAt ? existing.updatedAt : approvedAt
    };
  }

  const existingDraft = versions.find(
    v => v.fingerprint === currentFingerprint && v.approvalStatus !== "Approved"
  );
  let nextVersions;
  let nextBaselineId = baselineId;
  let approvedVersion;

  if (existingDraft) {
    approvedVersion = {
      ...existingDraft,
      approvalStatus: "Approved",
      approvedAt
    };
    nextVersions = versions.map(v => (v.id === existingDraft.id ? approvedVersion : v));
  } else {
    const created = createVersion({
      versions,
      baselineId,
      request,
      answers,
      result,
      brief,
      checked,
      setAsBaseline: versions.length === 0,
      now: () => approvedAt,
      approvalStatus: "Approved",
      approvedAt,
      allowDuplicateFingerprint: true
    });
    if (!created.ok) return created;
    approvedVersion = created.version;
    nextVersions = created.versions;
    nextBaselineId = created.baselineId;
  }

  return {
    ok: true,
    version: approvedVersion,
    versions: nextVersions,
    baselineId: nextBaselineId,
    itemReviews: nextReviews,
    approvalRecord: {
      fingerprint: currentFingerprint,
      approvedAt,
      version: approvedVersion.version
    }
  };
}

export function parseReviewStore(raw) {
  if (!raw || typeof raw !== "string") {
    return { itemReviews: {}, approvalRecord: null, reviewStarted: false };
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { itemReviews: {}, approvalRecord: null, reviewStarted: false };
    }
    const itemReviews = {};
    if (parsed.itemReviews && typeof parsed.itemReviews === "object") {
      for (const [id, rev] of Object.entries(parsed.itemReviews)) {
        if (
          rev &&
          typeof rev === "object" &&
          (rev.decision === "pending" || rev.decision === "approved" || rev.decision === "revision_requested") &&
          typeof rev.findingSignature === "string"
        ) {
          itemReviews[id] = {
            decision: rev.decision,
            feedback: typeof rev.feedback === "string" ? rev.feedback : "",
            findingSignature: rev.findingSignature,
            needsReapproval: !!rev.needsReapproval,
            updatedAt: typeof rev.updatedAt === "string" ? rev.updatedAt : ""
          };
        }
      }
    }
    const approvalRecord =
      parsed.approvalRecord &&
      typeof parsed.approvalRecord === "object" &&
      typeof parsed.approvalRecord.fingerprint === "string" &&
      typeof parsed.approvalRecord.approvedAt === "string"
        ? {
            fingerprint: parsed.approvalRecord.fingerprint,
            approvedAt: parsed.approvalRecord.approvedAt,
            version: typeof parsed.approvalRecord.version === "number" ? parsed.approvalRecord.version : 1
          }
        : null;
    return {
      itemReviews,
      approvalRecord,
      reviewStarted: !!parsed.reviewStarted
    };
  } catch {
    return { itemReviews: {}, approvalRecord: null, reviewStarted: false };
  }
}
