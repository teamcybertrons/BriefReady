"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Play, RotateCcw, X } from "lucide-react";
import { analyse, compareAnalyses, mergeIncrementalUpdate } from "../lib/engine.mjs";
import { createVersion } from "../lib/versions.mjs";
import { applyItemDecision, approveBrief, getReviewSummary, reconcileItemReviews } from "../lib/review.mjs";
import { OriginButton } from "./ui/origin-button";

const DEMO_REQUEST =
  "Build a 5-page website. Include product catalog, shopping cart, Stripe payments and an admin dashboard. Budget is INR 20,000. Budget is INR 40,000. Delivery deadline: Friday. Also Monday works too. Target audience is small shop owners. Acceptance criteria: all pages pass QA. The client will supply copy and images.";

const STEPS = [
  "Client request",
  "Analysis",
  "Clarification",
  "Baseline",
  "Scope change",
  "Revision request",
  "Fresh approval",
] as const;

export function InteractiveDemoModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Memoize live engine computations once per modal session (no hardcoded output).
  const {
    initialAnalysis,
    clarified,
    baselineVer,
    diff,
    targetItem,
    revSummary,
    approvedOutcome,
  } = useMemo(() => {
    const initialAnalysis = analyse({ request: DEMO_REQUEST, answers: [] });

    const budgetQ = initialAnalysis.questions.find(q => /budget/i.test(q.question || ""));
    const dateQ = initialAnalysis.questions.find(q => /deadline|launch/i.test(q.question || ""));
    const demoAnswers = [
      ...(budgetQ ? [{ target: budgetQ.id, text: "Budget is INR 40,000." }] : []),
      ...(dateQ ? [{ target: dateQ.id, text: "Yes, Monday." }] : []),
    ];
    const clarified = analyse({ request: DEMO_REQUEST, answers: demoAnswers });

    const baselineResult = createVersion({
      versions: [],
      baselineId: null,
      request: DEMO_REQUEST,
      answers: demoAnswers,
      result: clarified,
      brief: clarified.brief,
      checked: [],
      setAsBaseline: true,
      now: () => "2026-12-19T02:00:00.000Z",
    });
    const baselineVer = baselineResult.ok ? baselineResult.version : null;

    const partialUpdate = analyse({ request: "Remove Stripe payments.", answers: [] });
    const merged = mergeIncrementalUpdate(clarified, partialUpdate);
    const diff = compareAnalyses(clarified, merged);

    const reviewInit = reconcileItemReviews(merged.findings, {}).itemReviews;
    const targetItem = merged.findings.find(f => /product catalog/i.test(f.text)) || merged.findings[0];
    const revReq = applyItemDecision({
      itemReviews: reviewInit,
      finding: targetItem,
      decision: "revision_requested",
      feedback: "Specify product filter categories before sign-off.",
      approvalRecord: null,
      now: () => "2026-12-19T02:02:00.000Z",
    });
    const revSummary = revReq.ok
      ? getReviewSummary({
          result: merged,
          itemReviews: revReq.itemReviews,
          approvalRecord: null,
          currentFingerprint: "demo-merged",
          reviewStarted: true,
        })
      : null;

    const correctedUpdate = analyse({
      request: "Include searchable product catalog with category filters.",
      answers: [],
    });
    const correctedMerged = mergeIncrementalUpdate(merged, correctedUpdate);
    const correctedReviews = reconcileItemReviews(
      correctedMerged.findings,
      revReq.ok ? revReq.itemReviews : {}
    ).itemReviews;
    const approvedAllReviews = Object.fromEntries(
      Object.entries(correctedReviews).map(([k, v]) => [k, { ...v, decision: "approved" as const, needsReapproval: false }])
    );
    const approvedOutcome = approveBrief({
      versions: baselineResult.ok ? baselineResult.versions : [],
      baselineId: baselineResult.ok ? baselineResult.baselineId : null,
      request: correctedMerged.documents.request,
      answers: [],
      result: correctedMerged,
      brief: correctedMerged.brief,
      checked: [],
      itemReviews: approvedAllReviews,
      approvalRecord: null,
      now: () => "2026-12-19T02:05:00.000Z",
    });

    return { initialAnalysis, clarified, baselineVer, diff, targetItem, revSummary, approvedOutcome };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive BriefReady Demo"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-6 text-foreground shadow-2xl md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-muted px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Isolated Interactive Demo · Live Engine
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              Step {step + 1} of {STEPS.length}: {STEPS[step]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo"
            className="theme shrink-0"
          >
            <X />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Demo steps">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-current={idx === step ? "step" : undefined}
              onClick={() => setStep(idx)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                idx === step
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {idx + 1}. {label}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-border bg-muted/60 p-5 text-sm">
          {step === 0 && (
            <>
              <p className="font-semibold">Realistic messy client request (does not affect your workspace):</p>
              <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{DEMO_REQUEST}</p>
            </>
          )}

          {step === 1 && (
            <>
              <p className="font-semibold">
                Live engine detected {initialAnalysis.confirmed} confirmed, {initialAnalysis.questions.length} open questions (readiness: {initialAnalysis.score}%).
              </p>
              <ul className="mt-3 space-y-1.5 text-muted-foreground">
                {initialAnalysis.questions.map(q => (
                  <li key={q.id}>• <strong>[{q.priority}]</strong> {q.question}</li>
                ))}
              </ul>
            </>
          )}

          {step === 2 && (
            <>
              <p className="font-semibold">
                Clarifications applied: budget resolved to INR 40,000, deadline resolved to Monday.
              </p>
              <p className="mt-1 text-muted-foreground">
                Readiness updated to <strong>{clarified.score}%</strong> · Open questions: <strong>{clarified.questions.length}</strong>.
              </p>
              <ul className="mt-3 space-y-1 text-muted-foreground">
                {clarified.findings.filter(f => f.status === "Confirmed").map(f => (
                  <li key={f.id}>• {f.text} {f.relatedSources?.length ? `(${f.relatedSources.length} historical source(s) preserved)` : ""}</li>
                ))}
              </ul>
            </>
          )}

          {step === 3 && baselineVer && (
            <>
              <p className="font-semibold">
                Baseline v{baselineVer.version} saved at {baselineVer.savedAt}.
              </p>
              <p className="mt-1 text-muted-foreground">
                Readiness: {baselineVer.result.score}% · Confirmed deliverables: {baselineVer.result.checklist.length}.
              </p>
            </>
          )}

          {step === 4 && (
            <>
              <p className="font-semibold">
                Partial update applied: “Remove Stripe payments.” (compound requirement split safely)
              </p>
              <p className="mt-1 text-muted-foreground">
                Added: {diff.counts.Added} · Modified: {diff.counts.Modified} · Removed: {diff.counts.Removed} · Unchanged: {diff.counts.Unchanged}
              </p>
              <ul className="mt-3 space-y-1 text-muted-foreground">
                {diff.changes.map(c => (
                  <li key={c.id}>
                    • <strong>{c.changeType}:</strong> {c.previous?.text ?? c.updated?.text}
                  </li>
                ))}
              </ul>
            </>
          )}

          {step === 5 && revSummary && (
            <>
              <p className="font-semibold">
                Revision requested on “{targetItem.text}” — status is now <strong>{revSummary.status}</strong>.
              </p>
              <p className="mt-1 text-muted-foreground">
                Final approval blocked: <strong>{revSummary.blockers.join(" ")}</strong>
              </p>
            </>
          )}

          {step === 6 && approvedOutcome.ok && (
            <>
              <p className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Requirement edited, reanalysed, re-approved, and saved as Version {approvedOutcome.version.version}.
              </p>
              <p className="mt-1 text-muted-foreground">
                Total versions preserved in history: <strong>{approvedOutcome.versions.length}</strong> (baseline v1 intact alongside approved v{approvedOutcome.version.version}).
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <OriginButton className="h-9 px-4 text-xs" onClick={() => setStep(0)}>
              <RotateCcw />Restart
            </OriginButton>
            {step > 0 && (
              <OriginButton className="h-9 px-4 text-xs" onClick={() => setStep(s => s - 1)}>
                Previous
              </OriginButton>
            )}
          </div>
          {step < STEPS.length - 1 ? (
            <OriginButton className="h-10 px-5 text-xs" onClick={() => setStep(s => s + 1)}>
              <Play />Next step<ArrowRight />
            </OriginButton>
          ) : (
            <OriginButton className="h-10 px-5 text-xs" onClick={onClose}>
              Done — back to workspace
            </OriginButton>
          )}
        </div>
      </div>
    </div>
  );
}
