"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Activity, ArrowDownToLine, ArrowRight, Check, CheckCheck, ClipboardList, Copy, FilePenLine, FileSearch, FileText, Layers3, ListChecks, LoaderCircle, LockKeyhole, MessageSquareText, Moon, ScanLine, Sun } from "lucide-react";
import type { Analysis, Answer, Finding, State } from "../lib/engine.mjs";

const states: State[] = ["Confirmed","Unclear","Missing"];
const tabs = [
  {name:"Requirements", icon:FileSearch}, {name:"Project brief", icon:FilePenLine},
  {name:"Checklist", icon:ListChecks}, {name:"Questions", icon:MessageSquareText}
] as const;
type Tab = typeof tabs[number]["name"];

function Evidence({item, result}:{item:Finding; result:Analysis}) {
  if (!item.source) return null;
  const {document:doc,start,end} = item.source;
  const source = result.documents[doc];
  return <details className="evidence"><summary>View source</summary><small>{doc === "request" ? "Original request" : "Client clarification"} · characters {start + 1}–{end}</small><p>{start > 80 ? "…" : ""}{source.slice(Math.max(0,start-80),start)}<mark>{source.slice(start,end)}</mark>{source.slice(end,end+80)}{end+80 < source.length ? "…" : ""}</p></details>;
}

function GlassArt() {
  return <div className="glass-art" aria-hidden="true">
    <svg width="0" height="0"><defs><filter id="rim"><feTurbulence type="fractalNoise" baseFrequency=".013 .026" numOctaves="2" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="11" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>
    <div className="halo"/><div className="sheet-stack"><i/><i/><i/><i><span/><span/><span/></i></div>
  </div>;
}

export default function Workspace() {
  const [request,setRequest] = useState("");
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
  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    setDark(!dark); document.documentElement.dataset.theme = theme;
    try {localStorage.setItem("briefready-dashboard-theme",theme);} catch {}
  }
  async function run(next:Answer[], reply = false) {
    if (active.current) return;
    if (request.trim().length < 3) { setError("Enter at least 3 characters to analyse a request."); sourceRef.current?.focus(); return; }
    active.current = true; setBusy(true); setError(""); setNotice("");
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
      setNotice(reply ? "Clarification applied. Your brief has been updated." : "Analysis complete.");
    } catch (e) {setError(e instanceof Error && e.name === "AbortError" ? "The request timed out. Try again." : e instanceof Error ? e.message : "Could not connect. Try again.");}
    finally {clearTimeout(timer);active.current=false;setBusy(false);}
  }
  async function copy() {
    try {await navigator.clipboard.writeText(brief);setNotice("Brief copied.");}
    catch {setError("Clipboard access is unavailable. Select and copy the brief in its editor.");}
  }
  function download() {
    const url = URL.createObjectURL(new Blob([brief],{type:"text/markdown;charset=utf-8"}));
    const link = document.createElement("a"); link.href=url; link.download="BriefReady-project-brief.md"; link.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1500);setNotice("Markdown export prepared.");
  }
  const counts = states.map(s=>result?.findings.filter(f=>f.status===s).length ?? 0);
  return <MotionConfig reducedMotion="user"><a className="skip" href="#request">Skip to request</a>
    <div className="dashboard-frame">
      <aside className="dashboard-rail" aria-label="BriefReady navigation">
        <a href="#top" className="brand"><span className="logo"><Layers3 size={22}/></span><span>BriefReady<small>Project workspace</small></span></a>
        <nav className="rail-nav" aria-label="Workspace views">
          <p>WORKSPACE</p>
          <a className="rail-home" href="#request" onClick={()=>setFilter("All")}><ScanLine/>Client request</a>
          {tabs.map(({name,icon:Icon})=><a key={name} href="#output" onClick={()=>{setTab(name);if(name==="Requirements")setFilter("All");}}><Icon/>{name}</a>)}
        </nav>
        <div className="rail-note"><span><LockKeyhole/> SESSION ONLY</span><h2>Keep the scope clear.</h2><p>Your request stays in this session. No external AI is used.</p><a href="#request">Open workspace <ArrowRight/></a></div>
      </aside>
      <div className="dashboard-main" id="top">
        <header className="nav-wrap"><nav className="nav-glass" aria-label="Main">
          <a className="top-location" href="#request"><ScanLine/><span>Brief workspace</span></a>
          <a className="context-pill" href="#output"><span className="dot Confirmed"/>Team Cybertrons</a>
          <button className="theme" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun/> : <Moon/>}</button>
        </nav></header>
        <main className="shell" aria-label="Brief workspace">
          <section className="hero"><div className="hero-text"><div className="overline">CodeEncoders / Round 2</div><h1>Brief workspace<span>.</span></h1><p>Turn a client request into a clear, evidence-backed project brief.</p></div><div className="hero-actions"><a className="primary" href="#request" onClick={()=>sourceRef.current?.focus({preventScroll:true})}><FileText/>Client request</a><a className="hero-secondary" href="#output"><ClipboardList/>View analysis</a></div></section>
          <div className="dashboard-metrics" aria-label="Analysis overview">
            <a className="metric-card metric-featured" href="#readiness"><div><span>Project readiness</span><span className="metric-arrow"><ArrowRight/></span></div><strong>{result ? result.score+"%" : "–"}</strong><small>{result ? "Confirmed findings" : "Awaiting request"}</small></a>
            {states.map((state,i)=><a className="metric-card" key={state} href="#output" onClick={()=>{setTab("Requirements");setFilter(state);}}><div><span>{state}</span><span className="metric-arrow"><ArrowRight/></span></div><strong>{counts[i]}</strong><small>{["Explicit requirements","Needs clarification","Decisions not yet made"][i]}</small></a>)}
          </div>
      <div className="desk"><section className="panel request" id="request"><div className="panel-head"><span className="icon-box"><FileText/></span><h2>Client request</h2></div><label htmlFor="client-text">Paste the client’s original message below.</label><textarea id="client-text" ref={sourceRef} disabled={busy} value={request} maxLength={16000} placeholder="What would your client like to build?" onChange={e=>{setRequest(e.target.value);setError("");setNotice("");}}/><div className="request-actions"><span className="counter">{request.length.toLocaleString("en-US")} / 16,000</span><button className="primary" disabled={busy} onClick={()=>run(stale ? [] : answers)}>{busy ? <LoaderCircle className="spin"/> : <ScanLine/>}{busy ? "Analysing…" : "Analyse request"}<ArrowRight/></button></div><small className="privacy"><LockKeyhole/>Session only · Processed without external AI</small></section>
      <aside className="panel readiness" id="readiness"><div className="panel-head"><span className="icon-box"><Activity/></span><h2>Project readiness</h2></div><div className="meter"><div className="score">{result ? result.score : "—"}<span>%</span></div><span>{result ? "Confirmed findings" : "Awaiting request"}</span></div><div className="meter-track" aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} className={result && i < Math.round(result.score*32/100) ? "filled" : ""}/>)}</div><div className="stat-list">{states.map((s,i)=><div key={s}><span><i className={"dot "+s}/>{s}</span><b>{counts[i]}</b></div>)}</div><details className="score-help"><summary>How is readiness calculated?</summary><p>Confirmed findings ÷ all confirmed, unclear and missing findings × 100, rounded to the nearest percent.{result && " Current calculation: "+result.confirmed+" ÷ "+result.total+" × 100."}</p></details></aside></div>
      <p aria-live="polite" className="feedback">{notice}</p>{error && <p role="alert" className="warning">{error}</p>}{stale && <p className="warning">The request has changed. Analyse it again to replace the previous results and clarifications.</p>}
      <section id="output" className="output"><div className="output-heading"><h2>Analysis workspace</h2><span><span className={"dot "+(result ? "Confirmed" : "idle")}/>{result ? stale ? "Previous analysis" : "Analysed" : "Awaiting input"}</span></div>
      <div className="tabbar" role="group" aria-label="Analysis views">{tabs.map(({name,icon:Icon})=><button key={name} aria-pressed={tab===name} onClick={()=>setTab(name)} className={tab===name ? "selected" : ""}><Icon/>{name}</button>)}</div>
      <motion.div key={tab} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} transition={{duration:.18}} className="output-body">
      {!result ? <div className="empty"><span className="empty-icon"><ClipboardList/></span><h3>{tab === "Requirements" ? "Your requirements will appear here" : tab+" will appear here"}</h3><p>Analyse a client request to get started.</p></div> :
      tab==="Requirements" ? <><div className="filters" aria-label="Filter requirements">{(["All",...states] as const).map(s=><button key={s} aria-pressed={s===filter} onClick={()=>setFilter(s)}>{s}</button>)}</div>{result.findings.filter(f=>filter==="All" || f.status===filter).map(f=><article className="finding" key={f.id}><div className="meta"><span className={"badge "+f.status}>{f.status}</span>{f.kind}</div><h3>{f.text}</h3><p>{f.reason}</p><Evidence item={f} result={result}/></article>)}{!result.findings.some(f=>filter==="All" || f.status===filter) && <p className="empty">No matching findings.</p>}</> :
      tab==="Project brief" ? <><div className="tools-row"><label htmlFor="brief">Editable project brief</label><div><button onClick={copy}><Copy/>Copy</button><button onClick={download}><ArrowDownToLine/>Export .md</button><button onClick={()=>window.print()}><FileText/>Print / PDF</button></div></div><textarea id="brief" className="brief-editor" disabled={busy} value={brief} onChange={e=>setBrief(e.target.value)}/>{prior && <details><summary>Previous edited draft</summary><pre>{prior}</pre></details>}</> :
      tab==="Checklist" ? <><div className="tools-row"><h3>Confirmed deliverables</h3><span>{checked.length} / {result.checklist.length} complete</span></div>{result.checklist.map(f=><label key={f.id} className="check-row"><input type="checkbox" checked={checked.includes(f.id)} onChange={()=>setChecked(v=>v.includes(f.id) ? v.filter(id=>id!==f.id) : [...v,f.id])}/><span>{f.text}</span></label>)}{!result.checklist.length && <p className="empty">No confirmed deliverables yet.</p>}</> :
      <>{!result.questions.length && <div className="empty"><CheckCheck/><h3>All questions resolved</h3></div>}{result.questions.map(f=><form className="finding" key={f.id} onSubmit={e=>{e.preventDefault();run([...answers,{target:f.id,text:drafts[f.id] || ""}],true);}}><div className="meta"><span className={"badge "+f.status}>{f.priority} priority</span>{f.status}</div><h3>{f.question}</h3><p>{f.text}</p><Evidence item={f} result={result}/><label htmlFor={"answer-"+f.id}>Client clarification</label><textarea id={"answer-"+f.id} required maxLength={1000} disabled={busy || stale} value={drafts[f.id]||""} onChange={e=>setDrafts({...drafts,[f.id]:e.target.value})}/><button className="secondary" disabled={busy || stale || !drafts[f.id]?.trim()}><Check/>Apply clarification</button></form>)}</>}
      </motion.div></section>
      <footer><span className="brand-small"><Layers3/>BriefReady</span><span>Team Cybertrons · CodeEncoders Hackathon · Round 2</span></footer>
    </main></div></div><article className="print-brief"><pre>{brief}</pre></article></MotionConfig>;
}