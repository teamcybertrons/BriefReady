import type { Analysis, Answer, Finding } from "./engine.mjs";
import type { BriefVersion } from "./versions.mjs";

export const REVIEW_STORAGE_KEY: string;

export type WorkflowStatus = "Draft" | "In Review" | "Changes Requested" | "Approved";
export type ItemDecision = "pending" | "approved" | "revision_requested";

export type ItemReview = {
  decision: ItemDecision;
  feedback: string;
  findingSignature: string;
  needsReapproval?: boolean;
  updatedAt: string;
};

export type ApprovalRecord = {
  fingerprint: string;
  approvedAt: string;
  version: number;
};

export type ReviewStore = {
  itemReviews: Record<string, ItemReview>;
  approvalRecord: ApprovalRecord | null;
  reviewStarted: boolean;
};

export type ReviewSummary = {
  status: WorkflowStatus;
  reviewableItems: Finding[];
  approvedCount: number;
  revisionCount: number;
  pendingCount: number;
  needsReapprovalCount: number;
  unresolvedClarifications: number;
  hasManualBriefDrift: boolean;
  blockers: string[];
  canApprove: boolean;
  reapprovalRequired: boolean;
  isCurrentApproved: boolean;
};

export function findingSignature(finding: Finding): string;

export function reconcileItemReviews(
  findings: Finding[],
  previousReviews?: Record<string, ItemReview>
): { itemReviews: Record<string, ItemReview>; changedApprovedIds: string[] };

export function getReviewSummary(input: {
  result?: Analysis | null;
  itemReviews?: Record<string, ItemReview>;
  approvalRecord?: ApprovalRecord | null;
  currentFingerprint?: string;
  reviewStarted?: boolean;
  brief?: string;
}): ReviewSummary;

export function applyItemDecision(input: {
  itemReviews: Record<string, ItemReview>;
  finding: Finding;
  decision: ItemDecision;
  feedback?: string;
  correctedText?: string;
  withdrawalReason?: string;
  approvalRecord?: ApprovalRecord | null;
  now?: () => string;
}):
  | { ok: true; itemReviews: Record<string, ItemReview>; approvalRecord: ApprovalRecord | null; resolvedRevision: boolean }
  | { ok: false; reason: string };

export function approveAllPendingReviews(input: {
  reviewableItems: Finding[];
  itemReviews: Record<string, ItemReview>;
  now?: () => string;
}): { itemReviews: Record<string, ItemReview>; approvedAdded: number };

export function approveBrief(input: {
  versions: BriefVersion[];
  baselineId: string | null;
  request: string;
  answers: Answer[];
  result: Analysis | null;
  brief: string;
  checked: string[];
  itemReviews: Record<string, ItemReview>;
  approvalRecord: ApprovalRecord | null;
  now?: () => string;
}):
  | {
      ok: true;
      version: BriefVersion;
      versions: BriefVersion[];
      baselineId: string | null;
      itemReviews: Record<string, ItemReview>;
      approvalRecord: ApprovalRecord;
    }
  | { ok: false; duplicate?: boolean; reason: string };

export function parseReviewStore(raw: string | null): ReviewStore;
