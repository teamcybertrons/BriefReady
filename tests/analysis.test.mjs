import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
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
  for(const request of ["Build a page if approved.","We need a store without checkout.","Do not add maps.","Could you build a dashboard?","Optional features:\n- Build a map."]) assert.equal(analyse({request}).checklist.length,0);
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


test("the official sample separates a firm website from vague style and timing",()=>{
  const request="Build a modern website quickly.";
  const r=analyse({request});
  assert.deepEqual(r.checklist.map(f=>f.text),["Build a website"]);
  assert.equal(request.slice(r.checklist[0].source.start,r.checklist[0].source.end),"Build a modern website");
  const unclear=r.findings.filter(f=>f.status==="Unclear");
  assert.deepEqual(unclear.map(f=>f.text),["modern","quickly"]);
  for(const f of unclear) assert.equal(request.slice(f.source.start,f.source.end),f.text);
  for(const term of [/how many pages/i,/who will provide/i,/what exact date/i]) assert.ok(r.questions.some(f=>term.test(f.question)));
  assert.equal(r.questions.filter(f=>/delivery needed|exact date/i.test(f.question)).length,1);
});
test("vague website wording does not promote tentative, questioned, or excluded scope",()=>{
  for(const request of ["Maybe build a modern website quickly.","Build a modern website quickly?","Optional features:\nBuild a simple site ASAP.","Build a modern website quickly if approved.","Do not build a simple site."]) assert.equal(analyse({request}).checklist.length,0);
});
test("known website page count and content owner do not generate duplicate gaps",()=>{
  const request="Build a four-page bakery website. The client will provide the copy and images.";
  const r=analyse({request});
  assert.ok(!r.questions.some(f=>f.id==="gap-pages"||f.id==="gap-content"));
  assert.ok(r.findings.some(f=>f.kind==="Constraint"&&f.status==="Confirmed"&&f.text.includes("provide the copy")));
});
test("website-specific gaps accept concrete clarifications",()=>{
  const request="Build a simple website soon.";
  const first=analyse({request});
  const timing=first.questions.find(f=>f.text==="soon");
  const r=analyse({request,answers:[{target:"gap-pages",text:"Four pages."},{target:"gap-content",text:"The client supplies the copy."},{target:timing.id,text:"Friday."}]});
  assert.ok(!r.questions.some(f=>["gap-pages","gap-content","gap-timing"].includes(f.id)));
  for(const text of ["Four pages.","The client supplies the copy.","Friday."]) assert.ok(r.findings.some(f=>f.kind==="Constraint"&&f.status==="Confirmed"&&f.text===text));
});

test("tentative ownership does not settle who supplies website content",()=>{
  const r=analyse({request:"Build a website. Maybe the client will provide the copy."});
  assert.ok(r.questions.some(f=>f.id==="gap-content"));
});


test("client greetings and a repeated intro do not create clarification noise",()=>{
  const request="Hi! We\u2019re opening a small bakery and need a website. Build a four-page website with Home, Menu, About, and Contact pages. Add a contact form. Maybe add online ordering later. Do not include online payments. We will provide the menu copy and photos. We\u2019d like the site live soon.";
  const r=analyse({request});
  assert.equal(r.documents.request,request);
  assert.deepEqual(r.checklist.map(f=>f.text),["Build a four-page website with Home, Menu, About, and Contact pages.","Add a contact form."]);
  assert.ok(!r.findings.some(f=>/^(?:hi!|we\u2019re opening)/i.test(f.text)));
  assert.ok(!r.questions.some(f=>f.question==="Is this background information or a required deliverable?"));
  assert.ok(r.questions.some(f=>f.text==="Maybe add online ordering later."));
  assert.ok(r.findings.some(f=>f.kind==="Exclusion"&&f.text==="Do not include online payments."));
});
test("an inline greeting does not eat the first deliverable or change its source span",()=>{
  const request="Hi team, please build a donation page. Thanks!";
  const r=analyse({request});
  assert.deepEqual(r.checklist.map(f=>f.text),["please build a donation page."]);
  const {start,end}=r.checklist[0].source;
  assert.equal(request.slice(start,end),"please build a donation page.");
  assert.ok(!r.findings.some(f=>/thanks/i.test(f.text)));
});
test("an intro keeps an explicit website request if no detailed request follows",()=>{
  const request="We\u2019re opening a bakery and need a website.";
  const r=analyse({request});
  assert.deepEqual(r.checklist.map(f=>f.text),["need a website."]);
  const {start,end}=r.checklist[0].source;
  assert.equal(request.slice(start,end),"need a website.");
});
test("a real request next to a greeting is still reviewed when its scope is tentative",()=>{
  const r=analyse({request:"Hello, maybe add a feature for uploading receipts."});
  assert.ok(r.questions.some(f=>/uploading receipts/.test(f.text)));
  assert.equal(r.checklist.length,0);
});


test("all 24 demo requests distinguish clear instructions from open decisions",()=>{
 const demos=JSON.parse(readFileSync(new URL("../lib/demo-requests.json",import.meta.url),"utf8"));
 const examples=[
 [
  [
   "contact form",
   "Confirmed"
  ],
  [
   "send photos",
   "Confirmed",
   "Constraint"
  ],
  [
   "live by Friday",
   "Confirmed",
   "Constraint"
  ],
  [
   "Maybe add",
   "Unclear"
  ],
  [
   "no payments",
   "Confirmed",
   "Exclusion"
  ]
 ],
 [
  [
   "view of their own",
   "Confirmed"
  ],
  [
   "not sure whether",
   "Unclear"
  ]
 ],
 [
  [
   "It needs product pages",
   "Confirmed"
  ],
  [
   "supply product photos",
   "Confirmed",
   "Constraint"
  ],
  [
   "haven't chosen",
   "Unclear"
  ]
 ],
 [
  [
   "collect only",
   "Confirmed"
  ],
  [
   "Do not collect",
   "Confirmed",
   "Exclusion"
  ]
 ],
 [
  [
   "office will update",
   "Confirmed",
   "Constraint"
  ],
  [
   "Could we offer",
   "Unclear"
  ]
 ],
 [
  [
   "Show today's location",
   "Confirmed"
  ],
  [
   "don't want delivery",
   "Confirmed",
   "Exclusion"
  ]
 ],
 [
  [
   "should get a confirmation",
   "Confirmed"
  ],
  [
   "pricing is not final",
   "Unclear"
  ]
 ],
 [
  [
   "deliver the photos",
   "Confirmed",
   "Constraint"
  ],
  [
   "feel premium",
   "Unclear"
  ]
 ],
 [
  [
   "need an edit screen",
   "Confirmed"
  ],
  [
   "whether to import",
   "Unclear"
  ]
 ],
 [
  [
   "Guests should pick",
   "Confirmed"
  ],
  [
   "phone line",
   "Confirmed"
  ],
  [
   "reminder texts",
   "Unclear"
  ]
 ],
 [
  [
   "should see upcoming",
   "Confirmed"
  ],
  [
   "still choosing",
   "Unclear"
  ]
 ],
 [
  [
   "submit a ticket",
   "Confirmed"
  ],
  [
   "Use our company sign-in",
   "Confirmed"
  ]
 ],
 [
  [
   "Tutors need a page",
   "Confirmed"
  ],
  [
   "deciding whether",
   "Unclear"
  ]
 ],
 [
  [
   "search by title",
   "Confirmed"
  ],
  [
   "don't need online renewals",
   "Confirmed",
   "Exclusion"
  ]
 ],
 [
  [
   "most recent 30 days",
   "Confirmed"
  ],
  [
   "agreed on the alert",
   "Unclear"
  ]
 ],
 [
  [
   "Separate bookings",
   "Confirmed"
  ],
  [
   "collect a deposit",
   "Unclear"
  ]
 ],
 [
  [
   "phone-friendly guide",
   "Confirmed"
  ],
  [
   "work in English and Tamil",
   "Confirmed"
  ],
  [
   "optional for later",
   "Unclear"
  ]
 ],
 [
  [
   "see their stamp total",
   "Confirmed"
  ],
  [
   "eight or ten stamps",
   "Unclear"
  ]
 ],
 [
  [
   "submit an issue",
   "Confirmed"
  ],
  [
   "assign a contractor",
   "Confirmed"
  ],
  [
   "don't show residents",
   "Confirmed",
   "Exclusion"
  ]
 ],
 [
  [
   "Show sample itineraries",
   "Confirmed"
  ],
  [
   "may add reviews",
   "Unclear"
  ]
 ],
 [
  [
   "It needs a syllabus",
   "Confirmed"
  ],
  [
   "Keep lesson videos",
   "Confirmed",
   "Exclusion"
  ]
 ],
 [
  [
   "vegetarian or non-vegetarian",
   "Confirmed"
  ],
  [
   "still being decided",
   "Unclear"
  ]
 ],
 [
  [
   "organiser should approve",
   "Confirmed"
  ],
  [
   "aren't final",
   "Unclear"
  ]
 ],
 [
  [
   "postcode and preferred",
   "Confirmed"
  ],
  [
   "haven't chosen",
   "Unclear"
  ]
 ]
];
 assert.equal(demos.length,examples.length);
 assert.equal(new Set(demos.map(d=>d.text)).size,24);
 for (const [i,{name,text}] of demos.entries()) {
  const result=analyse({request:text});
  assert.ok(result.checklist.length>0,name+" has at least one explicit deliverable");
  for(const [phrase,status,kind] of examples[i]){
   const finding=result.findings.find(f=>f.text.toLowerCase().includes(phrase.toLowerCase()));
   assert.equal(finding?.status,status,name+": "+phrase);
   if(kind) assert.equal(finding.kind,kind,name+": "+phrase);
   assert.equal(text.slice(finding.source.start,finding.source.end),finding.text);
  }
  assert.ok(result.checklist.every(f=>f.status==="Confirmed"&&f.kind==="Deliverable"));
 }
});
test("an exclusion of one feature does not block unrelated scope sharing a generic word",()=>{
 const result=analyse({request:"Create an appointment form. Do not collect medical details. Include a delivery tracking page. No international delivery."});
 assert.deepEqual(result.checklist.map(f=>f.text),["Create an appointment form.","Include a delivery tracking page."]);
});
test("alternatives and conditional requirements are not promoted by should",()=>{
 for(const request of ["Build a website or a mobile app.","Guests should get a text if they opt in.","We don't know whether users should see scores.","Please collect email addresses unless prohibited."]){
   assert.equal(analyse({request}).checklist.length,0,request);
 }
});


test("a confirmed photo commitment and a copy question retain separate exact evidence",()=>{
 const request="Build a website. We’ll send the photos, but can you write the copy?";
 const r=analyse({request});
 const owner=r.findings.find(f=>f.text==="We’ll send the photos");
 const copy=r.findings.find(f=>f.text==="can you write the copy?");
 assert.equal(owner.status,"Confirmed");
 assert.equal(owner.kind,"Constraint");
 assert.equal(copy.status,"Unclear");
 for(const f of [owner,copy])assert.equal(request.slice(f.source.start,f.source.end),f.text);
 assert.ok(!r.questions.some(f=>f.id==="gap-content"));
});
test("conflicting launch dates stay unconfirmed with both sources and one resolution question",()=>{
 const request="Build a registration page. Launch date: June 4. Launch date: June 9.";
 const r=analyse({request});
 const conflicts=r.findings.filter(f=>f.text.startsWith("Launch date:"));
 assert.equal(conflicts.length,2);
 assert.ok(conflicts.every(f=>f.status==="Unclear"));
 assert.ok(!r.questions.some(f=>f.id==="gap-timing"));
 const questions=r.questions.filter(f=>f.question.includes("Which launch date"));
 assert.equal(questions.length,1);
 assert.equal(request.slice(questions[0].source.start,questions[0].source.end),"Launch date: June 4.");
 assert.equal(request.slice(questions[0].relatedSources[0].start,questions[0].relatedSources[0].end),"Launch date: June 9.");
 assert.throws(()=>analyse({request,answers:[{target:questions[0].id,text:"We haven't picked one."}]}),/one confirmed launch date/i);
 assert.throws(()=>analyse({request,answers:[{target:questions[0].id,text:"June 4 or June 9."}]}),/one confirmed launch date/i);
 const fixed=analyse({request,answers:[{target:questions[0].id,text:"June 9."}]});
 const selected=fixed.findings.find(f=>f.text==="Launch date: June 9.");
 assert.equal(fixed.documents[selected.source.document],"June 9.");
 assert.ok(fixed.brief.includes("- Launch date: June 9."));
 assert.equal(selected.status,"Confirmed");
 assert.equal(selected.kind,"Constraint");
 assert.equal(selected.relatedSources.length,2);
 assert.equal(fixed.documents.request,request);
 assert.ok(!fixed.questions.some(f=>f.id==="gap-timing" || f.question.includes("Which launch date")));
 assert.ok(!fixed.brief.includes("June 4"));
});
test("date normalization avoids conflicts for the same date or for different milestones",()=>{
 for(const request of ["Launch date: June 4. Launch date: 4 June 2027.","Launch date: 2027-06-04. Delivery deadline: June 1, 2027."]){
  const r=analyse({request});
  assert.ok(r.findings.filter(f=>f.source).every(f=>f.status==="Confirmed"));
 }
 const r=analyse({request:"Launch date: 2027-06-04. Launch date: 2027-06-09."});
 assert.equal(r.questions.filter(f=>f.question.includes("Which launch date")).length,1);
 const weekdays=analyse({request:"Go live on Monday. Go live on Friday."});
 assert.equal(weekdays.questions.filter(f=>f.question.includes("Which launch date")).length,1);
});
test("generated briefs mark each unresolved finding To be confirmed, but not the checklist",()=>{
 const r=analyse({request:"Build a modern website quickly."});
 const pending=r.findings.filter(f=>f.status!=="Confirmed");
 assert.ok(pending.every(f=>r.brief.includes("- To be confirmed: "+f.text)));
 assert.ok(r.brief.includes("- Build a website\n"));
 assert.ok(!r.brief.includes("To be confirmed: Build a website"));
});


test("alternative deadlines never enter confirmed details and ask one actionable question",()=>{
  const inputs=[
    "Deliver by Friday, but Monday is also fine",
    "Deadline: Friday or Monday.",
    "Deliver by Friday. Monday is also fine.",
    "Deliver by Friday unless Monday works better.",
    "Launch by June 4, or June 9 if needed.",
    "Either Friday or Monday works for launch.",
    "Build a website by Friday, but Monday is also fine."
  ];
  for(const request of inputs){
    const r=analyse({request});
    const question=r.questions.filter(f=>/^Which (?:delivery deadline|launch date) should we use/.test(f.question));
    assert.equal(question.length,1,request);
    assert.equal(question[0].status,"Unclear");
    assert.ok(!r.questions.some(f=>f.id==="gap-timing"),request);
    const evidence=[question[0].source,...(question[0].relatedSources||[])].map(s=>request.slice(s.start,s.end)).join(" ");
    assert.match(evidence,/Friday|June 4/);
    assert.match(evidence,/Monday|June 9/);
    assert.deepEqual(r.checklist.map(f=>f.text),request.startsWith("Build")?["Build a website"]:[]);
    assert.ok(!r.findings.some(f=>f.status==="Confirmed"&&/Monday|Friday|June [49]/.test(f.text)),request);
  }
});

test("one selected deadline resolves the alternatives and keeps their evidence",()=>{
  const request="Deliver by Friday. Monday is also fine.";
  const key=analyse({request}).questions.find(f=>f.question.startsWith("Which delivery deadline")).id;
  assert.throws(()=>analyse({request,answers:[{target:key,text:"Friday or Monday."}]}),/one confirmed delivery deadline/);
  const r=analyse({request,answers:[{target:key,text:"Monday."}]});
  const confirmed=r.findings.find(f=>f.status==="Confirmed"&&f.kind==="Constraint");
  assert.equal(confirmed.text,"Delivery deadline: Monday.");
  assert.equal(r.documents[confirmed.source.document],"Monday.");
  assert.deepEqual(confirmed.relatedSources.map(s=>request.slice(s.start,s.end)),["Deliver by Friday.","Monday is also fine."]);
  assert.ok(!r.questions.some(f=>f.id==="gap-timing"));
  assert.ok(!r.brief.includes("Friday"));
});

test("explicit removal preserves unaffected deliverables and both old and new wording",()=>{
  for(const [request,expected] of [
    ["Build a website with a contact form. Actually, remove the contact form",["Build a website"]],
    ["Build a website with a contact form and a blog. Actually remove the contact form.",["Build a website","Add a blog"]],
    ["Build a site and a contact form, but drop the contact form.",["Build a site"]],
    ["Add a contact form. We no longer need the contact form.",[]],
    ["Add a contact form. The contact form should be removed.",[]],
    ["Add a contact form. Actually, remove the contact form and add a newsletter signup.",["add a newsletter signup."]],
    ["Add a contact form. Actually, don't add the contact form.",[]],
  ]){
    const r=analyse({request});
    assert.deepEqual(r.checklist.map(f=>f.text),expected,request);
    const removal=r.findings.find(f=>f.status==="Confirmed"&&f.kind==="Exclusion");
    assert.ok(removal,request);
    assert.equal(request.slice(removal.source.start,removal.source.end),removal.text);
    assert.ok(removal.relatedSources.some(s=>request.slice(s.start,s.end).includes("contact form")),request);
    assert.ok(!r.findings.some(f=>f.status==="Confirmed"&&f.kind==="Deliverable"&&/contact form/.test(f.text)),request);
  }
});

test("explicit scope replacements keep evidence and confirm only the replacement",()=>{
  for(const request of [
    "Add a contact form. Actually, replace the contact form with a newsletter signup.",
    "Add a contact form. Use a newsletter signup instead of the contact form."
  ]){
    const r=analyse({request});
    assert.deepEqual(r.checklist.map(f=>f.text),["Add a newsletter signup"]);
    const exclusion=r.findings.find(f=>f.kind==="Exclusion");
    const strings=exclusion.relatedSources.map(s=>request.slice(s.start,s.end));
    assert.ok(strings.includes("Add a contact form."));
    assert.ok(strings.some(x=>x.includes("newsletter signup")));
  }
});

test("opposing or tentative changes withhold scope rather than silently cancelling or confirming it",()=>{
  for(const request of [
    "Add a contact form. No contact form.",
    "No contact form. Add a contact form.",
    "Add a contact form. Maybe remove the contact form.",
    "Add a contact form. Remove the contact form if legal approves.",
    "Add a contact form. Maybe replace the contact form with a newsletter signup.",
    "Add a contact form. Should we remove the contact form?"
  ]){
    const r=analyse({request});
    assert.equal(r.checklist.length,0,request);
    const issue=r.questions.find(f=>f.question==="Should this requirement be included or excluded?");
    assert.equal(issue?.status,"Unclear",request);
    assert.equal(request.slice(issue.source.start,issue.source.end),"Add a contact form.");
    assert.equal(issue.relatedSources.length,1,request);
  }
  const control=analyse({request:"Build a website with a contact form. Maybe add payments."});
  assert.deepEqual(control.checklist.map(f=>f.text),["Build a website with a contact form."]);
});

test("unrelated milestones, date ranges, and normal weekly schedules are not deadline conflicts",()=>{
  for(const request of ["Launch on Friday. Deliver by Monday.","Open the registration form from Friday to Monday.","Show Friday and Monday opening hours."]){
    const r=analyse({request});
    assert.ok(!r.questions.some(f=>/^Which (?:delivery deadline|launch date)/.test(f.question)),request);
  }
});

function confirmedScope(result) {
  const scope = result.checklist.map(f => f.text);
  const section = result.brief.split("## Confirmed deliverables\n")[1].split("\n\n")[0];
  assert.equal(section, scope.length ? scope.map(text => "- " + text).join("\n") : "None identified.");
  assert.deepEqual(result.checklist, result.findings.filter(f => f.kind === "Deliverable" && f.status === "Confirmed"));
  return scope;
}

test("shared conditions, questions and negation govern coordinated instructions", () => {
  for (const request of [
    "If finance approves, build a dashboard and add maps.",
    "Maybe build a dashboard and enable exports.",
    "Build a dashboard and add maps?",
    "Do not build a dashboard and add maps.",
    "Build a dashboard pending approval.",
    "Build a dashboard only after legal approval."
  ]) {
    const result = analyse({request});
    assert.deepEqual(confirmedScope(result), [], request);
    assert.equal(result.findings.filter(f => f.source).length, 1, request);
    assert.equal(result.findings[0].status, request.startsWith("Do not") ? "Confirmed" : "Unclear");
  }
});

test("completed cancellations withdraw earlier scope and preserve the decision trail", () => {
  for (const decision of ["We cancelled maps.", "The maps were canceled.", "Maps are no longer required."]) {
    const request = "Build a directory. Add maps. " + decision;
    const result = analyse({request});
    assert.deepEqual(confirmedScope(result), ["Build a directory."], request);
    const removal = result.findings.find(f => f.text === decision);
    assert.equal(removal.kind, "Exclusion");
    assert.equal(removal.status, "Confirmed");
    assert.deepEqual(removal.relatedSources.map(s => request.slice(s.start, s.end)), ["Add maps."]);
  }
  const result = analyse({request: "Maybe add maps. Cancel maps."});
  assert.deepEqual(confirmedScope(result), []);
  assert.ok(!result.questions.some(f => f.source));
  assert.ok(result.findings.find(f => f.kind === "Exclusion").relatedSources.length);
});

test("a proposed exclusion keeps the decision open with both quotes", () => {
  const request = "Add maps. Maybe no maps.";
  const result = analyse({request});
  assert.deepEqual(confirmedScope(result), []);
  const questions = result.questions.filter(f => f.source);
  assert.equal(questions.length, 1);
  assert.match(questions[0].question, /included or excluded/i);
  assert.deepEqual(questions[0].relatedSources.map(s => request.slice(s.start, s.end)), ["Maybe no maps."]);
});

test("answering a scope conflict preserves independent scope and retires both sides of the dispute", () => {
  const request = "Build a website with a map. No map.";
  const original = analyse({request});
  assert.deepEqual(confirmedScope(original), ["Build a website"]);
  assert.ok(original.findings.filter(f => f.source && /map/.test(f.text)).every(f => f.status === "Unclear"));
  const target = original.questions.find(f => /included or excluded/.test(f.question)).id;
  assert.throws(() => analyse({request, answers: [{target, text: "Build a calendar."}]}),
    /name the disputed requirement/i);
  for (const text of ["Include a map.", "Exclude the map."]) {
    const result = analyse({request, answers: [{target, text}]});
    assert.deepEqual(confirmedScope(result), text.startsWith("Include") ? ["Build a website", text] : ["Build a website"]);
    assert.ok(!result.questions.some(f => f.source));
    const selected = result.findings.find(f => f.text === text);
    assert.equal(selected.status, "Confirmed");
    assert.equal(result.documents[selected.source.document].slice(selected.source.start, selected.source.end), text);
    assert.deepEqual(selected.relatedSources.map(s => request.slice(s.start, s.end)), ["a map", "No map."]);
  }
});

test("scope replacements respect optional and firm headings and repeated source wording", () => {
  const request = "Deliverables:\r\n- Add maps.\r\n- Replace maps with offline maps.";
  const result = analyse({request});
  assert.deepEqual(confirmedScope(result), ["Add offline maps"]);
  const replacement = result.checklist[0];
  assert.equal(request.slice(replacement.source.start, replacement.source.end), "offline maps");
  const optional = analyse({request: "Optional features:\r\n- Replace maps with a chart."});
  assert.deepEqual(confirmedScope(optional), []);
  assert.equal(optional.findings[0].status, "Unclear");
  const repeated = "Use a map instead of a map overlay.";
  const removal = analyse({request: repeated}).findings.find(f => f.kind === "Exclusion");
  assert.equal(repeated.slice(removal.source.start, removal.source.end), "a map overlay");
  assert.equal(analyse({request: repeated}).checklist[0].source.start, repeated.indexOf("a map"));
});

test("blank CRLF lines close list headings before subsequent context", () => {
  const request = "Deliverables:\r\n- Map view.\r\n\r\nOur previous project was a directory.";
  const result = analyse({request});
  assert.deepEqual(confirmedScope(result), ["Map view."]);
  assert.equal(result.questions.find(f => f.source).text, "Our previous project was a directory.");
});

test("planning clarifications keep their subject through an uncertain reply", () => {
  const request = "Build a directory.";
  const answers = [{target: "gap-audience", text: "Still undecided."}];
  const pending = analyse({request, answers});
  const open = pending.questions.find(f => f.text === answers[0].text);
  assert.equal(open.question, "Who will use the finished work?");
  const result = analyse({request, answers: [...answers, {target: open.id, text: "Museum staff."}]});
  assert.equal(result.findings.find(f => f.text === "Museum staff.").status, "Confirmed");
  assert.ok(!result.questions.some(f => f.source || f.id === "gap-audience"));
  assert.deepEqual(result.findings.filter(f => f.status === "Missing").map(f => [f.id, f.source]), [
    ["gap-timing", null], ["gap-acceptance", null]
  ]);
});

test("date replies must answer an open question with a positive decision", () => {
  const request = "Launch date: June 4. Launch date: June 9.";
  const result = analyse({request});
  const second = result.findings.find(f => f.text === "Launch date: June 9.");
  assert.throws(() => analyse({request, answers: [{target: second.id, text: "June 4."}]}), InputError);
  assert.throws(() => analyse({request, answers: [{target: result.questions[0].id, text: "Do not launch by June 4."}]}), InputError);
});

test("later decisions about an existing feature affect only the referenced scope", () => {
  for (const [change, pending] of [
    ["If legal approves, remove maps.", true], ["Maps are optional.", true],
    ["We need to decide whether to keep maps.", true], ["Cancel that.", false],
    ["Maps are not needed anymore.", false]
  ]) {
    const request = "Build a directory. Add maps. " + change;
    const result = analyse({request});
    assert.deepEqual(confirmedScope(result), ["Build a directory."], change);
    assert.equal(result.questions.filter(f => f.source).length, Number(pending), change);
  }
  const result = analyse({request:"Add maps. Remove maps and add charts if approved."});
  assert.deepEqual(confirmedScope(result), []);
  assert.ok(result.questions.some(f => /included or excluded/.test(f.question)));
});

test("a date attached to a deliverable participates in deadline reconciliation", () => {
  const request = "Build a website by Friday. Deadline: Monday.";
  const result = analyse({request});
  assert.deepEqual(confirmedScope(result), ["Build a website"]);
  const question = result.questions.find(f => /Which delivery deadline/.test(f.question));
  assert.equal(request.slice(question.source.start, question.source.end), "by Friday.");
  assert.deepEqual(question.relatedSources.map(s => request.slice(s.start,s.end)), ["Deadline: Monday."]);
});

test("incompatible quantities for the same stated scope need one evidence-linked decision", () => {
  for (const [first, second, question, answer] of [
    ["Build a five-page website.", "Build a ten-page website.", /page count/, "Build a six-page website."],
    ["Budget: 500 USD.", "Budget: 800 USD.", /budget/, "Budget: 600 USD."]
  ]) {
    const request = first + " " + second;
    const result = analyse({request});
    assert.deepEqual(confirmedScope(result), []);
    const issue = result.questions.find(f => question.test(f.question));
    assert.equal(request.slice(issue.source.start, issue.source.end), first);
    assert.deepEqual(issue.relatedSources.map(s => request.slice(s.start,s.end)), [second]);
    assert.ok(result.findings.filter(f => f.source).every(f => f.status === "Unclear"));
    assert.throws(() => analyse({request, answers:[{target:issue.id,text:"Possibly."}]}), InputError);
    const fixed = analyse({request, answers:[{target:issue.id,text:answer}]});
    assert.deepEqual(fixed.findings.filter(f => f.status==="Confirmed").map(f=>f.text), [answer]);
    assert.equal(fixed.findings.find(f=>f.text===answer).relatedSources.length, 2);
  }
  assert.equal(analyse({request:"Build a five-page website. Build a 5-page website."}).checklist.length, 2);
  assert.equal(analyse({request:"Build a five-page public website. Build a ten-page staff website."}).checklist.length, 2);
});

test("natural confirmations are recognized as confirmed requirements while ambiguous statements stay unclear", () => {
  const res = analyse({ request: "Yes, build the gym class booking page." });
  const booking = res.findings.find(f => /gym class booking page/i.test(f.text));
  assert.ok(booking);
  assert.equal(booking.status, "Confirmed");
  assert.equal(booking.kind, "Deliverable");
  assert.deepEqual(confirmedScope(res), ["Yes, build the gym class booking page."]);

  // Works as a clarification reply too
  const initial = analyse({ request: "Maybe build the gym class booking page." });
  const replyTarget = initial.questions.find(q => /gym class booking page/i.test(q.text));
  const clarified = analyse({
    request: "Maybe build the gym class booking page.",
    answers: [{ target: replyTarget.id, text: "Yes, build the gym class booking page." }]
  });
  assert.deepEqual(confirmedScope(clarified), ["Yes, build the gym class booking page."]);

  // Tentative and bare confirmations remain Unclear
  const tentativeReply = analyse({ request: "Yes, maybe build the gym class booking page." });
  assert.equal(tentativeReply.findings.find(f => /gym class booking page/i.test(f.text)).status, "Unclear");
  const bareReply = analyse({ request: "Yes." });
  assert.equal(bareReply.findings.find(f => f.source).status, "Unclear");
});

test("duplicate requirements are deduplicated before readiness scoring without merging conflicts", () => {
  const single = analyse({ request: "Build a 5-page website. Maybe add a blog." });
  const repeatedRequest = Array(110).fill("Build a 5-page website.").join(" ") + " Maybe add a blog.";
  const repeated = analyse({ request: repeatedRequest });

  assert.equal(repeated.checklist.length, 1);
  assert.equal(repeated.confirmed, single.confirmed);
  assert.equal(repeated.total, single.total);
  assert.equal(repeated.score, single.score);

  const item = repeated.checklist[0];
  assert.equal(repeatedRequest.slice(item.source.start, item.source.end), "Build a 5-page website.");
  assert.equal(item.source.start, 0);
  assert.ok(item.relatedSources.length === 109);

  // Conflicting requirements are not merged
  const conflict = analyse({ request: "Build a 5-page website. Build a 10-page website." });
  assert.equal(conflict.findings.filter(f => f.source && f.status === "Unclear").length, 2);
});
