import test from "node:test";
import assert from "node:assert/strict";
import { analyse, compareAnalyses, detectUpdateMode, mergeIncrementalUpdate } from "../lib/engine.mjs";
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

test("detectUpdateMode distinguishes partial client updates from complete revised briefs", () => {
  const baseline = analyse({
    request: "Build a 5-page website. Add a contact form. Launch date is May 1. Budget is $5,000.",
    answers: []
  });

  const partialAdd = analyse({ request: "Also add a blog.", answers: [] });
  const partialRemove = analyse({ request: "Remove the contact form.", answers: [] });
  const partialDate = analyse({ request: "Update launch date to June 15.", answers: [] });
  const completeRevised = analyse({
    request: "Build an 8-page website. Add a booking calendar. Launch date is June 15. Budget is $8,000.",
    answers: []
  });

  assert.equal(detectUpdateMode(baseline, partialAdd), "partial");
  assert.equal(detectUpdateMode(baseline, partialRemove), "partial");
  assert.equal(detectUpdateMode(baseline, partialDate), "partial");
  assert.equal(detectUpdateMode(baseline, completeRevised), "complete");
});

test("mergeIncrementalUpdate preserves existing requirements unless explicitly removed or replaced", () => {
  const baseline = analyse({
    request: "Build a 5-page website. Add a contact form. Launch date is May 1. Budget is $5,000.",
    answers: []
  });

  // 1. Partial addition preserves all 4 baseline requirements
  const addBlog = mergeIncrementalUpdate(baseline, analyse({ request: "Also add a blog.", answers: [] }));
  const addDiff = compareAnalyses(baseline, addBlog);
  assert.deepEqual(addDiff.counts, { Added: 1, Modified: 0, Removed: 0, Unchanged: 4 });
  assert.ok(addBlog.checklist.some(f => f.text.includes("5-page website")));
  assert.ok(addBlog.checklist.some(f => f.text.includes("contact form")));
  assert.ok(addBlog.checklist.some(f => f.text.includes("blog")));
  assert.ok(addBlog.findings.some(f => f.text.includes("May 1")));
  assert.ok(addBlog.findings.some(f => f.text.includes("$5,000")));

  // 2. Partial date update modifies only launch date and preserves everything else
  const dateUpdate = mergeIncrementalUpdate(baseline, analyse({ request: "Update launch date to June 15.", answers: [] }));
  const dateDiff = compareAnalyses(baseline, dateUpdate);
  assert.deepEqual(dateDiff.counts, { Added: 0, Modified: 1, Removed: 0, Unchanged: 3 });
  const modifiedDate = dateDiff.changes.find(c => c.changeType === "Modified");
  assert.equal(modifiedDate.previous.text, "Launch date is May 1.");
  assert.equal(modifiedDate.updated.text, "Update launch date to June 15.");
  assert.equal(dateUpdate.documents[modifiedDate.updated.source.document], "Update launch date to June 15.");

  // 3. Partial replacement removes replaced item, adds replacement, and preserves unaffected items
  const replaced = mergeIncrementalUpdate(
    baseline,
    analyse({ request: "Replace the contact form with a booking calendar.", answers: [] })
  );
  const replaceDiff = compareAnalyses(baseline, replaced);
  assert.deepEqual(replaceDiff.counts, { Added: 1, Modified: 0, Removed: 1, Unchanged: 3 });
  assert.equal(replaceDiff.changes.find(c => c.changeType === "Removed").previous.text, "Add a contact form.");
  assert.equal(replaceDiff.changes.find(c => c.changeType === "Added").updated.text, "Add a booking calendar");

  // 4. Tentative removal does NOT remove baseline requirement or treat as confirmed commitment
  const tentativeRemoval = mergeIncrementalUpdate(
    baseline,
    analyse({ request: "Maybe remove the contact form.", answers: [] })
  );
  const tentativeDiff = compareAnalyses(baseline, tentativeRemoval);
  assert.equal(tentativeDiff.counts.Removed, 0);
  assert.equal(tentativeDiff.counts.Modified, 1);
  assert.equal(tentativeDiff.tentativeChangeCount, 1);
  assert.equal(tentativeDiff.confirmedChangeCount, 0);
  assert.equal(tentativeRemoval.checklist.some(f => /contact form/i.test(f.text)), false);
});

test("explicit correction instructions like 'Change the website to 8 pages' are confirmed modifications while tentative wording stays unclear", () => {
  const baseline = analyse({
    request: "Build a 5-page website. Add a contact form. Launch date is May 1.",
    answers: []
  });

  // Explicit correction instruction -> Confirmed Deliverable & Modified with source evidence
  const update = analyse({ request: "Change the website to 8 pages.", answers: [] });
  assert.equal(detectUpdateMode(baseline, update), "partial");
  const merged = mergeIncrementalUpdate(baseline, update);
  const diff = compareAnalyses(baseline, merged);

  assert.deepEqual(diff.counts, { Added: 0, Modified: 1, Removed: 0, Unchanged: 2 });
  assert.equal(diff.confirmedChangeCount, 1);
  assert.equal(diff.tentativeChangeCount, 0);

  const modified = diff.changes.find(c => c.changeType === "Modified");
  assert.equal(modified.previous.text, "Build a 5-page website.");
  assert.equal(modified.updated.text, "Change the website to 8 pages.");
  assert.equal(modified.updated.status, "Confirmed");
  assert.equal(modified.updated.kind, "Deliverable");
  assert.equal(modified.isConfirmedCommitment, true);
  assert.equal(
    baseline.documents[modified.previous.source.document].slice(modified.previous.source.start, modified.previous.source.end),
    "Build a 5-page website."
  );
  assert.equal(
    merged.documents[modified.updated.source.document].slice(modified.updated.source.start, modified.updated.source.end),
    "Change the website to 8 pages."
  );
  assert.ok(merged.checklist.some(f => f.text === "Change the website to 8 pages."));
  assert.ok(merged.checklist.some(f => f.text === "Add a contact form."));

  // Tentative correction instructions must remain Unclear and not confirmed commitments
  for (const tentativeText of [
    "Maybe change the website to 8 pages.",
    "Pending approval, update the website to 8 pages.",
    "Could we change the website to 8 pages?"
  ]) {
    const tentativeMerged = mergeIncrementalUpdate(baseline, analyse({ request: tentativeText, answers: [] }));
    const tentativeDiff = compareAnalyses(baseline, tentativeMerged);
    const mod = tentativeDiff.changes.find(c => c.changeType === "Modified");
    assert.ok(mod, `Expected Modified for: ${tentativeText}`);
    assert.equal(mod.updated.status, "Unclear");
    assert.equal(mod.isConfirmedCommitment, false);
    assert.equal(tentativeDiff.confirmedChangeCount, 0);
    assert.equal(tentativeDiff.tentativeChangeCount, 1);
    assert.equal(tentativeMerged.checklist.some(f => /8 pages/i.test(f.text)), false);
  }
});
