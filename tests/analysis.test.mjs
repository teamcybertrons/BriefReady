import test from "node:test";
import assert from "node:assert/strict";
import {analyse,validate,InputError} from "../lib/engine.mjs";

test("confirmed checklist includes only explicit deliverables",()=>{
  const r=analyse({request:"Build a search page. Maybe include maps. No account creation. Budget is $500."});
  assert.deepEqual(r.checklist.map(f=>f.text),["Build a search page."]);
  assert.equal(r.findings.find(f=>f.text==="No account creation.").kind,"Exclusion");
  assert.equal(r.confirmed,3);
});
test("a missing item never has an invented quote",()=>{
  const r=analyse({request:"We are a charity."});
  assert.equal(r.findings.filter(f=>f.status==="Missing").length,4);
  assert.ok(r.findings.filter(f=>f.status==="Missing").every(f=>f.source===null));
  assert.equal(r.checklist.length,0);
});
test("UTF-16 evidence survives repeated phrases, emoji, CRLF and decimals",()=>{
  const request="📄 Notes\r\n- Build a page.\r\n- Build a page.\nBudget is $30.50.";
  const r=analyse({request});
  for(const f of r.findings.filter(f=>f.source)) assert.equal(request.slice(f.source.start,f.source.end),f.text);
  assert.equal(new Set(r.findings.map(f=>f.id)).size,r.total);
  assert.ok(r.findings.some(f=>f.text==="Budget is $30.50."));
});
test("vague, conditional and negative statements stay off the checklist",()=>{
  for(const request of ["Build a modern website.","Build a page if approved.","We need a store without checkout.","Do not add maps.","Could you build a dashboard?","Optional features:\n- Build a map."]) assert.equal(analyse({request}).checklist.length,0);
});
test("overlapping exclusions block conflicting instructions",()=>{
  const r=analyse({request:"Add maps. No maps."});
  assert.equal(r.checklist.length,0);
  assert.ok(r.questions.some(f=>f.text==="Add maps."));
});
test("a clarification replaces a question and preserves both sources",()=>{
  const request="Maybe add maps.";
  const first=analyse({request});
  const text="Include an offline street map.";
  const id=first.questions.find(f=>f.source).id;
  const r=analyse({request,answers:[{target:id,text}]});
  assert.equal(r.documents.request,request);
  assert.equal(r.checklist[0].text,text);
  assert.equal(r.documents[r.checklist[0].source.document],text);
  assert.ok(!r.questions.some(f=>f.id===id));
  assert.ok(!r.findings.some(f=>f.id==="gap-scope"));
});
test("a clarification can remain tentative and be answered again",()=>{
  const request="Maybe add maps.";
  const id=analyse({request}).questions[0].id;
  const answers=[{target:id,text:"Possibly add street maps."}];
  const revised=analyse({request,answers});
  assert.equal(revised.checklist.length,0);
  const follow=revised.questions.find(f=>f.source).id;
  const r=analyse({request,answers:[...answers,{target:follow,text:"Exclude maps."}]});
  assert.equal(r.checklist.length,0);
  assert.ok(r.brief.includes("Exclude maps."));
});
test("a missing audience answer becomes a detail",()=>{
  const r=analyse({request:"Build a directory.",answers:[{target:"gap-audience",text:"Museum staff."}]});
  assert.ok(r.findings.some(f=>f.text==="Museum staff." && f.kind==="Constraint"));
  assert.equal(r.checklist.length,1);
});
test("readiness is the stated ratio and high-priority questions come first",()=>{
  const r=analyse({request:"Build a form. Maybe add uploads."});
  assert.equal(r.score,Math.round(100*r.confirmed/r.total));
  assert.equal(r.questions[0].priority,"High");
  assert.deepEqual(r,analyse({request:"Build a form. Maybe add uploads."}));
});
test("fully specified request has no open questions",()=>{
  const r=analyse({request:"Create a CSV export. Target audience: analysts. Deadline: Friday. Acceptance criteria: CSV opens in Excel."});
  assert.equal(r.score,100);
  assert.equal(r.questions.length,0);
});
test("invalid input, oversize payloads and stale answers are rejected",()=>{
  for(const payload of [null,{}, {request:"  "},{request:"---"},{request:"x".repeat(16001)},{request:"Build maps.",answers:{}},{request:"Build maps.",answers:[{target:"gap-timing",text:"x".repeat(1001)}]}]) assert.throws(()=>validate(payload),InputError);
  assert.throws(()=>analyse({request:"Build maps.",answers:[{target:"stale",text:"Ship it."}]}),InputError);
  assert.throws(()=>analyse({request:"Build a page.\n".repeat(201)}),InputError);
});
test("markup is retained as plain source text",()=>{
  const r=analyse({request:"Include a <script> example."});
  assert.equal(r.checklist[0].text,"Include a <script> example.");
});
test("mixed requests preserve the definite clause",()=>{
  const r=analyse({request:"Build a directory and maybe add maps."});
  assert.deepEqual(r.checklist.map(f=>f.text),["Build a directory"]);
  assert.equal(r.questions[0].text,"maybe add maps.");
});
test("a bare yes does not resolve a missing detail",()=>{
  const r=analyse({request:"Build a directory.",answers:[{target:"gap-timing",text:"Yes."}]});
  assert.ok(r.questions.some(f=>f.text==="Yes."));
});
