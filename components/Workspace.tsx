"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import MetaballLoader from "./ui/metaball-loader";
import { BlurFade } from "./ui/blur-fade";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import DEMO_REQUESTS from "../lib/demo-requests.json";
import { Activity, ArrowDownToLine, ArrowRight, Check, CheckCheck, ClipboardList, Copy, FilePenLine, FileSearch, FileText, Layers3, ListChecks, LoaderCircle, LockKeyhole, MessageSquareText, ScanLine, Shuffle } from "lucide-react";
import type { Analysis, Answer, Finding, State } from "../lib/engine.mjs";

const states: State[] = ["Confirmed","Unclear","Missing"];
const tabs = [
  {name:"Requirements", icon:FileSearch}, {name:"Project brief", icon:FilePenLine},
  {name:"Checklist", icon:ListChecks}, {name:"Questions", icon:MessageSquareText}
] as const;
type Tab = typeof tabs[number]["name"];

const SESSION_KEY = "briefready-analysis-v1";
type Session = { request: string; answers: Answer[]; result: Analysis | null; brief: string; prior: string; checked: string[] };


function Evidence({item, result}:{item:Finding; result:Analysis}) {
  if (!item.source) return null;
  const sources = [item.source,...(item.relatedSources ?? [])];
  return <details className="evidence"><summary>{sources.length>1 ? "View sources" : "View source"}</summary>{sources.map(({document:doc,start,end})=>{
    const source = result.documents[doc];
    if (source === undefined) return null;
    return <div key={doc+":"+start+":"+end}><small>{doc === "request" ? "Original request" : "Client clarification"} · characters {start + 1}–{end}</small><p>{start > 80 ? "…" : ""}{source.slice(Math.max(0,start-80),start)}<mark>{source.slice(start,end)}</mark>{source.slice(end,end+80)}{end+80 < source.length ? "…" : ""}</p></div>;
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
  const [demoAnnouncement,setDemoAnnouncement] = useState("");
  const [answers,setAnswers] = useState<Answer[]>([]);
  const [result,setResult] = useState<Analysis | null>(null);
  const [brief,setBrief] = useState("");
  const [prior,setPrior] = useState("");
  const [tab,setTab] = useState<Tab>("Requirements");
  const [filter,setFilter] = useState<State | "All">("All");
  const [drafts,setDrafts] = useState<Record<string,string>>({});
  const [checked,setChecked] = useState<string[]>([]);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [dark,setDark] = useState(false);
  const active = useRef(false);
  const sourceRef = useRef<HTMLTextAreaElement>(null);
  const stale = !!result && request !== result.documents.request;

  useEffect(()=>{
    let useDark = false;
    try { const stored = localStorage.getItem("briefready-dashboard-theme"); if (stored) useDark = stored === "dark"; } catch {}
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
    setHydrated(true);
  },[]);
  useEffect(()=>{
    if (!hydrated) return;
    try {sessionStorage.setItem(SESSION_KEY,JSON.stringify({request,answers,result,brief,prior,checked} satisfies Session));} catch {}
  },[hydrated,request,answers,result,brief,prior,checked]);
  useEffect(()=>{router.prefetch("/results");},[router]);
  useEffect(()=>{
    if (!showResults || !hydrated) return;
    setBusy(false);
    headingRef.current?.focus({preventScroll:true});
  },[showResults,hydrated]);
  useEffect(()=>{
    if (!busy) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return ()=>{document.body.style.overflow=previous;};
  },[busy]);

  function setTheme(theme: "light" | "dark") {
    setDark(theme === "dark"); document.documentElement.dataset.theme = theme;
    try {localStorage.setItem("briefready-dashboard-theme",theme);} catch {}
  }
  function loadDemoRequest() {
    const current = demoCursor.current ?? DEMO_REQUESTS.findIndex(demo => demo.text === request);
    let next = (current + 1) % DEMO_REQUESTS.length;
    if (DEMO_REQUESTS[next].text === request) next = (next + 1) % DEMO_REQUESTS.length;
    const demo = DEMO_REQUESTS[next];
    demoCursor.current = next;
    setRequest(demo.text);
    setError("");
    setNotice("");
    setDemoAnnouncement(`Demo ${next + 1} of ${DEMO_REQUESTS.length} loaded: ${demo.name}.`);
    if (sourceRef.current) sourceRef.current.scrollTop = 0;
  }
  async function run(next:Answer[], reply = false) {
    if (active.current) return;
    if (request.trim().length < 3) { setError("Enter at least 3 characters to analyse a request."); sourceRef.current?.focus(); return; }
    active.current = true; setBusy(true); setError(""); setNotice("");
    const started = performance.now();
    let navigating = false;
    const controller = new AbortController();
    const timer = window.setTimeout(()=>controller.abort(),25000);
    try {
      const response = await fetch("/api/analyse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({request,answers:next}),signal:controller.signal,cache:"no-store"});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Analysis failed. Try again.");
      const data:Analysis = payload;
      if (result && result.brief !== brief) setPrior(brief);
      if (!reply && stale && (!result || result.brief === brief)) setPrior("");
      setResult(data); setAnswers(next); setBrief(data.brief); setFilter("All");
      setChecked(previous=>reply ? previous.filter(id=>data.checklist.some(f=>f.id===id)) : []);
      if (!reply) {setDrafts({}); setTab("Requirements");}
      setNotice(reply ? "Clarification applied. Your brief has been updated." : "");
      if (!reply && !showResults) {
        const remaining = reducedMotion ? 0 : 700 - (performance.now() - started);
        if (remaining > 0) await new Promise<void>(resolve=>window.setTimeout(resolve,remaining));
        navigating = true;
        router.push("/results");
      }
    } catch (e) {setError(e instanceof Error && e.name === "AbortError" ? "The request timed out. Try again." : e instanceof Error ? e.message : "Could not connect. Try again.");}
    finally {clearTimeout(timer);active.current=false;if (!navigating) setBusy(false);}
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
  return <MotionConfig reducedMotion="user"><a className="skip" inert={busy} href={showResults ? "#output" : "#request"}>{showResults ? "Skip to results" : "Skip to request"}</a>
    <div className={"dashboard-frame without-rail "+(showResults ? "result-view" : "input-view")} inert={busy} aria-busy={busy}>

      <div className="dashboard-main" id="top">
        <header className="nav-wrap"><BlurFade as="nav" className="nav-glass" aria-label="Main" blur="4px" duration={.3}>
          <Link className="top-location" href={showResults ? "/#request" : "#request"}><ScanLine/><span>Brief workspace</span></Link>
          <span className="context-pill"><span className="dot Confirmed"/>Team Cybertrons</span>
          <AnimatedThemeToggler theme={dark ? "dark" : "light"} onThemeChange={setTheme}/>
        </BlurFade></header>
        <main className="shell" aria-label={showResults ? "Analysis results" : "Brief workspace"}>
          {showResults ? <BlurFade as="section" key="results-hero" className="hero result-hero" duration={.48}><div className="hero-text"><div className="section-eyebrow">BriefReady / Results</div><h1 ref={headingRef} tabIndex={-1}>Analysis results<span>.</span></h1><p>Review what’s confirmed, resolve open questions, and finish your project brief.</p></div><div className="hero-actions"><Link href="/#request" className="hero-secondary"><ArrowRight className="back-icon"/>Back to request</Link>{result && <button className="primary" onClick={()=>{setTab("Project brief");document.getElementById("output")?.scrollIntoView({block:"start"});}}><FilePenLine/>Open project brief</button>}</div></BlurFade> : <BlurFade as="section" key="request-hero" className="hero"><div className="hero-text"><div className="section-eyebrow">CodeEncoders / Round 2</div><h1>Brief workspace<span>.</span></h1><p>Turn a client request into a clear, evidence-backed project brief.</p></div>{result && <div className="hero-actions"><Link className="hero-secondary" href="/results"><ClipboardList/>View last analysis</Link></div>}</BlurFade>}
          {showResults && result && <BlurFade className="dashboard-metrics" aria-label="Analysis overview" delay={.05}>
            <a className="metric-card metric-featured" href="#output"><div><span>Project readiness</span><span className="metric-arrow"><ArrowRight/></span></div><strong>{result ? result.score+"%" : "–"}</strong><small>{result ? "Confirmed findings" : "Awaiting request"}</small></a>
            {states.map((state,i)=><a className="metric-card" key={state} href="#output" onClick={()=>{setTab("Requirements");setFilter(state);}}><div><span>{state}</span><span className="metric-arrow"><ArrowRight/></span></div><strong>{counts[i]}</strong><small>{["Explicit requirements","Needs clarification","Decisions not yet made"][i]}</small></a>)}
          </BlurFade>}
      {!showResults && <div className="desk"><BlurFade as="section" className="panel request" id="request" delay={.055}><div className="panel-head request-head"><span className="icon-box"><FileText/></span><h2>Client request</h2><button type="button" className="secondary demo-request" aria-controls="client-text" disabled={busy || !hydrated} onClick={loadDemoRequest}><Shuffle aria-hidden="true"/>Demo message</button></div><span className="sr-only" role="status">{demoAnnouncement}</span><label htmlFor="client-text">Paste the client’s original message below.</label><textarea id="client-text" ref={sourceRef} disabled={busy} value={request} maxLength={16000} placeholder="What would your client like to build?" onChange={e=>{setRequest(e.target.value);setError("");setNotice("");}}/><div className="request-actions"><span className="counter">{request.length.toLocaleString("en-US")} / 16,000</span><button className="primary" disabled={busy} onClick={()=>run(stale ? [] : answers)}>{busy ? <LoaderCircle className="spin"/> : <ScanLine/>}{busy ? "Analysing…" : "Analyse request"}<ArrowRight/></button></div><small className="privacy"><LockKeyhole/>Session only · Processed without external AI</small></BlurFade>
      <BlurFade as="aside" className="panel readiness" id="readiness" delay={.1}><div className="panel-head"><span className="icon-box"><Activity/></span><h2>Project readiness</h2></div><div className="meter"><div className="score">{result ? result.score : "—"}<span>%</span></div><span>{result ? "Confirmed findings" : "Awaiting request"}</span></div><div className="meter-track" aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} className={result && i < Math.round(result.score*32/100) ? "filled" : ""}/>)}</div><div className="stat-list">{states.map((s,i)=><div key={s}><span><i className={"dot "+s}/>{s}</span><b>{counts[i]}</b></div>)}</div><details className="score-help"><summary>How is readiness calculated?</summary><p>Confirmed findings ÷ all confirmed, unclear and missing findings × 100, rounded to the nearest percent.{result && " Current calculation: "+result.confirmed+" ÷ "+result.total+" × 100."}</p></details></BlurFade></div>}
      <p aria-live="polite" className="feedback">{notice}</p>{error && <BlurFade as="p" role="alert" className="warning" duration={.24} offset={3}>{error}</BlurFade>}{stale && <p className="warning">The request has changed. Analyse it again to replace the previous results and clarifications.</p>}
      {showResults && result && <BlurFade as="details" className="result-source" delay={.08}><summary>View original client request</summary><p>{result.documents.request}</p></BlurFade>}
      {showResults && <section id="output" className="output"><BlurFade delay={.09}><div className="output-heading"><h2>Analysis workspace</h2><span><span className={"dot "+(result ? "Confirmed" : "idle")}/>{result ? stale ? "Previous analysis" : "Analysed" : "Awaiting input"}</span></div>
      <div className="tabbar" role="group" aria-label="Analysis views">{tabs.map(({name,icon:Icon})=><button key={name} aria-pressed={tab===name} onClick={()=>setTab(name)} className={tab===name ? "selected" : ""}><Icon/>{name}</button>)}</div>
      </BlurFade>
      <BlurFade key={tab} className="output-body" duration={.3} blur="5px" offset={4} direction="up">
      {!result ? <div className="empty"><span className="empty-icon"><ClipboardList/></span><h3>{tab === "Requirements" ? "Your requirements will appear here" : tab+" will appear here"}</h3><p>{hydrated ? "Analyse a client request to get started." : "Loading this session’s results…"}</p>{hydrated && <Link className="secondary" href="/#request">Go to client request</Link>}</div> :
      tab==="Requirements" ? <><div className="filters" aria-label="Filter requirements">{(["All",...states] as const).map(s=><button key={s} aria-pressed={s===filter} onClick={()=>setFilter(s)}>{s}</button>)}</div>{result.findings.filter(f=>filter==="All" || f.status===filter).map(f=><article className="finding" key={f.id}><div className="meta"><span className={"badge "+f.status}>{f.status}</span>{f.kind}</div><h3>{f.text}</h3><p>{f.reason}</p><Evidence item={f} result={result}/></article>)}{!result.findings.some(f=>filter==="All" || f.status===filter) && <p className="empty">No matching findings.</p>}</> :
      tab==="Project brief" ? <><div className="tools-row"><label htmlFor="brief">Editable project brief</label><div><button onClick={copy}><Copy/>Copy</button><button onClick={download}><ArrowDownToLine/>Export .md</button><button onClick={()=>window.print()}><FileText/>Print / PDF</button></div></div><textarea id="brief" className="brief-editor" disabled={busy} value={brief} onChange={e=>setBrief(e.target.value)}/>{prior && <details><summary>Previous edited draft</summary><pre>{prior}</pre></details>}</> :
      tab==="Checklist" ? <><div className="tools-row"><h3>Confirmed deliverables</h3><span>{checked.length} / {result.checklist.length} complete</span></div>{result.checklist.map(f=><label key={f.id} className="check-row"><input type="checkbox" checked={checked.includes(f.id)} onChange={()=>setChecked(v=>v.includes(f.id) ? v.filter(id=>id!==f.id) : [...v,f.id])}/><span>{f.text}</span></label>)}{!result.checklist.length && <p className="empty">No confirmed deliverables yet.</p>}</> :
      <>{result.questions.length>0 && <div className="tools-row"><h3>Client questions</h3><div><button onClick={copyQuestions}><Copy/>Copy questions</button></div></div>}{!result.questions.length && <div className="empty"><CheckCheck/><h3>All questions resolved</h3></div>}{result.questions.map(f=><form className="finding" key={f.id} onSubmit={e=>{e.preventDefault();run([...answers,{target:f.id,text:drafts[f.id] || ""}],true);}}><div className="meta"><span className={"badge "+f.status}>{f.priority} priority</span>{f.status}</div><h3>{f.question}</h3><p>{f.relatedSources?.length ? f.reason : f.text}</p><Evidence item={f} result={result}/><label htmlFor={"answer-"+f.id}>Client clarification</label><textarea id={"answer-"+f.id} required maxLength={1000} disabled={busy || stale} value={drafts[f.id]||""} onChange={e=>setDrafts({...drafts,[f.id]:e.target.value})}/><button className="secondary" disabled={busy || stale || !drafts[f.id]?.trim()}><Check/>Apply clarification</button></form>)}</>}
      </BlurFade></section>}
      <BlurFade as="footer" key={showResults ? "results-footer" : "request-footer"} duration={.32} delay={.12}><span className="brand-small"><Layers3/>BriefReady</span><span>Team Cybertrons · CodeEncoders Hackathon · Round 2</span></BlurFade>
    </main></div></div><article className="print-brief"><pre>{brief}</pre></article>
    <AnimatePresence initial={false}>{busy && <motion.div key="analysis-stage" className="analysis-stage" role="status" aria-live="polite" initial={{opacity:0}} animate={{opacity:1,transition:{duration:reducedMotion ? 0 : .18}}} exit={{opacity:0,transition:{duration:reducedMotion ? 0 : .42,ease:[.33,0,.2,1]}}}><BlurFade className="analysis-stage-inner" duration={.33} blur="5px" direction="up"><MetaballLoader className="analysis-orbit" size={184} aria-hidden="true"/><div className="section-eyebrow">BriefReady</div><h2>{showResults ? "Updating your brief" : "Analysing your request"}</h2><p>{showResults ? "Applying your clarification to the project brief." : "Separating confirmed requirements, open questions and missing decisions."}</p></BlurFade></motion.div>}</AnimatePresence>
  </MotionConfig>;
}