"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import MetaballLoader from "./ui/metaball-loader";
import { BlurFade } from "./ui/blur-fade";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import { OriginButton } from "./ui/origin-button";
import { StatsBento } from "./ui/stats-bento";
import { InteractiveDemoModal } from "./InteractiveDemoModal";
import DEMO_REQUESTS from "../lib/demo-requests.json";
import { Activity, AlertTriangle, ArrowDownToLine, ArrowRight, Bookmark, BookmarkCheck, Check, CheckCheck, CheckCircle2, ClipboardList, Copy, Eye, FilePenLine, FileSearch, FileText, GitCompareArrows, History, Layers3, ListChecks, LoaderCircle, LockKeyhole, MessageSquareText, MessageSquareWarning, Play, RefreshCw, RotateCcw, ScanLine, ShieldCheck, Shuffle, Volume2, VolumeX, XCircle } from "lucide-react";
import { SOUND_STORAGE_KEY, playSound } from "../lib/sounds";
import { compareAnalyses, detectUpdateMode, mergeIncrementalUpdate, mergeSyncedBrief, prepareSyncedBriefAnalysis, replaceRequirementById } from "../lib/engine.mjs";
import type { Analysis, Answer, ChangeType, Finding, ScopeComparison, State, UpdateMode } from "../lib/engine.mjs";
import { VERSIONS_STORAGE_KEY, computeVersionFingerprint, createVersion, hasUnsavedChanges, parseVersionStore } from "../lib/versions.mjs";
import type { BriefVersion } from "../lib/versions.mjs";
import { REVIEW_STORAGE_KEY, applyItemDecision, approveAllPendingReviews, approveBrief, getReviewSummary, parseReviewStore, reconcileItemReviews } from "../lib/review.mjs";
import type { ApprovalRecord, ItemReview } from "../lib/review.mjs";

const states: State[] = ["Confirmed","Unclear","Missing"];
const changeTypes: ChangeType[] = ["Added","Modified","Removed","Unchanged"];
const tabs = [
  {name:"Requirements", icon:FileSearch}, {name:"Project brief", icon:FilePenLine},
  {name:"Checklist", icon:ListChecks}, {name:"Questions", icon:MessageSquareText},
  {name:"Scope changes", icon:GitCompareArrows}, {name:"Client review", icon:ShieldCheck},
  {name:"Version history", icon:History}
] as const;
type Tab = typeof tabs[number]["name"];

function formatTimestamp(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
  } catch {
    return iso;
  }
}

const SESSION_KEY = "briefready-analysis-v1";
type Session = { request: string; answers: Answer[]; result: Analysis | null; brief: string; prior: string; checked: string[] };


function PopItem({ index, children, baseDelay = 0.06 }: { index: number; children: React.ReactNode; baseDelay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.8, delay: baseDelay + Math.min(index, 12) * 0.06 }}
    >
      {children}
    </motion.div>
  );
}

function sourceLabel(doc: string) {
  if (doc === "request" || doc === "origin-request") return "Original request";
  if (doc === "baseline") return "Baseline request";
  if (doc === "update") return "Client update";
  if (doc === "brief-sync") return "Brief edit";
  if (doc.startsWith("revision-")) return "Revision edit";
  if (doc.startsWith("baseline-")) return "Baseline clarification";
  if (doc.startsWith("update-")) return "Update clarification";
  return "Client clarification";
}

function Evidence({item, result}:{item:Finding; result:Analysis}) {
  if (!item.source) return null;
  const sources = [item.source,...(item.relatedSources ?? [])];
  return <details className="evidence"><summary>{sources.length>1 ? "View sources" : "View source"}</summary>{sources.map(({document:doc,start,end})=>{
    const source = result.documents[doc];
    if (source === undefined) return null;
    return <div key={doc+":"+start+":"+end}><small>{sourceLabel(doc)} · characters {start + 1}–{end}</small><p>{start > 80 ? "…" : ""}{source.slice(Math.max(0,start-80),start)}<mark>{source.slice(start,end)}</mark>{source.slice(end,end+80)}{end+80 < source.length ? "…" : ""}</p></div>;
  })}</details>;
}

function GlassArt() {
  return <div className="glass-art" aria-hidden="true">
    <svg width="0" height="0"><defs><filter id="rim"><feTurbulence type="fractalNoise" baseFrequency=".013 .026" numOctaves="2" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="11" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>
    <div className="halo"/><div className="sheet-stack"><i/><i/><i/><i><span/><span/><span/></i></div>
  </div>;
}

export default function Workspace() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const showResults = usePathname() === "/results";
  const [hydrated,setHydrated] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [request,setRequest] = useState("");
  const demoCursor = useRef<number | null>(null);
  const demoTimer = useRef<number | null>(null);
  const [demoFading,setDemoFading] = useState(false);
  const [demoAnnouncement,setDemoAnnouncement] = useState("");
  const [answers,setAnswers] = useState<Answer[]>([]);
  const [result,setResult] = useState<Analysis | null>(null);
  const [brief,setBrief] = useState("");
  const [prior,setPrior] = useState("");
  const [tab,setTab] = useState<Tab>("Requirements");
  const [filter,setFilter] = useState<State | "All">("All");
  const [drafts,setDrafts] = useState<Record<string,string>>({});
  const [checked,setChecked] = useState<string[]>([]);
  const [versions,setVersions] = useState<BriefVersion[]>([]);
  const [baselineId,setBaselineId] = useState<string | null>(null);
  const [changeFilter,setChangeFilter] = useState<ChangeType | "All">("All");
  const [updatedDraft,setUpdatedDraft] = useState("");
  const [updateMode,setUpdateMode] = useState<"auto" | UpdateMode>("auto");
  const [inspectingVersionId,setInspectingVersionId] = useState<string | null>(null);
  const [pendingRestoreId,setPendingRestoreId] = useState<string | null>(null);
  const [itemReviews,setItemReviews] = useState<Record<string,ItemReview>>({});
  const [approvalRecord,setApprovalRecord] = useState<ApprovalRecord | null>(null);
  const [reviewStarted,setReviewStarted] = useState(false);
  const [openRevisionId,setOpenRevisionId] = useState<string | null>(null);
  const [revisionDrafts,setRevisionDrafts] = useState<Record<string,string>>({});
  const [editRevisionId,setEditRevisionId] = useState<string | null>(null);
  const [editRevisionDrafts,setEditRevisionDrafts] = useState<Record<string,string>>({});
  const [withdrawRevisionId,setWithdrawRevisionId] = useState<string | null>(null);
  const [withdrawDrafts,setWithdrawDrafts] = useState<Record<string,string>>({});
  const [demoOpen,setDemoOpen] = useState(false);
  const [savedFlash,setSavedFlash] = useState(false);
  const savedFlashTimer = useRef<number | null>(null);
  const [busy,setBusy] = useState(false);
  const [fullBusy,setFullBusy] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [dark,setDark] = useState(false);
  const [soundEnabled,setSoundEnabled] = useState(true);
  const active = useRef(false);
  const sourceRef = useRef<HTMLTextAreaElement>(null);
  const stale = !!result && request !== result.documents.request;

  useEffect(()=>{
    let useDark = false;
    try { const stored = localStorage.getItem("briefready-dashboard-theme"); if (stored) useDark = stored === "dark"; } catch {}
    try { const storedSound = localStorage.getItem(SOUND_STORAGE_KEY); if (storedSound === "false") setSoundEnabled(false); } catch {}
    setDark(useDark); document.documentElement.dataset.theme = useDark ? "dark" : "light";
  },[]);

  useEffect(()=>{
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const saved: Session = JSON.parse(raw);
        if (typeof saved.request === "string" && (!saved.result || (saved.result.documents && Array.isArray(saved.result.findings)))) {
          setRequest(saved.request); setResult(saved.result ?? null); setAnswers(saved.answers ?? []);
          setBrief(saved.brief ?? ""); setPrior(saved.prior ?? ""); setChecked(saved.checked ?? []);
        }
      }
    } catch {}
    try {
      const storedVersions = localStorage.getItem(VERSIONS_STORAGE_KEY);
      if (storedVersions) {
        const parsed = parseVersionStore(storedVersions);
        setVersions(parsed.versions);
        setBaselineId(parsed.baselineId);
      }
    } catch {}
    try {
      const storedReview = localStorage.getItem(REVIEW_STORAGE_KEY);
      if (storedReview) {
        const parsedReview = parseReviewStore(storedReview);
        setItemReviews(parsedReview.itemReviews);
        setApprovalRecord(parsedReview.approvalRecord);
        setReviewStarted(parsedReview.reviewStarted);
      }
    } catch {}
    setHydrated(true);
  },[]);
  useEffect(()=>{
    if (!hydrated) return;
    try {sessionStorage.setItem(SESSION_KEY,JSON.stringify({request,answers,result,brief,prior,checked} satisfies Session));} catch {}
  },[hydrated,request,answers,result,brief,prior,checked]);
  useEffect(()=>{
    if (!hydrated) return;
    try {localStorage.setItem(VERSIONS_STORAGE_KEY,JSON.stringify({versions,baselineId}));} catch {}
  },[hydrated,versions,baselineId]);
  useEffect(()=>{
    if (!hydrated) return;
    try {localStorage.setItem(REVIEW_STORAGE_KEY,JSON.stringify({itemReviews,approvalRecord,reviewStarted}));} catch {}
  },[hydrated,itemReviews,approvalRecord,reviewStarted]);
  useEffect(()=>{router.prefetch("/results");},[router]);
  useEffect(()=>{
    if (!showResults || !hydrated) return;
    setBusy(false);
    setFullBusy(false);
    headingRef.current?.focus({preventScroll:true});
  },[showResults,hydrated]);
  useEffect(()=>{
    if (!fullBusy) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return ()=>{document.body.style.overflow=previous;};
  },[fullBusy]);

  function setTheme(theme: "light" | "dark") {
    setDark(theme === "dark"); document.documentElement.dataset.theme = theme;
    try {localStorage.setItem("briefready-dashboard-theme",theme);} catch {}
    playSound("toggle", soundEnabled);
  }
  function toggleSound() {
    const next = !soundEnabled;
    setSoundEnabled(next);
    try {localStorage.setItem(SOUND_STORAGE_KEY, String(next));} catch {}
    if (next) playSound("toggle", true);
  }
  function loadDemoRequest() {
    playSound("click", soundEnabled);
    const current = demoCursor.current ?? DEMO_REQUESTS.findIndex(demo => demo.text === request);
    let next = (current + 1) % DEMO_REQUESTS.length;
    if (DEMO_REQUESTS[next].text === request) next = (next + 1) % DEMO_REQUESTS.length;
    const demo = DEMO_REQUESTS[next];
    demoCursor.current = next;
    setError("");
    setNotice("");
    if (demoTimer.current !== null) window.clearTimeout(demoTimer.current);
    if (reducedMotion || !request) {
      setRequest(demo.text);
      setDemoAnnouncement(`Demo ${next + 1} of ${DEMO_REQUESTS.length} loaded: ${demo.name}.`);
      if (sourceRef.current) sourceRef.current.scrollTop = 0;
      return;
    }
    setDemoFading(true);
    demoTimer.current = window.setTimeout(()=>{
      setRequest(demo.text);
      setDemoAnnouncement(`Demo ${next + 1} of ${DEMO_REQUESTS.length} loaded: ${demo.name}.`);
      if (sourceRef.current) sourceRef.current.scrollTop = 0;
      setDemoFading(false);
    }, 150);
  }
  async function run(next:Answer[], reply = false, overrideRequest?: string, keepTab = false) {
    if (active.current) return;
    const dedupedAnswers = Array.from(new Map(next.map(a => [a.target, a])).values());
    const targetRequest = overrideRequest ?? request;
    if (targetRequest.trim().length < 3) { setError("Enter at least 3 characters to analyse a request."); sourceRef.current?.focus(); return; }
    active.current = true; setBusy(true); if (!reply) setFullBusy(true); setError(""); setNotice("");
    playSound("analyse", soundEnabled);
    const started = performance.now();
    let navigating = false;
    const controller = new AbortController();
    const timer = window.setTimeout(()=>controller.abort(),25000);
    try {
      const response = await fetch("/api/analyse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({request:targetRequest,answers:dedupedAnswers}),signal:controller.signal,cache:"no-store"});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Analysis failed. Try again.");
      const rawData:Analysis = payload;
      const mergeBase = result ?? baselineVersion?.result ?? null;
      const resolvedMode = overrideRequest !== undefined && mergeBase
        ? (updateMode === "auto" ? detectUpdateMode(mergeBase, rawData) : updateMode)
        : "complete";
      const data:Analysis = overrideRequest !== undefined && mergeBase && resolvedMode === "partial"
        ? mergeIncrementalUpdate(mergeBase, rawData)
        : rawData;
      if (reply && result?.documents) {
        for (const [k, v] of Object.entries(result.documents)) {
          if (
            (k === "origin-request" || k === "baseline" || k === "update" || k === "brief-sync" ||
              k.startsWith("baseline-") || k.startsWith("update-") || k.startsWith("revision-")) &&
            !(k in data.documents)
          ) {
            data.documents[k] = v;
          }
        }
      }
      const nextRequestValue = overrideRequest !== undefined ? data.documents.request : request;
      const nextCheckedValue = reply ? checked.filter(id=>data.checklist.some(f=>f.id===id)) : [];
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
          request: nextRequestValue,
          answers: dedupedAnswers,
          result: data,
          brief: data.brief,
          prior: result && result.brief !== brief ? brief : (!reply && (stale || overrideRequest !== undefined) && (!result || result.brief === brief) ? "" : prior),
          checked: nextCheckedValue
        } satisfies Session));
      } catch {}
      if (result && result.brief !== brief) setPrior(brief);
      if (!reply && (stale || overrideRequest !== undefined) && (!result || result.brief === brief)) setPrior("");
      if (overrideRequest !== undefined) setRequest(data.documents.request);
      setResult(data); setAnswers(dedupedAnswers); setBrief(data.brief); setFilter("All");
      setChecked(previous=>reply ? previous.filter(id=>data.checklist.some(f=>f.id===id)) : []);
      const reconciled = reconcileItemReviews(data.findings, itemReviews);
      setItemReviews(reconciled.itemReviews);
      setOpenRevisionId(null);
      if (!reply) {setDrafts({}); if (!keepTab) setTab("Requirements");}
      setNotice(
        reply
          ? "Clarification applied. Your brief has been updated."
          : overrideRequest !== undefined
            ? (resolvedMode === "partial"
                ? "Partial client update merged with baseline (existing requirements preserved unless removed or replaced)."
                : "Complete revised brief analysed and compared against baseline.")
            : ""
      );
      playSound("success", soundEnabled);
      if (!reply && !showResults) {
        const remaining = reducedMotion ? 0 : 700 - (performance.now() - started);
        if (remaining > 0) await new Promise<void>(resolve=>window.setTimeout(resolve,remaining));
        navigating = true;
        router.push("/results");
        // Safety clear in case the App Router transition stalls or is interrupted.
        window.setTimeout(()=>{setBusy(false);setFullBusy(false);}, 1500);
      }
    } catch (e) {playSound("error", soundEnabled);setError(e instanceof Error && e.name === "AbortError" ? "The request timed out. Try again." : e instanceof Error ? e.message : "Could not connect. Try again.");}
    finally {clearTimeout(timer);active.current=false;if (!navigating) {setBusy(false);setFullBusy(false);}}
  }
  async function resolveRevisionWithEdit(finding: Finding, correctedText: string) {
    if (active.current || !result) return;
    const trimmed = correctedText.trim();
    if (trimmed.length < 3) {
      setError("Enter at least 3 characters for the corrected requirement.");
      return;
    }
    if (trimmed === finding.text.trim()) {
      setError("Update the requirement wording before resolving the revision.");
      return;
    }
    active.current = true; setBusy(true); setError(""); setNotice("");
    playSound("analyse", soundEnabled);
    try {
      const response = await fetch("/api/analyse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({request:trimmed,answers:[]}),cache:"no-store"});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not reanalyse the corrected requirement.");
      const updatedAnalysis = replaceRequirementById(result, finding.id, payload as Analysis);
      const reconciled = reconcileItemReviews(updatedAnalysis.findings, itemReviews);
      // Mark the replaced requirement(s) as Pending Review requiring fresh approval.
      const nextReviews = { ...reconciled.itemReviews };
      const revPrefix = `revision-${finding.id}-`;
      const updateIds = Object.keys(nextReviews).filter(
        id => id === finding.id || id.startsWith(revPrefix) || reconciled.changedApprovedIds.includes(id)
      );
      for (const id of updateIds) {
        nextReviews[id] = {
          ...nextReviews[id],
          decision: "pending",
          feedback: "",
          needsReapproval: true,
          updatedAt: new Date().toISOString()
        };
      }
      const nextChecked = checked.filter(id => updatedAnalysis.checklist.some(f => f.id === id));
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
          request: updatedAnalysis.documents.request,
          answers: [],
          result: updatedAnalysis,
          brief: updatedAnalysis.brief,
          prior,
          checked: nextChecked
        } satisfies Session));
      } catch {}
      setRequest(updatedAnalysis.documents.request);
      setAnswers([]);
      setResult(updatedAnalysis);
      setBrief(updatedAnalysis.brief);
      setChecked(previous => previous.filter(id => updatedAnalysis.checklist.some(f => f.id === id)));
      setItemReviews(nextReviews);
      setApprovalRecord(null);
      setReviewStarted(true);
      setEditRevisionId(null);
      setEditRevisionDrafts(prev => ({ ...prev, [finding.id]: "" }));
      playSound("success", soundEnabled);
      setNotice("Corrected requirement reanalysed and returned to Pending Review. Fresh approval is required.");
    } catch (e) {
      playSound("error", soundEnabled);
      setError(e instanceof Error ? e.message : "Could not connect. Try again.");
    } finally {
      active.current = false;
      setBusy(false);
    }
  }
  function saveVersion(setAsBaseline = false, customVersions = versions, customBaselineId = baselineId) {
    setError("");
    const outcome = createVersion({
      versions: customVersions,
      baselineId: customBaselineId,
      request,
      answers,
      result,
      brief,
      checked,
      setAsBaseline,
      approvalStatus: reviewSummary.status === "Approved" ? "Draft" : reviewSummary.status
    });
    if (!outcome.ok) {
      if (outcome.duplicateOf && setAsBaseline && outcome.duplicateOf.id !== customBaselineId) {
        setBaselineId(outcome.duplicateOf.id);
        setNotice(`Version ${outcome.duplicateOf.version} is now the active baseline.`);
        return { versions: customVersions, baselineId: outcome.duplicateOf.id };
      }
      setNotice(outcome.reason);
      return null;
    }
    setVersions(outcome.versions);
    setBaselineId(outcome.baselineId);
    playSound("success", soundEnabled);
    if (savedFlashTimer.current !== null) window.clearTimeout(savedFlashTimer.current);
    setSavedFlash(true);
    savedFlashTimer.current = window.setTimeout(()=>setSavedFlash(false), 2400);
    setNotice(
      outcome.baselineId === outcome.version.id
        ? `Saved Version ${outcome.version.version} as baseline.`
        : `Saved Version ${outcome.version.version} to history.`
    );
    return { versions: outcome.versions, baselineId: outcome.baselineId };
  }
  function restoreVersion(v: BriefVersion, saveCurrentFirst = false) {
    if (saveCurrentFirst && result) {
      saveVersion(false);
    }
    setRequest(v.request);
    setAnswers(v.answers);
    setResult(v.result);
    setBrief(v.brief);
    setChecked(v.checked);
    const reconciled = reconcileItemReviews(v.result.findings, itemReviews);
    setItemReviews(reconciled.itemReviews);
    setOpenRevisionId(null);
    setPrior("");
    setDrafts({});
    setPendingRestoreId(null);
    setInspectingVersionId(null);
    setError("");
    setNotice(`Restored Version ${v.version} to the active workspace.`);
  }
  async function syncBriefEdits() {
    if (active.current || !result) return;
    const { unchangedFindings, changedLines } = prepareSyncedBriefAnalysis(result, brief);
    if (!unchangedFindings.length && !changedLines.length) {
      setError("Edited brief has no valid requirements to synchronise.");
      return;
    }
    active.current = true; setBusy(true); setError(""); setNotice("");
    playSound("analyse", soundEnabled);
    try {
      let changedAnalysis: Analysis | null = null;
      if (changedLines.length > 0) {
        const response = await fetch("/api/analyse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({request:changedLines.join("\n"),answers:[]}),cache:"no-store"});
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Could not synchronise edited brief.");
        changedAnalysis = payload as Analysis;
      }
      const nextData = mergeSyncedBrief(result, brief, changedAnalysis);
      const reconciled = reconcileItemReviews(nextData.findings, itemReviews);
      const nextChecked = checked.filter(id => nextData.checklist.some(f => f.id === id));
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
          request: nextData.documents.request,
          answers: [],
          result: nextData,
          brief: nextData.brief,
          prior: "",
          checked: nextChecked
        } satisfies Session));
      } catch {}
      setRequest(nextData.documents.request);
      setAnswers([]);
      setResult(nextData);
      setBrief(nextData.brief);
      setPrior("");
      setChecked(previous => previous.filter(id => nextData.checklist.some(f => f.id === id)));
      setItemReviews(reconciled.itemReviews);
      if (reconciled.changedApprovedIds.length > 0) setApprovalRecord(null);
      playSound("success", soundEnabled);
      setNotice(
        reconciled.changedApprovedIds.length > 0
          ? "Brief edits synchronised. Changed requirements require fresh approval."
          : "Brief edits synchronised with structured requirements."
      );
    } catch (e) {
      playSound("error", soundEnabled);
      setError(e instanceof Error ? e.message : "Could not connect. Try again.");
    } finally {
      active.current = false; setBusy(false);
    }
  }
  function setItemDecision(finding: Finding, decision: "pending" | "approved" | "revision_requested", feedback = "", withdrawalReason = "") {
    const outcome = applyItemDecision({
      itemReviews,
      finding,
      decision,
      feedback,
      withdrawalReason,
      approvalRecord
    });
    if (!outcome.ok) {
      setError(outcome.reason);
      return;
    }
    setError("");
    setReviewStarted(true);
    setItemReviews(outcome.itemReviews);
    setApprovalRecord(outcome.approvalRecord);
    if (decision === "revision_requested") {
      setOpenRevisionId(null);
      setRevisionDrafts(prev => ({ ...prev, [finding.id]: "" }));
      setNotice("Revision request recorded with feedback.");
    } else if (decision === "approved") {
      setNotice("Requirement approved.");
    } else {
      setWithdrawRevisionId(null);
      setWithdrawDrafts(prev => ({ ...prev, [finding.id]: "" }));
      setNotice("Revision withdrawn. Item returned to Pending Review and requires fresh approval.");
    }
  }
  function approveAllPending() {
    if (!result) return;
    setError("");
    setReviewStarted(true);
    setItemReviews(prev => approveAllPendingReviews({
      reviewableItems: reviewSummary.reviewableItems,
      itemReviews: prev
    }).itemReviews);
    setNotice("All pending requirements approved.");
  }
  function handleApproveBrief() {
    setError("");
    const outcome = approveBrief({
      versions,
      baselineId,
      request,
      answers,
      result,
      brief,
      checked,
      itemReviews,
      approvalRecord
    });
    if (!outcome.ok) {
      if (outcome.duplicate) setNotice(outcome.reason);
      else setError(outcome.reason);
      return;
    }
    setVersions(outcome.versions);
    setBaselineId(outcome.baselineId);
    setItemReviews(outcome.itemReviews);
    setApprovalRecord(outcome.approvalRecord);
    setReviewStarted(true);
    playSound("success", soundEnabled);
    setNotice(`Approved and saved as Version ${outcome.version.version}.`);
  }
  async function copy() {
    try {await navigator.clipboard.writeText(brief);setNotice("Brief copied.");}
    catch {setError("Clipboard access is unavailable. Select and copy the brief in its editor.");}
  }

  async function copyQuestions() {
    if (!result?.questions.length) return;
    const text = result.questions.map((finding,index)=>(index+1)+". "+finding.question).join("\n");
    try {await navigator.clipboard.writeText(text);setError("");setNotice("Client questions copied.");}
    catch {setNotice("");setError("Clipboard access is unavailable. You can still select and copy the questions below.");}
  }
  function download() {
    const url = URL.createObjectURL(new Blob([brief],{type:"text/markdown;charset=utf-8"}));
    const link = document.createElement("a"); link.href=url; link.download="BriefReady-project-brief.md"; link.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1500);setNotice("Markdown export prepared.");
  }
  const counts = states.map(s=>result?.findings.filter(f=>f.status===s).length ?? 0);
  const baselineVersion = versions.find(v => v.id === baselineId) ?? null;
  const comparison: ScopeComparison | null = baselineVersion && result ? compareAnalyses(baselineVersion.result, result) : null;
  const unsaved = hasUnsavedChanges({ request, answers, brief, result, versions });
  const currentFingerprint = computeVersionFingerprint({ request, answers, brief });
  const savedMatchingVersion = versions.find(v => v.fingerprint === currentFingerprint) ?? null;
  const reviewSummary = getReviewSummary({ result, itemReviews, approvalRecord, currentFingerprint, reviewStarted, brief });
  return <MotionConfig reducedMotion="user"><a className="skip" inert={busy} href={showResults ? "#output" : "#request"}>{showResults ? "Skip to results" : "Skip to request"}</a>
    <div className={"dashboard-frame without-rail "+(showResults ? "result-view" : "input-view")} inert={busy} aria-busy={busy}>

      <div className="dashboard-main" id="top">
        <header className="nav-wrap"><BlurFade as="nav" className="nav-glass" aria-label="Main" blur="4px" duration={.3}>
          <Link className="top-location" href={showResults ? "/#request" : "#request"}><ScanLine/><span>Brief workspace</span></Link>
          <span className="context-pill"><span className="dot Confirmed"/>Team Cybertrons</span>
          <button type="button" className="theme" onClick={toggleSound} aria-pressed={soundEnabled} aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"} title={soundEnabled ? "Mute sounds" : "Enable sounds"}>{soundEnabled ? <Volume2/> : <VolumeX/>}</button>
          <AnimatedThemeToggler theme={dark ? "dark" : "light"} onThemeChange={setTheme}/>
        </BlurFade></header>
        <main className="shell" aria-label={showResults ? "Analysis results" : "Brief workspace"}>
          {showResults ? <BlurFade as="section" key="results-hero" className="hero result-hero" duration={.48}><div className="hero-text"><div className="section-eyebrow">BriefReady / Results</div><h1 ref={headingRef} tabIndex={-1}>Analysis results<span>.</span></h1><p>Review what’s confirmed, resolve open questions, and finish your project brief.</p></div><div className="hero-actions"><Link href="/#request" className="hero-secondary"><ArrowRight className="back-icon"/>Back to request</Link>{result && <OriginButton disabled={busy || stale} onClick={()=>saveVersion(!baselineVersion)}>{savedFlash ? <CheckCheck/> : savedMatchingVersion ? <CheckCircle2/> : baselineVersion ? <Bookmark/> : <BookmarkCheck/>}{savedFlash ? "Saved!" : savedMatchingVersion ? `Saved (v${savedMatchingVersion.version})` : baselineVersion ? "Save version" : "Save as baseline"}</OriginButton>}{result && <OriginButton onClick={()=>{setTab("Project brief");document.getElementById("output")?.scrollIntoView({block:"start"});}}><FilePenLine/>Open project brief</OriginButton>}</div></BlurFade> : <BlurFade as="section" key="request-hero" className="hero"><div className="hero-text"><div className="section-eyebrow">CodeEncoders / Round 3</div><h1>Brief workspace<span>.</span></h1><p>Turn a client request into a clear, evidence-backed project brief.</p></div><div className="hero-actions"><OriginButton onClick={()=>{playSound("click", soundEnabled); setDemoOpen(true);}}><Play/>Try Interactive Demo</OriginButton>{result && <Link className="hero-secondary" href="/results"><ClipboardList/>View last analysis</Link>}</div></BlurFade>}
          {showResults && result && <BlurFade delay={.05}>
            <StatsBento
              score={result.score}
              confirmed={counts[0]}
              total={result.total}
              unclear={counts[1]}
              missing={counts[2]}
              onSelectFilter={(state)=>{setTab("Requirements");setFilter(state);}}
            />
          </BlurFade>}
      {!showResults && <div className="desk"><BlurFade as="section" className="panel request" id="request" delay={.055}><div className="panel-head request-head"><span className="icon-box"><FileText/></span><h2>Client request</h2><OriginButton className="demo-request h-10 px-4" aria-controls="client-text" disabled={busy || !hydrated} onClick={loadDemoRequest}><Shuffle aria-hidden="true"/>Demo message</OriginButton></div><span className="sr-only" role="status">{demoAnnouncement}</span><label htmlFor="client-text">Paste the client’s original message below.</label><motion.textarea id="client-text" ref={sourceRef} disabled={busy} value={request} maxLength={16000} placeholder="What would your client like to build?" animate={{opacity:demoFading ? 0 : 1,filter:demoFading ? "blur(3px)" : "blur(0px)"}} transition={{duration:reducedMotion ? 0 : .16,ease:"easeInOut"}} onChange={e=>{setRequest(e.target.value);setError("");setNotice("");}}/><div className="request-actions"><span className="counter">{request.length.toLocaleString("en-US")} / 16,000</span><OriginButton className="cta-analyse" loading={busy} disabled={busy} onClick={()=>run(stale ? [] : answers)}>{busy ? <LoaderCircle className="spin"/> : <ScanLine/>}{busy ? "Analysing…" : "Analyse request"}<ArrowRight/></OriginButton></div><small className="privacy"><LockKeyhole/>Session only · Processed without external AI</small></BlurFade>
      <BlurFade as="aside" className="flex flex-col gap-3" id="readiness" delay={.1}>
        <div className="readiness-card-primary relative flex flex-col justify-between overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground">
          <div className="readiness-arc" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 10px)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 50% at 100% 0%, #000 70%, transparent 110%)",
              maskImage: "radial-gradient(ellipse 80% 50% at 100% 0%, #000 70%, transparent 110%)"
            }}
          />
          <div className="relative z-10">
            <span className="mb-4 inline-block rounded-full bg-primary-foreground/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground/80">
              Project Readiness
            </span>
            <div className="text-5xl font-bold tracking-tighter tabular-nums">{result ? `${result.score}%` : "—"}</div>
          </div>
          <p className="relative z-10 mt-4 text-xs text-primary-foreground/75">
            {result ? `${result.confirmed} of ${result.total} findings confirmed.` : "Awaiting client request."}
          </p>
          <div className="readiness-mini-bar relative z-10" aria-hidden="true">
            <i style={{ width: `${result ? result.score : 0}%` }} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {states.map((s,i)=><div key={s} className="rounded-3xl border border-border bg-muted p-4 text-center">
            <p className="text-xl font-bold tracking-tight text-foreground tabular-nums">{counts[i]}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{s}</p>
          </div>)}
        </div>
        <div className="rounded-3xl border border-border bg-card p-5">
          <details className="score-help !mt-0 !border-t-0 !pt-0"><summary>How is readiness calculated?</summary><p>Confirmed findings ÷ all confirmed, unclear and missing findings × 100, rounded to the nearest percent.{result && " Current calculation: "+result.confirmed+" ÷ "+result.total+" × 100."}</p></details>
        </div>
      </BlurFade></div>}
      <AnimatePresence>{notice && <motion.p key={notice} aria-live="polite" className="feedback feedback-toast" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.2}}><CheckCircle2 aria-hidden="true"/>{notice}</motion.p>}</AnimatePresence>{!notice && <p aria-live="polite" className="feedback"/>}{error && <BlurFade as="p" role="alert" className="warning" duration={.24} offset={3}>{error}</BlurFade>}{stale && <p className="warning">The request has changed. Analyse it again to replace the previous results and clarifications.</p>}
      {showResults && result && <BlurFade as="details" className="result-source" delay={.28}><summary>View original client request</summary><p>{result.documents.request}</p></BlurFade>}
      {showResults && <section id="output" className="output"><BlurFade delay={.32}><div className="output-heading"><h2>Analysis workspace</h2><div className="heading-statuses">{result && !stale && (()=>{
        if (result.questions.length > 0) return <button type="button" className="badge workflow-changes-requested" onClick={()=>{playSound("click", soundEnabled); setTab("Questions");}}>Next: Resolve {result.questions.length} clarification{result.questions.length === 1 ? "" : "s"} →</button>;
        if (!baselineVersion) return <button type="button" className="badge workflow-in-review" onClick={()=>{playSound("click", soundEnabled); setTab("Version history");}}>Next: Save baseline →</button>;
        if (reviewSummary.revisionCount > 0) return <button type="button" className="badge workflow-changes-requested" onClick={()=>{playSound("click", soundEnabled); setTab("Client review");}}>Next: Edit {reviewSummary.revisionCount} revision{reviewSummary.revisionCount === 1 ? "" : "s"} →</button>;
        if (!reviewSummary.isCurrentApproved) return <button type="button" className="badge workflow-in-review" onClick={()=>{playSound("click", soundEnabled); setTab("Client review");}}>Next: Approve brief →</button>;
        return null;
      })()}{result && <span className={"badge workflow-"+reviewSummary.status.toLowerCase().replace(/\s+/g,"-")}>{reviewSummary.status}</span>}<span><span className={"dot "+(result ? "Confirmed" : "idle")}/>{result ? stale ? "Previous analysis" : "Analysed" : "Awaiting input"}</span></div></div>
      <div className="tabbar" role="group" aria-label="Analysis views">{tabs.map(({name,icon:Icon})=>{const activeTab = tab===name; return <button key={name} aria-pressed={activeTab} onClick={()=>{if (!activeTab) playSound("click", soundEnabled); setTab(name);}} className={activeTab ? "selected" : ""}>{activeTab && <motion.span layoutId="active-workspace-tab" className="tab-pill" transition={{type:"spring",stiffness:420,damping:34}} aria-hidden="true"/>}<span className="tab-label"><Icon/>{name}</span></button>;})}</div>
      </BlurFade>
      <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={tab}
        className="output-body"
        initial={reducedMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
      {tab==="Version history" ? <>
        <div className="tools-row">
          <h3>Saved versions ({versions.length})</h3>
          <div>
            {result && <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>saveVersion(false)}><Bookmark/>Save version</OriginButton>}
            {result && <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>saveVersion(true)}><BookmarkCheck/>Save as baseline</OriginButton>}
          </div>
        </div>
        {!versions.length ? <div className="empty"><span className="empty-icon"><History/></span><h3>No saved versions yet</h3><p>{result ? "Save the current project brief as a baseline version to track future scope changes." : "Analyse a client request and save it as a baseline version."}</p>{result && <OriginButton disabled={busy || stale} onClick={()=>saveVersion(true)}><BookmarkCheck/>Save current as baseline</OriginButton>}</div> :
        versions.map((v, idx)=>{
          const isBaseline = v.id === baselineId;
          const isInspecting = inspectingVersionId === v.id;
          const isConfirmingRestore = pendingRestoreId === v.id;
          return <PopItem key={v.id} index={idx}><article className="finding version-card">
            <div className="meta">
              <span className={"badge "+(isBaseline ? "Confirmed" : "Unclear")}>v{v.version}{isBaseline ? " · Baseline" : ""}</span>
              <span className={"badge workflow-"+(v.approvalStatus || "Draft").toLowerCase().replace(/\s+/g,"-")}>{v.approvalStatus || "Draft"}</span>
              <span>{formatTimestamp(v.savedAt)}</span>
              {v.approvedAt && <span>Approved {formatTimestamp(v.approvedAt)}</span>}
              <span>{v.result.score}% readiness · {v.result.confirmed}/{v.result.total} confirmed</span>
            </div>
            <h3>{v.request.trim().split(/\r?\n/)[0].slice(0,110)}{v.request.trim().length > 110 ? "…" : ""}</h3>
            <div className="version-actions">
              <OriginButton className="h-9 px-3.5 text-xs" onClick={()=>setInspectingVersionId(isInspecting ? null : v.id)}><Eye/>{isInspecting ? "Hide version" : "View version"}</OriginButton>
              {!isBaseline && <OriginButton className="h-9 px-3.5 text-xs" onClick={()=>{setBaselineId(v.id);setNotice(`Version ${v.version} set as baseline.`);}}><BookmarkCheck/>Set as baseline</OriginButton>}
              <OriginButton className="h-9 px-3.5 text-xs" disabled={busy} onClick={()=>{
                if (unsaved) setPendingRestoreId(isConfirmingRestore ? null : v.id);
                else restoreVersion(v, false);
              }}><RotateCcw/>Restore to workspace</OriginButton>
            </div>
            {isConfirmingRestore && <div className="warning restore-confirm" role="alert">
              <p><AlertTriangle aria-hidden="true"/> Your active workspace has unsaved changes. Saving first prevents accidental data loss.</p>
              <div className="version-actions">
                {result && !stale && <OriginButton className="h-9 px-3.5 text-xs" onClick={()=>restoreVersion(v, true)}>Save current &amp; restore</OriginButton>}
                <OriginButton className="h-9 px-3.5 text-xs" onClick={()=>restoreVersion(v, false)}>Discard changes &amp; restore</OriginButton>
                <OriginButton className="h-9 px-3.5 text-xs" onClick={()=>setPendingRestoreId(null)}>Cancel</OriginButton>
              </div>
            </div>}
            {isInspecting && <div className="version-preview">
              <details open><summary>Saved project brief (v{v.version})</summary><pre>{v.brief}</pre></details>
              <details><summary>Saved client request (v{v.version})</summary><p>{v.request}</p></details>
            </div>}
          </article></PopItem>;
        })}
      </> :
      !result ? <div className="empty"><span className="empty-icon"><ClipboardList/></span><h3>{tab === "Requirements" ? "Your requirements will appear here" : tab+" will appear here"}</h3><p>{hydrated ? "Analyse a client request to get started." : "Loading this session’s results…"}</p>{hydrated && <Link className="secondary" href="/#request">Go to client request</Link>}</div> :
      tab==="Requirements" ? <><div className="filters" aria-label="Filter requirements">{(["All",...states] as const).map(s=>{const activeFilter = s===filter; return <button key={s} aria-pressed={activeFilter} onClick={()=>{if (!activeFilter) playSound("click", soundEnabled); setFilter(s);}}>{activeFilter && <motion.span layoutId="req-filter-pill" className="filter-pill" transition={{type:"spring",stiffness:420,damping:34}} aria-hidden="true"/>}<span className="filter-label">{s}</span></button>;})}</div><AnimatePresence mode="wait" initial={false}><motion.div key={filter} initial={reducedMotion ? false : {opacity:0,y:6}} animate={{opacity:1,y:0}} exit={reducedMotion ? {opacity:0} : {opacity:0,y:-4}} transition={{duration:reducedMotion ? 0 : .18,ease:[.22,1,.36,1]}}>{result.findings.filter(f=>filter==="All" || f.status===filter).map((f,idx)=><PopItem key={f.id} index={idx} baseDelay={0.02}><article className="finding"><div className="meta"><span className={"badge "+f.status}>{f.status}</span>{f.kind}</div><h3>{f.text}</h3><p>{f.reason}</p><Evidence item={f} result={result}/></article></PopItem>)}{!result.findings.some(f=>filter==="All" || f.status===filter) && <p className="empty">No matching findings.</p>}</motion.div></AnimatePresence></> :
      tab==="Project brief" ? <><div className="tools-row"><label htmlFor="brief">Editable project brief</label><div><OriginButton className="h-9 px-3.5 text-xs" onClick={copy}><Copy/>Copy</OriginButton><OriginButton className="h-9 px-3.5 text-xs" onClick={download}><ArrowDownToLine/>Export .md</OriginButton><OriginButton className="h-9 px-3.5 text-xs" onClick={()=>window.print()}><FileText/>Print / PDF</OriginButton></div></div>{reviewSummary.hasManualBriefDrift && <div className="review-banner" role="alert"><strong>Unsynchronised manual brief edits:</strong> Structured requirements remain the source of truth. Sync your edits or reset before approving.<div className="version-actions"><OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={syncBriefEdits}><RefreshCw/>Sync &amp; re-analyse edits</OriginButton><OriginButton className="h-9 px-3.5 text-xs" disabled={busy} onClick={()=>setBrief(result.brief)}>Reset to structured brief</OriginButton></div></div>}<textarea id="brief" className="brief-editor" disabled={busy} value={brief} onChange={e=>setBrief(e.target.value)}/>{prior && <details><summary>Previous edited draft</summary><pre>{prior}</pre></details>}</> :
      tab==="Checklist" ? <><div className="tools-row"><h3>Confirmed deliverables</h3><span>{checked.length} / {result.checklist.length} complete</span></div>{result.checklist.map((f,idx)=><PopItem key={f.id} index={idx}><label className="check-row"><input type="checkbox" checked={checked.includes(f.id)} onChange={()=>setChecked(v=>v.includes(f.id) ? v.filter(id=>id!==f.id) : [...v,f.id])}/><span>{f.text}</span></label></PopItem>)}{!result.checklist.length && <p className="empty">No confirmed deliverables yet.</p>}</> :
      tab==="Scope changes" ? <>
        {!baselineVersion ? <div className="empty"><span className="empty-icon"><GitCompareArrows/></span><h3>No baseline version saved</h3><p>Save the current project brief as a baseline version, then compare updated client requirements against it.</p><OriginButton disabled={busy || stale} onClick={()=>saveVersion(true)}><BookmarkCheck/>Save current as baseline</OriginButton></div> :
        <>
          <div className="baseline-banner">
            <div>
              <strong>Baseline: v{baselineVersion.version}</strong>
              <span>Saved {formatTimestamp(baselineVersion.savedAt)} · Readiness {baselineVersion.result.score}% → Current {result.score}%</span>
            </div>
            <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>saveVersion(false)}><Bookmark/>Save current as version</OriginButton>
          </div>
          <form className="finding updated-scope-form" onSubmit={e=>{e.preventDefault();run([],false,updatedDraft,true);}}>
            <label htmlFor="updated-client-text">Compare updated client requirements against Baseline v{baselineVersion.version}</label>
            <div className="filters" role="group" aria-label="Update handling mode">
              {([["auto","Auto-detect"],["partial","Partial client update"],["complete","Complete revised brief"]] as const).map(([mode,label])=>{const activeMode = updateMode===mode; return <button type="button" key={mode} aria-pressed={activeMode} onClick={()=>{if (!activeMode) playSound("click", soundEnabled); setUpdateMode(mode);}}>{activeMode && <motion.span layoutId="update-mode-pill" className="filter-pill" transition={{type:"spring",stiffness:420,damping:34}} aria-hidden="true"/>}<span className="filter-label">{label}</span></button>;})}
            </div>
            <textarea id="updated-client-text" maxLength={16000} disabled={busy} value={updatedDraft} placeholder="Paste a partial client update (e.g. “Also add a blog” or “Remove the contact form”) or a complete revised brief…" onChange={e=>setUpdatedDraft(e.target.value)}/>
            <div className="version-actions">
              <OriginButton type="submit" loading={busy} disabled={busy || updatedDraft.trim().length < 3}><GitCompareArrows/>Analyse &amp; compare against baseline</OriginButton>
              <OriginButton className="h-10 px-4 text-xs" disabled={busy} onClick={()=>setUpdatedDraft(request)}>Load current request into editor</OriginButton>
            </div>
          </form>
          {comparison && <>
            {comparison.tentativeChangeCount > 0 && <p className="warning" role="status"><AlertTriangle aria-hidden="true"/> {comparison.tentativeChangeCount} unclear or tentative {comparison.tentativeChangeCount === 1 ? "change is" : "changes are"} not treated as confirmed commitments.</p>}
            <div className="filters" aria-label="Filter scope changes">
              {([["All", comparison.changes.length], ...changeTypes.map(t => [t, comparison.counts[t]] as const)] as const).map(([type, count])=>{const activeChange = changeFilter===type; return <button type="button" key={type} aria-pressed={activeChange} onClick={()=>{if (!activeChange) playSound("click", soundEnabled); setChangeFilter(type);}}>{activeChange && <motion.span layoutId="change-filter-pill" className="filter-pill" transition={{type:"spring",stiffness:420,damping:34}} aria-hidden="true"/>}<span className="filter-label">{type} ({count})</span></button>;})}
            </div>
            {comparison.changes.filter(c=>changeFilter==="All" || c.changeType===changeFilter).map((c,idx)=><PopItem key={c.id} index={idx}><article className="finding diff-card">
              <div className="meta">
                <span className={"badge diff-"+c.changeType}>{c.changeType}</span>
                {!c.isConfirmedCommitment && c.changeType!=="Unchanged" && <span className="badge Unclear">Tentative · Not confirmed</span>}
                <span>{c.updated?.kind ?? c.previous?.kind}</span>
              </div>
              <p className="diff-summary">{c.summary}</p>
              <div className="diff-columns">
                <div className="diff-col">
                  <small>Previous (Baseline v{baselineVersion.version})</small>
                  {c.previous ? <>
                    <div className="meta"><span className={"badge "+c.previous.status}>{c.previous.status}</span>{c.previous.kind}</div>
                    <h3>{c.previous.text}</h3>
                    <p>{c.previous.reason}</p>
                    <Evidence item={c.previous} result={baselineVersion.result}/>
                  </> : <p className="diff-empty">Not present in baseline.</p>}
                </div>
                <div className="diff-col">
                  <small>Updated</small>
                  {c.updated ? <>
                    <div className="meta"><span className={"badge "+c.updated.status}>{c.updated.status}</span>{c.updated.kind}</div>
                    <h3>{c.updated.text}</h3>
                    <p>{c.updated.reason}</p>
                    <Evidence item={c.updated} result={result}/>
                  </> : <p className="diff-empty">Not present in updated requirements.</p>}
                </div>
              </div>
            </article></PopItem>)}
            {!comparison.changes.some(c=>changeFilter==="All" || c.changeType===changeFilter) && <p className="empty">No matching scope changes.</p>}
          </>}
        </>}
      </> :
      tab==="Client review" ? <>
        <div className="review-disclosure" role="note">
          <LockKeyhole aria-hidden="true"/>
          <div>
            <strong>Local session approval</strong>
            <p>Approvals and revision feedback are saved locally in this browser. BriefReady does not host a remote client portal or generate shareable external review links.</p>
          </div>
        </div>
        <div className="baseline-banner review-summary-bar">
          <div>
            <div className="meta">
              <span className={"badge workflow-"+reviewSummary.status.toLowerCase().replace(/\s+/g,"-")}>{reviewSummary.status}</span>
              {reviewSummary.isCurrentApproved && approvalRecord && <span>Approved Version {approvalRecord.version} · {formatTimestamp(approvalRecord.approvedAt)}</span>}
            </div>
            <span>{reviewSummary.approvedCount} approved · {reviewSummary.revisionCount} changes requested · {reviewSummary.pendingCount} pending · {reviewSummary.unresolvedClarifications} open clarifications</span>
          </div>
          <div className="version-actions">
            {reviewSummary.status === "Draft" && <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>{setReviewStarted(true);setNotice("Review started. Status is now In Review.");}}>Start review</OriginButton>}
            {reviewSummary.pendingCount > 0 && <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={approveAllPending}><CheckCheck/>Approve all pending</OriginButton>}
            <OriginButton disabled={busy || stale || !reviewSummary.canApprove || reviewSummary.isCurrentApproved} onClick={handleApproveBrief}><ShieldCheck/>{reviewSummary.isCurrentApproved ? "Approved" : "Approve brief"}</OriginButton>
          </div>
        </div>
        {reviewSummary.reapprovalRequired && approvalRecord && <p className="warning" role="status"><AlertTriangle aria-hidden="true"/> Requirements or brief content changed after Version {approvalRecord.version} was approved. Review the changes and re-approve.</p>}
        {!reviewSummary.canApprove && <div className="warning review-blockers" role="status">
          <p><XCircle aria-hidden="true"/> Final approval is blocked until the following items are resolved:</p>
          <ul>{reviewSummary.blockers.map(b=><li key={b}>{b}</li>)}</ul>
        </div>}
        {result.questions.length > 0 && <section className="review-section" aria-label="Pending client clarifications">
          <h3>Pending client clarifications ({result.questions.length})</h3>
          {result.questions.map(f=><form className="finding" key={"review-q-"+f.id} onSubmit={e=>{e.preventDefault();run([...answers,{target:f.id,text:drafts[f.id] || ""}],true,undefined,true);}}><div className="meta"><span className={"badge "+f.status}>{f.priority} priority</span>{f.status}</div><h4>{f.question}</h4><p>{f.relatedSources?.length ? f.reason : f.text}</p><Evidence item={f} result={result}/><label htmlFor={"review-answer-"+f.id}>Client clarification</label><textarea id={"review-answer-"+f.id} required maxLength={1000} disabled={busy || stale} value={drafts[f.id]||""} onChange={e=>setDrafts({...drafts,[f.id]:e.target.value})}/><OriginButton type="submit" className="mt-2 h-10 px-4 text-xs" disabled={busy || stale || !drafts[f.id]?.trim()}><Check/>Apply clarification</OriginButton></form>)}
        </section>}
        <section className="review-section" aria-label="Item-level review">
          <h3>Requirement sign-off ({reviewSummary.reviewableItems.length})</h3>
          {reviewSummary.reviewableItems.map((f,idx)=>{
            const rev = itemReviews[f.id];
            const decision = rev?.decision ?? "pending";
            const isRevisionOpen = openRevisionId === f.id;
            return <PopItem key={"rev-"+f.id} index={idx}><article className="finding review-item">
              <div className="meta">
                <span className={"badge "+f.status}>{f.status}</span>
                <span className={"badge review-"+decision}>{decision === "approved" ? "Approved" : decision === "revision_requested" ? "Changes requested" : rev?.needsReapproval ? "Pending review · Re-approval required" : "Pending review"}</span>
                <span>{f.kind}</span>
              </div>
              <h3>{f.text}</h3>
              <p>{f.reason}</p>
              <Evidence item={f} result={result}/>
              {decision === "revision_requested" && rev?.feedback && <div className="revision-note">
                <strong>Revision feedback:</strong> {rev.feedback}
                {rev.updatedAt && <small>Recorded {formatTimestamp(rev.updatedAt)}</small>}
              </div>}
              <div className="version-actions">
                <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale || decision === "approved" || decision === "revision_requested"} onClick={()=>setItemDecision(f,"approved")}><CheckCircle2/>{decision === "approved" ? "Approved" : "Approve item"}</OriginButton>
                <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>{setOpenRevisionId(isRevisionOpen ? null : f.id);if (!isRevisionOpen && rev?.feedback) setRevisionDrafts(prev=>({...prev,[f.id]:rev.feedback}));}}><MessageSquareWarning/>{isRevisionOpen ? "Cancel revision" : "Request revision"}</OriginButton>
                {decision === "revision_requested" && <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>{setEditRevisionId(editRevisionId === f.id ? null : f.id);if (editRevisionId !== f.id) setEditRevisionDrafts(prev=>({...prev,[f.id]:prev[f.id] ?? f.text}));}}><FilePenLine/>{editRevisionId === f.id ? "Cancel edit" : "Edit & resolve revision"}</OriginButton>}
                {decision === "revision_requested" && <OriginButton className="h-9 px-3.5 text-xs" disabled={busy || stale} onClick={()=>setWithdrawRevisionId(withdrawRevisionId === f.id ? null : f.id)}>{withdrawRevisionId === f.id ? "Cancel withdraw" : "Withdraw revision"}</OriginButton>}
              </div>
              {withdrawRevisionId === f.id && <form className="revision-form" onSubmit={e=>{e.preventDefault();setItemDecision(f,"pending","",withdrawDrafts[f.id] || "");}}>
                <label htmlFor={"rev-withdraw-"+f.id}>Reason for withdrawing revision request (returns item to Pending Review)</label>
                <textarea id={"rev-withdraw-"+f.id} required maxLength={500} disabled={busy} value={withdrawDrafts[f.id] || ""} placeholder="Explain why this revision request is intentionally withdrawn…" onChange={e=>setWithdrawDrafts({...withdrawDrafts,[f.id]:e.target.value})}/>
                <OriginButton type="submit" className="h-10 px-4 text-xs" disabled={busy || (withdrawDrafts[f.id] || "").trim().length < 3}>Record withdrawal &amp; return to Pending Review</OriginButton>
              </form>}
              {editRevisionId === f.id && <form className="revision-form" onSubmit={e=>{e.preventDefault();resolveRevisionWithEdit(f,editRevisionDrafts[f.id] ?? f.text);}}>
                <label htmlFor={"rev-edit-"+f.id}>Corrected requirement wording (reanalysed before returning to Pending Review)</label>
                <textarea id={"rev-edit-"+f.id} required maxLength={1000} disabled={busy} value={editRevisionDrafts[f.id] ?? f.text} onChange={e=>setEditRevisionDrafts({...editRevisionDrafts,[f.id]:e.target.value})}/>
                <OriginButton type="submit" className="h-10 px-4 text-xs" disabled={busy || !(editRevisionDrafts[f.id] ?? f.text).trim()}>{busy ? <LoaderCircle className="spin"/> : <Check/>}Reanalyse &amp; return to Pending Review</OriginButton>
              </form>}
              {isRevisionOpen && <form className="revision-form" onSubmit={e=>{e.preventDefault();setItemDecision(f,"revision_requested",revisionDrafts[f.id] || "");}}>
                <label htmlFor={"rev-feedback-"+f.id}>Revision feedback</label>
                <textarea id={"rev-feedback-"+f.id} required maxLength={1000} disabled={busy} value={revisionDrafts[f.id] || ""} placeholder="Describe what needs to be changed or clarified for this requirement…" onChange={e=>setRevisionDrafts({...revisionDrafts,[f.id]:e.target.value})}/>
                <OriginButton type="submit" className="h-10 px-4 text-xs" disabled={busy || !(revisionDrafts[f.id] || "").trim()}>Submit revision request</OriginButton>
              </form>}
            </article></PopItem>;
          })}
        </section>
      </> :
      <>{result.questions.length>0 && <div className="tools-row"><h3>Client questions</h3><div><OriginButton className="h-9 px-3.5 text-xs" onClick={copyQuestions}><Copy/>Copy questions</OriginButton></div></div>}{!result.questions.length && <div className="empty"><CheckCheck/><h3>All questions resolved</h3></div>}{result.questions.map((f,idx)=><PopItem key={f.id} index={idx}><form className="finding" onSubmit={e=>{e.preventDefault();run([...answers,{target:f.id,text:drafts[f.id] || ""}],true);}}><div className="meta"><span className={"badge "+f.status}>{f.priority} priority</span>{f.status}</div><h3>{f.question}</h3><p>{f.relatedSources?.length ? f.reason : f.text}</p><Evidence item={f} result={result}/><label htmlFor={"answer-"+f.id}>Client clarification</label><textarea id={"answer-"+f.id} required maxLength={1000} disabled={busy || stale} value={drafts[f.id]||""} onChange={e=>setDrafts({...drafts,[f.id]:e.target.value})}/><OriginButton type="submit" className="mt-2 h-10 px-4 text-xs" disabled={busy || stale || !drafts[f.id]?.trim()}><Check/>Apply clarification</OriginButton></form></PopItem>)}</>}
      </motion.div></AnimatePresence></section>}
      <BlurFade as="footer" key={showResults ? "results-footer" : "request-footer"} duration={.32} delay={.12}><span className="brand-small"><Layers3/>BriefReady</span></BlurFade>
    </main></div></div><article className="print-brief"><pre>{brief}</pre></article>
    <AnimatePresence initial={false}>{fullBusy && <motion.div key="analysis-stage" className="analysis-stage" role="status" aria-live="polite" initial={{opacity:0}} animate={{opacity:1,transition:{duration:reducedMotion ? 0 : .18}}} exit={{opacity:0,transition:{duration:reducedMotion ? 0 : .42,ease:[.33,0,.2,1]}}}><BlurFade className="analysis-stage-inner" duration={.33} blur="5px" direction="up"><MetaballLoader className="analysis-orbit" size={184} aria-hidden="true"/><div className="section-eyebrow">BriefReady</div><h2>{showResults ? "Updating your brief" : "Analysing your request"}</h2></BlurFade></motion.div>}</AnimatePresence>
    {demoOpen && <InteractiveDemoModal onClose={()=>setDemoOpen(false)} />}
  </MotionConfig>;
}