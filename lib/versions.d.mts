import type { Analysis, Answer } from "./engine.mjs";

export const VERSIONS_STORAGE_KEY: string;

export type ApprovalStatus = "Draft" | "In Review" | "Changes Requested" | "Approved";

export type BriefVersion = {
  id: string;
  version: number;
  savedAt: string;
  request: string;
  answers: Answer[];
  result: Analysis;
  brief: string;
  checked: string[];
  fingerprint: string;
  approvalStatus?: ApprovalStatus;
  approvedAt?: string | null;
};

export type VersionStore = {
  versions: BriefVersion[];
  baselineId: string | null;
};

export function computeVersionFingerprint(input: { request?: string; answers?: Answer[]; brief?: string }): string;

export function createVersion(input: {
  versions: BriefVersion[];
  baselineId: string | null;
  request: string;
  answers: Answer[];
  result: Analysis | null;
  brief: string;
  checked: string[];
  setAsBaseline?: boolean;
  approvalStatus?: ApprovalStatus;
  approvedAt?: string | null;
  allowDuplicateFingerprint?: boolean;
  now?: () => string;
}):
  | { ok: true; version: BriefVersion; versions: BriefVersion[]; baselineId: string }
  | { ok: false; duplicateOf?: BriefVersion; reason: string };

export function parseVersionStore(raw: string | null): VersionStore;

export function hasUnsavedChanges(input: {
  request?: string;
  answers?: Answer[];
  brief?: string;
  result?: Analysis | null;
  versions?: BriefVersion[];
}): boolean;
