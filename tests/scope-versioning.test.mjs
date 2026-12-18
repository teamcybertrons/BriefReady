import test from "node:test";
import assert from "node:assert/strict";
import { analyse, compareAnalyses } from "../lib/engine.mjs";
import { createVersion, hasUnsavedChanges, parseVersionStore } from "../lib/versions.mjs";

test("saving a baseline version records timestamp and prevents duplicate versions", () => {
  const request = "Build a 5-page website. Add a contact form. Launch date is May 1.";
  const result = analyse({ request, answers: [] });

  const first = createVersion({
    versions: [],
    baselineId: null,
    request,
    answers: [],
    result,
    brief: result.brief,
    checked: [],
    setAsBaseline: true,
    now: () => "2026-12-18T10:00:00.000Z"
  });

  assert.equal(first.ok, true);
  assert.equal(first.version.version, 1);
  assert.equal(first.version.savedAt, "2026-12-18T10:00:00.000Z");
  assert.equal(first.baselineId, first.version.id);

  // Attempting to save the exact same brief again is blocked as a duplicate.
  const duplicate = createVersion({
    versions: first.versions,
    baselineId: first.baselineId,
    request,
    answers: [],
    result,
    brief: result.brief,
    checked: [],
    setAsBaseline: false
  });

  assert.equal(duplicate.ok, false);
  assert.equal(duplicate.duplicateOf.id, first.version.id);
});

test("version history persists across serialization and detects unsaved changes", () => {
  const req1 = "Build a 5-page website. Add a contact form.";
  const res1 = analyse({ request: req1, answers: [] });
  const saved = createVersion({
    versions: [],
    baselineId: null,
    request: req1,
    answers: [],
    result: res1,
    brief: res1.brief,
    checked: [res1.checklist[0].id],
    setAsBaseline: true,
    now: () => "2026-12-18T10:00:00.000Z"
  });

  const raw = JSON.stringify({ versions: saved.versions, baselineId: saved.baselineId });
  const restored = parseVersionStore(raw);
  assert.equal(restored.versions.length, 1);
  assert.equal(restored.baselineId, saved.baselineId);
  assert.equal(restored.versions[0].savedAt, "2026-12-18T10:00:00.000Z");

  assert.equal(
    hasUnsavedChanges({ request: req1, answers: [], brief: res1.brief, result: res1, versions: restored.versions }),
    false
  );
  assert.equal(
    hasUnsavedChanges({ request: req1, answers: [], brief: res1.brief + "\nEdited", result: res1, versions: restored.versions }),
    true
  );
  assert.equal(
    hasUnsavedChanges({ request: req1 + " Add a blog.", answers: [], brief: res1.brief, result: res1, versions: restored.versions }),
    true
  );

  // Corrupted storage degrades safely.
  assert.deepEqual(parseVersionStore("{invalid-json"), { versions: [], baselineId: null });
});

test("compareAnalyses classifies Added, Modified, Removed, and Unchanged with source evidence", () => {
  const baselineText = "Build a 5-page website. Add a contact form. Launch date is May 1. Budget is $5,000.";
  const updatedText = "Build an 8-page website. Add a contact form. Add a booking calendar. Launch date is June 15.";

  const baseline = analyse({ request: baselineText, answers: [] });
  const updated = analyse({ request: updatedText, answers: [] });
  const diff = compareAnalyses(baseline, updated);

  assert.deepEqual(diff.counts, { Added: 1, Modified: 2, Removed: 1, Unchanged: 1 });
  assert.equal(diff.confirmedChangeCount, 4);
  assert.equal(diff.tentativeChangeCount, 0);

  const added = diff.changes.find(c => c.changeType === "Added");
  assert.equal(added.updated.text, "Add a booking calendar.");
  assert.equal(
    updated.documents[added.updated.source.document].slice(added.updated.source.start, added.updated.source.end),
    "Add a booking calendar."
  );

  const modifiedPages = diff.changes.find(c => c.changeType === "Modified" && c.previous.text.includes("5-page"));
  assert.ok(modifiedPages);
  assert.equal(modifiedPages.updated.text, "Build an 8-page website.");
  assert.ok(modifiedPages.previous.source);
  assert.ok(modifiedPages.updated.source);

  const modifiedDate = diff.changes.find(c => c.changeType === "Modified" && c.previous.text.includes("May 1"));
  assert.ok(modifiedDate);
  assert.equal(modifiedDate.updated.text, "Launch date is June 15.");

  const removed = diff.changes.find(c => c.changeType === "Removed");
  assert.equal(removed.previous.text, "Budget is $5,000.");
  assert.equal(removed.updated, null);

  const unchanged = diff.changes.find(c => c.changeType === "Unchanged");
  assert.equal(unchanged.previous.text, "Add a contact form.");
  assert.equal(unchanged.updated.text, "Add a contact form.");
});

test("explicit exclusion in updated scope marks baseline deliverable as Removed with both sources", () => {
  const baseline = analyse({ request: "Build a website. Add a blog.", answers: [] });
  const updated = analyse({ request: "Build a website. Remove the blog.", answers: [] });
  const diff = compareAnalyses(baseline, updated);

  const removed = diff.changes.find(c => c.changeType === "Removed");
  assert.ok(removed);
  assert.equal(removed.previous.text, "Add a blog.");
  assert.equal(removed.updated.kind, "Exclusion");
  assert.equal(removed.updated.text, "Remove the blog.");
  assert.ok(removed.previous.source);
  assert.ok(removed.updated.source);
});

test("unclear or tentative changes are never treated as confirmed commitments", () => {
  const baseline = analyse({ request: "Build a website. Add a contact form.", answers: [] });
  const updated = analyse({
    request: "Build a website. Maybe add a contact form. Dark mode is optional. Pending approval, add SSO.",
    answers: []
  });
  const diff = compareAnalyses(baseline, updated);

  // "Maybe add a contact form." downgraded from Confirmed -> Unclear (Modified, not confirmed)
  const modified = diff.changes.find(c => c.changeType === "Modified");
  assert.ok(modified);
  assert.equal(modified.updated.status, "Unclear");
  assert.equal(modified.isConfirmedCommitment, false);

  // "Dark mode is optional." and "Pending approval, add SSO." are Added but Unclear (not confirmed)
  const added = diff.changes.filter(c => c.changeType === "Added");
  assert.equal(added.length, 2);
  for (const item of added) {
    assert.equal(item.updated.status, "Unclear");
    assert.equal(item.isConfirmedCommitment, false);
  }
  assert.equal(diff.confirmedChangeCount, 0);
  assert.equal(diff.tentativeChangeCount, 3);
  assert.equal(updated.checklist.some(f => /blog|dark mode|sso|contact form/i.test(f.text)), false);
});
