export const VERSIONS_STORAGE_KEY = "briefready-versions-v1";

export function computeVersionFingerprint({ request = "", answers = [], brief = "" }) {
  const normalizedAnswers = (Array.isArray(answers) ? answers : []).map(a => ({
    target: String(a?.target ?? ""),
    text: String(a?.text ?? "").trim()
  }));
  return JSON.stringify({
    request: String(request).trim(),
    answers: normalizedAnswers,
    brief: String(brief).trim()
  });
}

export function createVersion({
  versions = [],
  baselineId = null,
  request,
  answers = [],
  result,
  brief,
  checked = [],
  setAsBaseline = false,
  approvalStatus = "Draft",
  approvedAt = null,
  allowDuplicateFingerprint = false,
  now = () => new Date().toISOString()
}) {
  if (!result || typeof request !== "string" || !Array.isArray(result.findings)) {
    return { ok: false, reason: "Analyse a client request before saving a version." };
  }
  const fingerprint = computeVersionFingerprint({ request, answers, brief });
  const duplicate = !allowDuplicateFingerprint && versions.find(v => v.fingerprint === fingerprint);
  if (duplicate) {
    return {
      ok: false,
      duplicateOf: duplicate,
      reason: `This brief matches saved Version ${duplicate.version}. Make changes before saving a new version.`
    };
  }
  const nextNumber = versions.reduce((max, v) => Math.max(max, Number(v.version) || 0), 0) + 1;
  const id = `v${nextNumber}-${Date.now().toString(36)}`;
  const shouldBeBaseline = setAsBaseline || !baselineId || versions.length === 0;
  const version = {
    id,
    version: nextNumber,
    savedAt: now(),
    request,
    answers: answers.map(a => ({ target: a.target, text: a.text })),
    result,
    brief,
    checked: [...checked],
    fingerprint,
    approvalStatus,
    approvedAt
  };
  return {
    ok: true,
    version,
    versions: [version, ...versions],
    baselineId: shouldBeBaseline ? id : baselineId
  };
}

export function parseVersionStore(raw) {
  if (!raw || typeof raw !== "string") return { versions: [], baselineId: null };
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.versions)) return { versions: [], baselineId: null };
    const versions = parsed.versions.filter(
      v =>
        v &&
        typeof v.id === "string" &&
        typeof v.version === "number" &&
        typeof v.savedAt === "string" &&
        typeof v.request === "string" &&
        typeof v.brief === "string" &&
        v.result &&
        Array.isArray(v.result.findings) &&
        v.result.documents
    );
    const baselineId =
      typeof parsed.baselineId === "string" && versions.some(v => v.id === parsed.baselineId)
        ? parsed.baselineId
        : versions[versions.length - 1]?.id ?? null;
    return { versions, baselineId };
  } catch {
    return { versions: [], baselineId: null };
  }
}

export function hasUnsavedChanges({ request = "", answers = [], brief = "", result = null, versions = [] }) {
  if (!result) return request.trim().length > 0;
  if (request !== result.documents?.request) return true;
  const fp = computeVersionFingerprint({ request, answers, brief });
  return !versions.some(v => v.fingerprint === fp);
}
