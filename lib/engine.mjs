export class InputError extends Error {}
const tentative = /\b(?:might|maybe|may|could|possibly|perhaps|optional|ideally|preferably|consider(?:ing)?|nice[- ]to[- ]have|would be nice|if|unless|depending|subject to|whether|not decided|not specified|not set|not know|don't know|to decide|thinking about|thinking of|tbd|tbc|unsure|undecided|unknown|unclear|later|eventually|or|not sure|not yet|to be (?:confirmed|determined|decided))\b/i;
const vague = /\b(?:modern|intuitive|easy|simple|fast|quickly|soon|asap|seamless|user[- ]friendly|scalable|beautiful|etc|some|a few|sleek|better|reasonable|flexible|engaging|high[- ]quality|as needed)\b/i;
const exclusion = /\b(?:no|never|without|exclude[ds]?|excluding|out of scope|outside (?:the )?scope|not|don't|won't|cannot|can't|avoid|unnecessary|omit)\b/i;
const delivery = /^(?:(?:please|also)\s+)*(?:build|create|design|develop|deliver|provide|include|add|implement|support|integrate|enable|allow|produce|supply|generate|export|send)\b|\b(?:we|i)\s+(?:need|require|want)\b|\b(?:must|shall|needs? to|will (?:include|support|provide|deliver|have|enable))\b/i;
const past = /\b(?:used to|used for|previously|used (?:to|a)|already|existing|formerly|last year|we had|we wanted|originally|instead of)\b/i;
const hasDetail = /\b(?:budget|deadline|due|target audience|audience|launch date|delivery date|timeline|intended for|aimed at|acceptance criteria|success metric)\b/i;
const gaps = [
  ["scope","Deliverables","Which concrete deliverables should the team produce?","High",null],
  ["audience","Intended audience","Who will use the finished work?","Medium",/\b(?:audience|intended for|aimed at|target users?|designed for)\b/i],
  ["timing","Delivery timeline","When is delivery needed, or is the timeline open?","Medium",/\b(?:deadline|timeline|due|launch date|delivery date|within \d+ (?:days?|weeks?|months?)|by (?=\d|end|next|monday|tuesday|wednesday|thursday|friday|january|february|march|april|may|june|july|august|september|october|november|december))/i],
  ["acceptance","Acceptance criteria","How will the client decide the work is complete?","Medium",/\b(?:acceptance|success (?:criteria|metric)|approved when|complete when)\b/i]
];


const websiteScope = /^((?:(?:please|also)\s+)*(?:build|create|design|develop|deliver|provide)\s+|(?:we|i)\s+(?:need|require|want)\s+)((?:an?|the)\s+)?(?:(modern|simple|sleek|beautiful|intuitive|user[- ]friendly)\s+)?(website|web\s+site|site|web\s+app(?:lication)?)(?:\s+(quickly|fast|soon|asap|as soon as possible))?[.!]?$/i;
const websiteName = /\b(?:web\s?site|web\s+app(?:lication)?|(?:build|create|design|develop|deliver|need)\s+(?:(?:an?|the)\s+)?site)\b/i;
const siteGaps = [
  ["pages","Page count and scope","How many pages are needed, and which pages should be included?","High",/\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)[ -]+pages?\b|\b(?:page count|pages?)\s*:\s*[^.\s]|\b(?:pages? (?:are|include|will include)|(?:home|about|contact|services|pricing|product) pages?)\b/i],
  ["content","Content ownership","Who will provide the copy, images, and other content?","Medium",/\b(?:client|team|designer|developer|freelancer|we|i|you)\s+(?:will\s+|must\s+|can\s+|to\s+)?(?:provide|supply|write|prepare|deliver|create|own|handle|provides|supplies)\b[^.]*\b(?:copy|images|content|text|photos|assets)\b|\b(?:content|copy|images|assets)\s+(?:will be\s+|are\s+|is\s+)?(?:provided|supplied|written|owned)\s+by\b/i],
];
function splitWebsiteScope(body, header, detail, from, document, prefix) {
  if (detail || header || body.endsWith("?") || tentative.test(body) || past.test(body) || exclusion.test(body)) return null;
  const m = websiteScope.exec(body);
  if (!m || (!m[3] && !m[5])) return null;
  const [,verb,article="",style,object,timing] = m;
  const scopeEnd = verb.length + article.length + (style ? m[0].slice(verb.length+article.length).match(/^\S+\s+/)?.[0].length ?? 0 : 0) + object.length;
  function finding(left, right, data) {
    const start = from + left, end = from + right;
    return {id:prefix+start+"-"+end, text:body.slice(left,right), source:{document,start,end}, ...data};
  }
  const base = finding(0,scopeEnd,{text:(verb+article+object).replace(/\s+/g," ").trim(),status:"Confirmed",kind:"Deliverable",priority:"Medium",reason:"The website is requested explicitly; style and timing are separate decisions."});
  const rows = [base];
  if (style) {
    const offset = verb.length+article.length;
    rows.push(finding(offset,offset+style.length,{status:"Unclear",kind:"Context",priority:"High",reason:"The style is subjective.",question:'What should "'+style+'" mean for the design? Can you share a reference or describe the look?'}));
  }
  if (timing) {
    const offset = body.toLowerCase().lastIndexOf(timing.toLowerCase());
    rows.push(finding(offset,offset+timing.length,{status:"Unclear",kind:"Context",priority:"High",reason:"No delivery date is stated.",question:"What exact date is the website needed by?"}));
  }
  return rows;
}

export function validate(value) {
  if (!value || typeof value !== "object") throw new InputError("Send a JSON object.");
  const {request, answers = []} = value;
  if (typeof request !== "string" || request.trim().length < 3 || request.length > 16000 || !/[\p{L}\p{N}]/u.test(request))
    throw new InputError("Enter 3 to 16,000 characters containing words or numbers.");
  if (!Array.isArray(answers) || answers.length > 80) throw new InputError("Use at most 80 clarifications.");
  const seen = new Set();
  for (const a of answers) {
    if (!a || typeof a.target !== "string" || a.target.length > 300 || seen.has(a.target) || typeof a.text !== "string" || !/[\p{L}\p{N}]/u.test(a.text) || a.text.length > 1000)
      throw new InputError("Each clarification needs a unique question and 1 to 1,000 characters of text.");
    seen.add(a.target);
  }
  return {request,answers};
}

function classify(text, header, detail) {
  const words = (header + " " + text).replaceAll("’","'").trim();
  const unclear = (reason,question) => ({status:"Unclear",kind:"Context",priority:"High",reason,question});
  if (text.endsWith("?") || tentative.test(words.replace(/\bMay (?=\d)/g,"")) || past.test(words) || /\bnot only\b/i.test(words))
    return unclear("Tentative, conditional or contextual wording.","What is the final decision on this item?");
  if (/^(?:yes|no|ok|okay|sure)[.!]?$/i.test(text)) return unclear("The answer needs a concrete project detail.","What specifically should the team record?");
  if (exclusion.test(words)) {
    if (delivery.test(text) && !/^(?:do not|don't|never|no\b|exclude|avoid|omit)/i.test(text))
      return unclear("This statement combines a commitment and a restriction.","Which parts are included and which are excluded?");
    return {status:"Confirmed",kind:"Exclusion",priority:"Medium",reason:"The client explicitly describes a restriction."};
  }
  if (vague.test(words)) return unclear("The wording leaves the expected result open to interpretation.","What observable result would satisfy this wording?");
  if (/^(?:budget|deadline|timeline|audience|acceptance criteria)\s*[:?.!]?$/i.test(text))
    return unclear("The answer needs a concrete project detail.","What specifically should the team record?");
  if (detail || hasDetail.test(text) || siteGaps[1][4].test(text)) return {status:"Confirmed",kind:"Constraint",priority:"Medium",reason:"Project detail stated by the client."};
  if (delivery.test(text) || header === "Deliverables") return {status:"Confirmed",kind:"Deliverable",priority:"Medium",reason:"Explicit delivery instruction."};
  return unclear("No explicit delivery instruction was identified.","Is this background information or a required deliverable?");
}

const greetingLead = /^(?:hi|hello|hey|good (?:morning|afternoon|evening))(?:\s+(?:there|team|everyone))?\s*[,!:\u2013\u2014]\s*/i;
const socialOnly = /^(?:(?:hi|hello|hey)(?:\s+(?:there|team|everyone))?|good (?:morning|afternoon|evening)|thanks(?:\s+in advance)?|thank you|best regards|kind regards|hope you(?:['\u2019]re| are) (?:well|doing well))[\s.!]*$/i;
const businessIntro = /^(?:we(?:['\u2019]re| are)|i(?:['\u2019]m| am))\s+(?:opening|starting|running)\s+(?:a|an|the|our|my)\s+(?:[\p{L}-]+\s+){0,4}(?:business|shop|store|bakery|restaurant|caf[e\u00e9]|clinic|studio|agency|salon|gym|company)(?:\s+and\s+(?:we\s+|i\s+)?((?:need|want|require)\s+(?:a|an|the)\s+(?:web\s?site|site)))?[.!]?$/iu;
const introReason = "The introduction explicitly asks for a website.";

function clauses(text, document, prefix, detail = false) {
  const rows = [];
  let header = "";
  // A boundary needs whitespace or end of input, preserving decimal numbers and URLs.
  const separators = /[.!?]+(?=\s|$)|[;\n]+|,?\s+(?:but|and)\s+(?=(?:maybe|possibly|perhaps|no\b|not\b|exclude\b|we (?:might|may|could|do not)|do not|don't|must not))/gi;
  let start = 0;
  function take(end) {
    const raw = text.slice(start,end);
    let body = raw.replace(/^\s*(?:[-*•]\s+)?/,"").trimEnd();
    if (!body) return;
    if (document === "request" && !header) {
      body = body.replace(greetingLead,"").trim();
      if (!body || socialOnly.test(body)) return;
      const intro = businessIntro.exec(body);
      if (intro) {
        if (!intro[1]) return;
        const from = start+raw.indexOf(body)+body.toLowerCase().lastIndexOf(intro[1].toLowerCase());
        const to = start+raw.indexOf(body)+body.length;
        rows.push({id:prefix+from+"-"+to,text:text.slice(from,to),source:{document,start:from,end:to},status:"Confirmed",kind:"Deliverable",priority:"Medium",reason:introReason});
        if (rows.length > 200) throw new InputError("Use at most 200 statements per input.");
        return;
      }
    }
    const heading = /^(optional(?: features)?|tentative(?: requirements)?|possible(?: features)?|exclusions|out of scope|deliverables|requirements):$/i.exec(body);
    if (heading) {
      header = /optional|tentative|possible/i.test(body) ? "optional" : /exclusions|out of scope/i.test(body) ? "out of scope" : "Deliverables";
      return;
    }
    const from = start + raw.indexOf(body);
    const to = from + body.length;
    const pieces = splitWebsiteScope(body,header,detail,from,document,prefix);
    if (pieces) rows.push(...pieces);
    else rows.push({id:prefix+from+"-"+to,text:body,source:{document,start:from,end:to},...classify(body,header,detail)});
    if (rows.length > 200) throw new InputError("Use at most 200 statements per input.");
  }
  for (const match of text.matchAll(separators)) {
    const punctuation = /^[.!?]/.test(match[0]);
    take(match.index + (punctuation ? match[0].length : 0));
    start = match.index + match[0].length;
    if (/\n\s*\n/.test(match[0])) header = "";
  }
  take(text.length);
  // Introductory scope remains valid unless the next finding specifies that same site.
  return rows.filter((f,i)=>{
    const next=rows[i+1];
    return f.reason!==introReason || !next || next.kind!=="Deliverable" || next.status!=="Confirmed" ||
      !websiteName.test(next.text) || /\b(?:second|another|separate|different|for)\b/i.test(next.text);
  });
}

function reconcile(rows) {
  // Opposing scope statements sharing a content word stay out of the checklist.
  const ignored = new Set("a an the to for of and is are be we i it our should must shall will need needs want required include includes excluded exclude without no not out scope build add create do dont".split(" "));
  const terms = text => (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w=>!ignored.has(w));
  const forbidden = new Set(rows.filter(f=>f.kind==="Exclusion").flatMap(f=>terms(f.text)));
  return rows.map(f=>f.kind==="Deliverable" && terms(f.text).some(w=>forbidden.has(w))
    ? {...f,status:"Unclear",priority:"High",reason:"An exclusion mentions the same subject.",question:"How should the team resolve this scope conflict?"} : f);
}

export function analyse(value) {
  const {request,answers} = validate(value);
  const documents = {request};
  let active = clauses(request,"request","s-");
  const addressed = new Set();
  const clausesWithTiming = new Set();
  function findings() {
    const rows = reconcile(active);
    const hasWebsite = rows.some(f=>f.kind==="Deliverable" && f.status==="Confirmed" && websiteName.test(f.text));
    for (const [key,text,question,priority,pattern] of hasWebsite ? [...gaps,...siteGaps] : gaps) {
      const id = "gap-"+key;
      const present = pattern ? rows.some(f=>pattern.test(f.text) && (!(key==="pages" || key==="content") || f.status==="Confirmed")) : rows.some(f=>f.kind==="Deliverable" && f.status==="Confirmed");
      const timingCovered = key==="timing" && (rows.some(f=>f.question==="What exact date is the website needed by?") || [...addressed].some(x=>clausesWithTiming.has(x)));
      if (!present && !timingCovered && !addressed.has(id)) rows.push({id,text,question,priority,status:"Missing",kind:"Gap",source:null,reason:"Planning detail not identified in the supplied text."});
    }
    return rows;
  }
  for (const answer of answers) {
    const target = findings().find(f=>f.id===answer.target && f.status!=="Confirmed");
    if (!target) throw new InputError("This question is no longer open. Reanalyse the current request.");
    const doc = "reply-"+target.id;
    const isTiming = target.question==="What exact date is the website needed by?";
    const replacements = clauses(answer.text,doc,target.id+"-a-",isTiming || /^gap-(?:audience|timing|acceptance|pages|content)$/.test(target.id));
    if (isTiming && replacements.some(f=>f.status==="Confirmed")) clausesWithTiming.add(target.id);
    if (!replacements.length) throw new InputError("Enter a clarification containing a statement.");
    documents[doc] = answer.text;
    addressed.add(target.id);
    active = active.filter(f=>f.id!==target.id).concat(replacements);
    if (active.length > 300) throw new InputError("Limit the combined brief to 300 statements.");
  }
  const rows = findings();
  const confirmed = rows.filter(f=>f.status==="Confirmed");
  const checklist = confirmed.filter(f=>f.kind==="Deliverable");
  const questions = rows.filter(f=>f.question).sort((a,b)=>Number(b.priority==="High")-Number(a.priority==="High"));
  const sections = [
    ["Confirmed deliverables",checklist],["Project details",confirmed.filter(f=>f.kind==="Constraint")],
    ["Exclusions",confirmed.filter(f=>f.kind==="Exclusion")],["Needs clarification",rows.filter(f=>f.status==="Unclear")],
    ["Missing information",rows.filter(f=>f.status==="Missing")]
  ];
  const brief = "# Project brief\n\n"+sections.map(([title,items])=>"## "+title+"\n"+(items.length ? items.map(f=>"- "+f.text).join("\n") : "None identified.")).join("\n\n");
  return {findings:rows,documents,confirmed:confirmed.length,total:rows.length,score:Math.round(confirmed.length*100/rows.length),checklist,questions,brief};
}