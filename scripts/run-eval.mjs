import fs from "node:fs";
import path from "node:path";
import { analyse } from "../lib/engine.mjs";

const datasetPath = path.resolve("tests/eval-dataset.json");
const dataset = JSON.parse(fs.readFileSync(datasetPath, "utf8"));

let passed = 0;
const failures = [];

for (const sample of dataset) {
  const result = analyse({ request: sample.text, answers: [] });
  const actual = {
    hasConfirmedDeliverable: result.checklist.length > 0,
    hasUnclear: result.findings.some(f => f.status === "Unclear"),
    hasConflict: result.questions.some(q => q.kind !== "Gap" && /^Which /i.test(q.question || ""))
  };

  const ok =
    actual.hasConfirmedDeliverable === sample.expected.hasConfirmedDeliverable &&
    actual.hasUnclear === sample.expected.hasUnclear &&
    actual.hasConflict === sample.expected.hasConflict;

  if (ok) {
    passed++;
  } else {
    failures.push({
      id: sample.id,
      text: sample.text,
      expected: sample.expected,
      actual,
      findings: result.findings.filter(f => f.source).map(f => ({ text: f.text, status: f.status, kind: f.kind, q: f.question }))
    });
  }
}

const accuracy = ((passed / dataset.length) * 100).toFixed(1);
console.log(`Evaluation: ${passed}/${dataset.length} passed (${accuracy}%)`);
if (failures.length) {
  console.log("\nFailed cases:");
  for (const f of failures) {
    console.log(`- ${f.id}: "${f.text}"`);
    console.log(`  Expected: ${JSON.stringify(f.expected)}`);
    console.log(`  Actual:   ${JSON.stringify(f.actual)}`);
  }
}
