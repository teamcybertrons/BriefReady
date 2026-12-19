export class InputError extends Error {}
const tentative = /\b(?:might|maybe|may|could|possibly|perhaps|optional|ideally|preferably|consider(?:ing)?|nice[- ]to[- ]have|would be nice|if|unless|depending|subject to|whether|not decided|not specified|not set|not know|don't know|to decide|thinking about|thinking of|tbd|tbc|unsure|undecided|unknown|unclear|later|eventually|not sure|not yet|to be (?:confirmed|determined|decided))\b/i;
const vague = /\b(?:modern|intuitive|easy|simple|fast|quickly|soon|asap|seamless|user[- ]friendly|scalable|beautiful|etc|some|a few|sleek|better|reasonable|flexible|engaging|high[- ]quality|as needed)\b/i;
const exclusion = /\b(?:no|never|without|exclude[ds]?|excluding|out of scope|outside (?:the )?scope|not|don't|won't|cannot|can't|avoid|unnecessary|omit)\b/i;
const delivery = /^(?:(?:please|also)\s+)*(?:build|create|design|develop|deliver|provide|include|add|implement|support|integrate|enable|allow|produce|supply|generate|export|send|show|display|collect|use|separate|list|record|track|filter|change|update|modify|revise|adjust|set|make)\b|\b(?:we|i)\s+(?:need|require|want)\b|\b(?:must|shall|should|needs? to|will (?:include|support|provide|deliver|have|enable))\b/i;
const past = /\b(?:used to|used for|previously|used (?:to|a)|already|existing|formerly|last year|we had|we wanted|originally|instead of)\b/i;
const hasDetail = /\b(?:budget|deadline|due|target audience|audience|launch date|delivery date|timeline|intended for|aimed at|acceptance criteria|success metric)\b/i;
const gaps = [
  ["scope","Deliverables","Which concrete deliverables should the team produce?","High",null],
  ["audience","Intended audience","Who will use the finished work?","Medium",/\b(?:audience|intended for|aimed at|target users?|designed for)\b|(?:^|\s)for\s+(?:[a-z]+\s+){0,3}(?:customers?|clients?|users?|members?|patients?|students?|teachers?|shoppers?|buyers?|sellers?|merchants?|vendors?|teams?|staff|employees?|businesses?|consumers?|visitors?|subscribers?|coaches?|trainers?|doctors?|clinics?|restaurants?|owners?|freelancers?|agencies|developers?|admins?)\b/i],
  ["timing","Delivery timeline","When is delivery needed, or is the timeline open?","Medium",/\b(?:deadline|timeline|due|launch date|delivery date|within \d+ (?:days?|weeks?|months?)|by (?=\d|end|next|monday|tuesday|wednesday|thursday|friday|january|february|march|april|may|june|july|august|september|october|november|december))/i],
  ["acceptance","Acceptance criteria","How will the client decide the work is complete?","Medium",/\b(?:acceptance|success (?:criteria|metric)|approved when|complete when)\b/i]
];


const websiteScope = /^((?:(?:please|also)\s+)*(?:build|create|design|develop|deliver|provide)\s+|(?:we|i)\s+(?:need|require|want)\s+)((?:an?|the)\s+)?(?:(modern|simple|sleek|beautiful|intuitive|user[- ]friendly)\s+)?(website|web\s+site|site|web\s+app(?:lication)?)(?:\s+(quickly|fast|soon|asap|as soon as possible))?[.!]?$/i;
const websiteName = /\b(?:web\s?site|web\s+app(?:lication)?|(?:build|create|design|develop|deliver|need)\s+(?:(?:an?|the)\s+)?site)\b/i;
const siteGaps = [
  ["pages","Page count and scope","How many pages are needed, and which pages should be included?","High",/\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)[ -]+pages?\b|\b(?:page count|pages?)\s*:\s*[^.\s]|\b(?:pages? (?:are|include|will include)|(?:home|about|contact|services|pricing|product) pages?)\b/i],
  ["content","Content ownership","Who will provide the copy, images, and other content?","Medium",/\b(?:client|team|designer|developer|freelancer|we|i|you)(?:\s+(?:will\s+|must\s+|can\s+|to\s+)?|['\u2019]ll\s+)(?:provide|supply|send|write|prepare|deliver|create|own|handle|provides|supplies)\b[^.]*\b(?:copy|images|content|text|photos|assets)\b|\b(?:content|copy|images|assets)\s+(?:will be\s+|are\s+|is\s+)?(?:provided|supplied|written|owned)\s+by\b/i],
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


const undecided = /\b(?:haven['\u2019]t|hasn['\u2019]t|have not|has not)\s+(?:chosen|decided|agreed|set|confirmed|specified)\b|\b(?:still (?:choosing|deciding|being decided)|not (?:final|finalized|finalised)|aren['\u2019]t final|isn['\u2019]t final)\b/i;
const explicitExclusion = /^(?:(?:please|also)\s+)*(?:do not\b|don['\u2019]t\b|never\b|no\b|exclude\b|avoid\b|omit\b|keep\b.+\boff\b)|\b(?:we|i) (?:do not|don['\u2019]t) (?:want|need)\b|\b(?:out of scope|not (?:a )?part of this release|not in scope|not for (?:the |this )?first release|can wait)\b/i;

const correctionCue = /^(?:actually|correction|update|on second thought|change of plan)(?:\s*[,:\u2013\u2014]\s*|\s+)/i;
const confirmationLead = /^(?:yes|yeah|yep|sure|ok|okay|confirmed|agreed)(?:\s*[,:\u2013\u2014-]\s*|\s+(?=(?:please|also|build|create|design|develop|deliver|provide|include|add|implement|support|integrate|enable|allow|produce|supply|generate|export|send|show|display|collect|use|separate|list|record|track|filter|change|update|modify|revise|adjust|set|make|we|i|must|shall|should|needs?|will|do\s+not|don't|no|remove|drop|cancel|delete|skip|omit)\b))/i;
const approvalCondition = /\b(?:pending (?:\w+ ){0,2}(?:approval|confirmation|funding|sign-off)|(?:only )?(?:after|once|when|provided(?: that)?|subject to)\b[^.!?]*(?:approv\w*|funding|confirm\w*|sign[- ]off))\b/i;
function scopeStatement(text) {
  return text.replaceAll("\u2019","'").replace(correctionCue,"").replace(confirmationLead,"").replace(/^(?:(?:please|also)\s+)*/i,"");
}
function cancellation(text) {
  const bare = scopeStatement(text);
  const clean = bare.replace(/^(?:if|unless|once|provided that)\b[^,]+,\s*/i,"").replace(/^(?:maybe|possibly|perhaps)\s+/i,"")
    .replace(/^(?:(?:we|you|they|i)\s+(?:should|must|will|need to)\s+|(?:could|should|can)\s+(?:we|you|they|i)\s+)/i,"");
  const action = /^(?:remove|drop|cancel|delete|skip|leave out|omit)\s+(.+)|^(?:(?:we|i)\s+)?no longer\s+(?:(?:need|want|require|include|use)\s+)?(.+)|^(?:(?:we|i)\s+)?(?:don't|do not)\s+(?:need|want|include)\s+(.+?)\s+anymore[.!]?$/i.exec(clean);
  if (action) return action[1] || action[2] || action[3];
  const completed = /^(?:(?:we|i|the client)\s+(?:(?:have|has)\s+)?(?:cancelled|canceled|removed|dropped)|(?:cancelled|canceled)\s*:)\s+(.+)/i.exec(clean);
  if (completed) return completed[1];
  const retired = /^(.+?)\s+(?:is|are|was|were)\s+(?:no longer (?:needed|required|wanted|in scope)|not (?:needed|required|wanted) anymore)\b/i.exec(clean);
  if (retired) return retired[1];
  const passive = /^(.+?)\s+(?:(?:should|must|will|needs? to)\s+(?:not\s+)?be|is|are|was|were|has been|have been)\s+(?:removed|dropped|cancelled|canceled|deleted|omitted|excluded)\b/i.exec(clean);
  if (passive && !/\bnot be\b/i.test(clean)) return passive[1];
  if (tentative.test(text) || text.endsWith("?"))
    return /^(?:don't|do not)\s+(?:add|include|build|use|keep)\s+(.+)/i.exec(clean)?.[1] || null;
  if (correctionCue.test(text)) return /^(?:don't|do not)\s+(?:add|include|build|use|keep)\s+(.+)/i.exec(clean)?.[1] || null;
  return null;
}
function scopeReplacement(text, allowUnclear = false) {
  if (!allowUnclear && (text.endsWith("?") || tentative.test(text) || approvalCondition.test(text) || undecided.test(text))) return null;
  const bare = scopeStatement(text).replace(/^(?:maybe|possibly|perhaps)\s+(?:we should\s+)?/i,"");
  const match = /^replace\s+(.+?)\s+with\s+(.+?)[.!?]?$/di.exec(bare);
  const alternate = match || /^(?:use|add|include|build)\s+(.+?)\s+instead of\s+(.+?)[.!?]?$/di.exec(bare);
  if (alternate) {
    const offset = text.length - bare.length;
    const old = match ? 1 : 2, next = match ? 2 : 1;
    return {old:alternate[old], next:alternate[next], left:offset + alternate.indices[old][0], right:offset + alternate.indices[next][0]};
  }
  return null;
}
const deferred = /^(?:(?:please|also)\s+)*leave\b.+\bfor later\b/i;
const decisionChoice = /\bor\b/i;
const functionalChoice = /\b(?:search|filter)\s+by\b|\b(?:select|choose|pick)\b[^.!?]*\b(?:options?|choices?|one or more)\b|\b(?:success|pass(?:ed)?|approve[d]?|accept(?:ed)?|valid|allow(?:ed)?|enable[d]?|active|online|open|true|light|read|confirm(?:ed)?|complete[d]?|win|paid|in stock|csv|ascending)\s+or\s+(?:fail(?:ure|ed)?|reject(?:ed)?|declin(?:e|ed)|invalid|error|den(?:y|ied)|disabl(?:e|ed)|inactive|offline|closed|false|dark|write|cancel(?:led|ed)?|pending|loss|unpaid|out of stock|pdf|descending)\b/i;
const concreteArtifact = /\b(?:pages?|forms?|portals?|guides?|dashboards?|sites?|websites?|catalogues?|calendars?|screens?|help desk|confirmation emails?|reports?|views?|carts?|checkout)\b/i;
const requirement = /\b(?:it needs|needs? (?:an?|the)|we['\u2019]d like|we would like)\s+/i;
const committedContent = /\b(?:we|i)(?:['\u2019]ll| will) (?:send|supply|deliver|provide|call|update)\b|\b(?:our office|our team|the client) will (?:send|supply|deliver|provide|call|update)\b/i;


const monthPattern = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";
const datePattern = new RegExp(
  "\\b(?:(\\d{4})-(\\d{2})-(\\d{2})|(" + monthPattern + ")\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?|(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(" + monthPattern + ")(?:,?\\s+(\\d{4}))?|((?:next|this)\\s+)?(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday))\\b", "gi"
);
const monthKeys = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
const milestoneLabels = {launch:"launch date", delivery:"delivery deadline"};
const launchPrefix = /\b(?:launch|go[- ]live|release)\s+date\s*(?::|is\b|will be\b|on\b|of\b)?\s*|\b(?:launch|go live|(?:it|this|the site|the website|the app) live)\s+(?:on|by)\s+/i;
const deliveryPrefix = /\b(?:(?:delivery )?deadline|delivery date|due date)\s*(?::|is\b|will be\b|on\b|of\b)?\s*|\b(?:due|deliver(?:ed)?|ship(?:ped)?)\s+(?:on|by)\s+|^\s*(?:on|by)\s+/i;

const weekdayNames = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];

function collapseWeekdayDatePairs(rawDates, text) {
  const result = [];
  for (let i = 0; i < rawDates.length; i++) {
    const curr = rawDates[i];
    const next = rawDates[i + 1];
    if (curr.type === "weekday" && next && next.type === "calendar") {
      const currIdx = text.indexOf(curr.label);
      const nextIdx = currIdx >= 0 ? text.indexOf(next.label, currIdx + curr.label.length) : -1;
      const between = currIdx >= 0 && nextIdx >= 0 ? text.slice(currIdx + curr.label.length, nextIdx) : "";
      if (/^,?\s+$/.test(between)) {
        const matchesYear = next.year
          ? weekdayNames[new Date(Date.UTC(next.year, next.month - 1, next.day)).getUTCDay()] === curr.name
          : true;
        if (matchesYear) {
          result.push({
            ...next,
            weekday: curr.name,
            label: text.slice(currIdx, nextIdx + next.label.length)
          });
          i++;
          continue;
        }
      }
    }
    result.push(curr);
  }
  return result;
}

function datesIn(text) {
  const raw = Array.from(text.matchAll(datePattern), m=>{
    if (m[11]) return {type:"weekday", name:m[11].toLowerCase(), modifier:m[10]?.trim().toLowerCase(), label:m[0]};
    const month = m[2] ? Number(m[2]) : monthKeys.indexOf((m[4] || m[8]).slice(0,3).toLowerCase())+1;
    const day = Number(m[3] || m[5] || m[7]);
    const year = Number(m[1] || m[6] || m[9]) || null;
    const maxDays = [31,year && (year%4!==0 || (year%100===0 && year%400!==0)) ? 28 : 29,31,30,31,30,31,31,30,31,30,31];
    if (month<1 || month>12 || day<1 || day>maxDays[month-1]) return null;
    return {type:"calendar",month,day,year,label:m[0]};
  }).filter(Boolean);
  return collapseWeekdayDatePairs(raw, text);
}

function timingMilestone(text) {
  for (const [kind,pattern] of [["launch",launchPrefix],["delivery",deliveryPrefix]]) {
    const match = pattern.exec(text);
    if (!match) continue;
    const after = text.slice(match.index + match[0].length);
    // Ignore an incidental date elsewhere in a sentence about a feature.
    const dates = /^(?:on\s+|by\s+|to\s+)?(?:\d|(?:next|this)\s+|[a-z]{3})/i.test(after) ? datesIn(after) : [];
    if (dates.length && after.replace(/^(?:on|by|to)\s+/i,"").startsWith(dates[0].label)) return {kind,dates};
  }
  return null;
}

function datesDisagree(a,b) {
  if (a.type!==b.type) return false; // A named weekday might be the same calendar date.
  if (a.type==="weekday") return a.name!==b.name || !!(a.modifier && b.modifier && a.modifier!==b.modifier);
  return a.month!==b.month || a.day!==b.day || !!(a.year && b.year && a.year!==b.year);
}

const alternativeWording = /\b(?:or|either|also|alternatively|acceptable|fallback|option|unless|otherwise|works too|is fine too|could also)\b/i;
function alternateTiming(text) {
  const explicit = timingMilestone(text);
  if (explicit && explicit.dates.length>1 && alternativeWording.test(text) &&
      explicit.dates.some((a,i)=>explicit.dates.slice(i+1).some(b=>a.type!==b.type || datesDisagree(a,b)))) return explicit;
  // A preference alongside a second acceptable deadline remains a decision.
  if (!explicit && alternativeWording.test(text) && (/\b(?:delivery|deadline|due|deliver|ship|launch|go live|release)\b/i.test(text) || (delivery.test(text) && /\bby\s+/i.test(text)))) {
    const dates = datesIn(text);
    if (dates.length>1 && dates.some((a,i)=>dates.slice(i+1).some(b=>a.type!==b.type || datesDisagree(a,b)))) {
      return {kind:/\b(?:launch|go live|release)\b/i.test(text) ? "launch" : "delivery",dates};
    }
  }
  return null;
}

function followUpAlternative(text) {
  const dates = datesIn(text);
  if (dates.length!==1) return null;
  const p = text.indexOf(dates[0].label);
  const lead = text.slice(0,p).trim();
  const tail = text.slice(p+dates[0].label.length);
  return /^(?:(?:but|or|also|alternatively|otherwise|maybe|perhaps)\s*[,:\u2013\u2014]?\s*)?$/i.test(lead) &&
    (alternativeWording.test(text) || /\b(?:works|is fine|would work|is okay|is OK|is possible)\b/i.test(tail))
      ? dates[0] : null;
}

function findDateConflicts(rows) {
  const groups = new Map();
  let priorTiming = null;
  for (const row of rows) {
    if (!row.source) {priorTiming=null;continue;}
    const alternative = row.kind==="Exclusion" ? null : alternateTiming(row.text);
    const timing = alternative || (row.status==="Confirmed" && row.kind==="Constraint" ? timingMilestone(row.text) : null);
    if (timing && (alternative || timing.dates.length===1)) {
      const group = groups.get(timing.kind) || [];
      group.push({row,date:timing.dates[0],dates:timing.dates,alternative:!!alternative});
      groups.set(timing.kind,group);
      priorTiming={kind:timing.kind,document:row.source.document};
      continue;
    }
    const proposed = priorTiming?.document===row.source.document && followUpAlternative(row.text);
    if (proposed && row.kind!=="Exclusion") {
      groups.get(priorTiming.kind).push({row,date:proposed,dates:[proposed],alternative:true});
    } else priorTiming=null;
  }
  return [...groups].filter(([,group])=>group.some(entry=>entry.alternative && entry.dates.length>1) ||
    group.some((a,i)=>group.slice(i+1).some(b=>datesDisagree(a.date,b.date) || (b.alternative && a.date.type!==b.date.type))))
    .map(([kind,group])=>({kind,group}));
}

const negatedRemoval = /^(?:(?:please|we|you|team|must|should|also)\s+)*(?:do not|don['\u2019]t|never)\s+(?:remove|drop|cancel|delete|skip|omit|exclude|leave out)\s+(.+?)[.!?]?$/i;
const keepPositive = /^(?:(?:please|we|you|team|must|should|also)\s+)*(?:keep|retain|preserve)\s+(.+?)[.!?]?$/i;
const budgetLimitClause = /\bbudget\b[^.!?]*\b(?:cannot exceed|must not exceed|not exceed|no more than|at most|under|below|capped at|limit(?:ed)? to|at least|no less than|above|over|minimum|maximum|between\s+(?:[$£€₹]|USD|GBP|EUR|INR|Rs\.?)?\s*\d)/i;

function classify(text, header, detail) {
  const words = (header + " " + text).replaceAll("\u2019","'").trim();
  const cleanText = text.replaceAll("\u2019","'");
  const signals = words.replace(/\bmay (?=\d)/gi,"").replace(/\b(?:see|check|show|indicate|display) whether\b/gi,"view status");
  const isRetention = negatedRemoval.test(cleanText) ||
    (keepPositive.test(cleanText) && !exclusion.test(cleanText) && !explicitExclusion.test(cleanText) && !/\b(?:off|out of)\b/i.test(cleanText));
  const isBudgetLimit = budgetLimitClause.test(cleanText);
  const correction = !isRetention && cancellation(cleanText);
  const excluded = !isRetention && !isBudgetLimit && (!!correction || explicitExclusion.test(scopeStatement(cleanText)) || /\bout of (?:this|the) release\b/i.test(cleanText) || deferred.test(cleanText) || header === "out of scope");
  const requested = delivery.test(scopeStatement(cleanText)) || (concreteArtifact.test(cleanText) && requirement.test(cleanText));
  const unclear = (reason,question) => ({status:"Unclear",kind:"Context",priority:"High",reason,question});
  const commitmentNeedsDecision = tentative.test(excluded ? signals.replace(/\b(?:later|not yet)\b/gi,"") : signals) || approvalCondition.test(signals);
  if (text.endsWith("?") || (!excluded && alternateTiming(text)) || undecided.test(words) || commitmentNeedsDecision || (!isRetention && past.test(words)) || /\bnot only\b/i.test(words) ||
      (!excluded && decisionChoice.test(words) && !functionalChoice.test(words)))
    return unclear("Tentative, conditional or contextual wording.","What is the final decision on this item?");
  if (/^(?:yes|no|ok|okay|sure)[.!]?$/i.test(text)) return unclear("The answer needs a concrete project detail.","What specifically should the team record?");
  if (isRetention) return {status:"Confirmed",kind:"Deliverable",priority:"Medium",reason:"The client explicitly confirmed retaining this requirement."};
  if (isBudgetLimit) return {status:"Confirmed",kind:"Constraint",priority:"Medium",reason:"Project detail stated by the client."};
  if (excluded) return {status:"Confirmed",kind:"Exclusion",priority:"Medium",reason:correction ? "The client explicitly removed this requirement." : "The client explicitly describes a restriction."};
  if (exclusion.test(words)) {
    if (requested) return unclear("This statement combines a commitment and a restriction.","Which parts are included and which are excluded?");
    return {status:"Confirmed",kind:"Exclusion",priority:"Medium",reason:"The client explicitly describes a restriction."};
  }
  if (vague.test(requested && concreteArtifact.test(words) ? words.replace(/\bsimple\b/gi,"") : words)) return unclear("The wording leaves the expected result open to interpretation.","What observable result would satisfy this wording?");
  if (/^(?:budget|deadline|timeline|audience|acceptance criteria)\s*[:?.!]?$/i.test(text))
    return unclear("The answer needs a concrete project detail.","What specifically should the team record?");
  if (detail || timingMilestone(text) || /\b(?:live|launch|delivered|shipped) by (?=\S)/i.test(text) || hasDetail.test(text) || siteGaps[1][4].test(text) || committedContent.test(cleanText) ||
      (/^(?:[a-z]+\s+){0,2}(?:review|milestone|kickoff|demo|handoff|handover|sign[- ]?off|check[- ]?in|walkthrough|presentation|audit|meeting|sync|qa)\s*(?::|is(?:\s+on)?|on)\s*\S/i.test(cleanText) && datesIn(cleanText).length > 0))
    return {status:"Confirmed",kind:"Constraint",priority:"Medium",reason:"Project detail stated by the client."};
  if (requested || header === "Deliverables") return {status:"Confirmed",kind:"Deliverable",priority:"Medium",reason:"Explicit delivery instruction."};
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
  const separators = /(?<!\bRs)[.!?]+(?=\s|$)|[;\n]+|,?\s+but\s+(?=(?:(?:can|could|would|will|should)\s+(?:you|we|they)\b))|,?\s+and\s+(?=(?:then\s+)?(?:add|include|use|build|enable)\b|(?:(?:the|our|my)\s+)?(?:budget|deadline|delivery\s+date|launch\s+date|timeline|target\s+audience|audience|acceptance\s+criteria)\b)|,\s+(?=(?:actually|correction|on second thought)\b)|,?\s+(?:but|and)\s+(?=(?:maybe|possibly|perhaps|no\b|not\b|exclude\b|(?:actually\s*[,\u2013\u2014:]?\s*)?(?:remove|drop|cancel|delete|skip|omit|leave out|no longer need|replace)\b|we (?:might|may|could|do not)|do not|don't|must not))/gi;
  let start = 0;
  function take(end) {
    const raw = text.slice(start,end);
    let body = raw.replace(/^\s*(?:[-*•]\s+)?/,"").trimEnd();
    if (!body || /^\[client update\]$/i.test(body.trim())) return;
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
    const correction = (!header || header === "Deliverables") && scopeReplacement(body);
    const byCandidate = !header && !detail && /\s+by\s+/i.exec(body);
    const by = byCandidate && (alternateTiming(body) ||
      (!tentative.test(body.replace(/\bmay (?=\d)/gi,"")) && !approvalCondition.test(body) && !body.endsWith("?") &&
       timingMilestone(body.slice(byCandidate.index).trim()))) ? byCandidate : null;
    const base = by && body.slice(0,by.index).trim();
    if (correction) {
      const {left,right} = correction;
      if (left>=0 && right>=0 && left!==right) {
        const source = {document,start:from,end:to};
        const isPronounTarget = /^(?:it|them|this|that|those|these)(?:\s+(?:feature|requirement|option))?$/i.test(correction.old.trim());
        const prevRow = rows[rows.length - 1];
        const addId = prefix+(from+right)+"-"+(from+right+correction.next.length);
        const keep = classify("Add "+correction.next,header,detail);
        if (isPronounTarget && prevRow?.kind === "Exclusion" && prevRow.status === "Confirmed") {
          rows.push({id:addId,text:"Add "+correction.next,source:{document,start:from+right,end:from+right+correction.next.length},
            relatedSources:[source, prevRow.source].filter(Boolean),...keep});
        } else {
          const oldId = prefix+(from+left)+"-"+(from+left+correction.old.length);
          // One explicit replacement supplies one removal and one new scope statement.
          rows.push({id:oldId,text:"Remove "+correction.old,source:{document,start:from+left,end:from+left+correction.old.length},
            relatedSources:[source],status:"Confirmed",kind:"Exclusion",priority:"Medium",reason:"The client replaced this requirement."});
          rows.push({id:addId,text:"Add "+correction.next,source:{document,start:from+right,end:from+right+correction.next.length},
            relatedSources:[source],...keep});
        }
        if (rows.length>200) throw new InputError("Use at most 200 statements per input.");
        return;
      }
    }
    if (base && /^(?:(?:please|also)\s+)*(?:build|create|add|deliver|ship)\s+\S/i.test(base)) {
      const firm = classify(base,header,detail);
      if (firm.status==="Confirmed" && firm.kind==="Deliverable") {
        const offset = by.index + by[0].search(/\S/);
        const dateText = body.slice(offset);
        rows.push({id:prefix+from+"-"+(from+base.length),text:base,source:{document,start:from,end:from+base.length},...firm});
        rows.push({id:prefix+(from+offset)+"-"+to,text:dateText,source:{document,start:from+offset,end:to},...classify(dateText,header,detail)});
        if (rows.length>200) throw new InputError("Use at most 200 statements per input.");
        return;
      }
    }
    const pieces = splitWebsiteScope(body,header,detail,from,document,prefix);
    if (pieces) rows.push(...pieces);
    else rows.push({id:prefix+from+"-"+to,text:body,source:{document,start:from,end:to},...classify(body,header,detail)});
    if (rows.length > 200) throw new InputError("Use at most 200 statements per input.");
  }
  for (const match of text.matchAll(separators)) {
    // A shared qualifier or final question mark can govern both coordinated verbs.
    if (/^\s*,?\s*and\s+$/i.test(match[0])) {
      const lead = text.slice(start,match.index).trim();
      const tail = text.slice(match.index + match[0].length).split(/[;.!?\n](?=\s|$)/,1)[0];
      const boundary = match.index + match[0].length + tail.length;
      if (text[boundary] === "?" || tentative.test(lead) || approvalCondition.test(lead) ||
          undecided.test(lead) || past.test(lead)) continue;
      if (cancellation(lead) ? tentative.test(tail) || approvalCondition.test(tail) : exclusion.test(lead)) continue;
    }
    const punctuation = /^[.!?]/.test(match[0]);
    take(match.index + (punctuation ? match[0].length : 0));
    start = match.index + match[0].length;
    if (match[0].includes("\n") && /\n[ \t\r]*\n/.test(text.slice(match.index).match(/^\s*/)[0])) header = "";
  }
  take(text.length);
  // Introductory scope remains valid unless the next finding specifies that same site.
  return rows.filter((f,i)=>{
    const next=rows[i+1];
    return f.reason!==introReason || !next || next.kind!=="Deliverable" || next.status!=="Confirmed" ||
      !websiteName.test(next.text) || /\b(?:second|another|separate|different|for)\b/i.test(next.text);
  });
}

const scopeStop = new Set(("a an the to for of and is are be we i it our should must shall will need needs want required include includes excluded exclude without no not out scope build add create do dont please avoid omit never collect integrate yet longer remove drop cancel delete skip leave off actually correction update now use implement make keep ship deliver support feature features").split(" "));
function scopeTerms(text) {
  return (text.toLowerCase().replaceAll(/[\u2019']/g,"").match(/[a-z0-9]+/g) || [])
    .filter(w=>!scopeStop.has(w)).map(w=>w.length>3 && /[^sui]s$/.test(w) ? w.slice(0,-1) : w);
}

function proposedRemoval(text) {
  const proposal = scopeStatement(text).replace(/^(?:maybe|perhaps|possibly)\s+/i, "");
  if (explicitExclusion.test(proposal)) return proposal;
  const optional = /^(.+?)\s+(?:is|are|remains?)\s+(?:optional|undecided|pending approval)\b/i.exec(proposal);
  if (optional) return optional[1];
  const choice = /\bwhether to (?:keep|include|drop|remove)\s+(.+)/i.exec(proposal);
  if (choice) return choice[1];
  return scopeReplacement(text,true)?.old;
}

function excludedSubjects(row, target) {
  const content = (target ? target.replace(/\s+(?:if|unless|depending on|when|once|later|eventually|maybe|perhaps)\b.*$/i,"") : row.text)
    .replace(/\b(?:for (?:this|that|the first) (?:release|version|edition)|not (?:a )?part of this release|out of scope|in scope|for later|can wait)\b.*/i,"")
    .replace(/\s+off (?:the )?(?:site|website)\b.*/i,"");
  return content.split(/,|\bor\b|\band\b/i).map(scopeTerms).filter(part=>part.length);
}

function orderedSpan(row, text, start, id, display=text) {
  return {...row,id,text:display,
    source:{...row.source,start:row.source.start+start,end:row.source.start+start+text.length}};
}

function reconcile(rows, conflicts = new Map()) {
  const blocked = rows.flatMap((row,i)=>{
    const change = cancellation(row.text) || (row.status==="Unclear" && proposedRemoval(row.text));
    if (!row.source || (row.kind!=="Exclusion" && !(change && row.status==="Unclear"))) return [];
    const previous = rows[i-1];
    if (/^(?:that|it|this)(?: feature| requirement)?[.!?]?$/i.test(change) &&
        previous?.kind==="Deliverable" && previous.source.document===row.source.document) {
      return [{row,i,explicit:row.status==="Confirmed",parts:[scopeTerms(previous.text)],referent:previous}];
    }
    return [{row,i,explicit:!!change && row.status==="Confirmed",parts:excludedSubjects(row,change)}];
  });
  const history = new Map();
  const disputed = new Map();
  const derived = rows.flatMap((row,i)=>{
    const pendingScope = row.status==="Unclear" && !blocked.some(block=>block.row===row) &&
      delivery.test(row.text.replace(/^(?:maybe|perhaps|possibly)\s+/i,""));
    if (row.kind==="Constraint" && row.status==="Confirmed" && row.source) {
      const cancellingBlock = blocked.find(block =>
        block.explicit && block.i > i && !!cancellation(block.row.text) &&
        dependentConstraintMatch(row, new Set(block.parts.flat())).matched
      );
      if (cancellingBlock) {
        const dep = dependentConstraintMatch(row, new Set(cancellingBlock.parts.flat()));
        return [{
          ...row,
          status:"Unclear",
          priority:"High",
          reason:"This constraint or acceptance criterion references a removed or changed requirement and requires confirmation.",
          question: dep.isPayment
            ? "Should an alternative payment method be used, or should this payment-related requirement be updated or removed?"
            : "Should this dependent constraint or acceptance criterion be updated, replaced, or removed?",
          relatedSources:[...(row.relatedSources || []), cancellingBlock.row.source]
        }];
      }
      return [row];
    }
    if ((!pendingScope && row.kind!=="Deliverable") || !row.source) return [row];
    const terms = new Set(scopeTerms(row.text));
    const matches = blocked.filter(({row:blocker,parts,referent})=>(!referent || referent===row) &&
      !(blocker.reason==="The client replaced this requirement." && row.relatedSources?.some(source=>
        source.document===row.source.document && source.start<=row.source.start && source.end>=row.source.end &&
        blocker.relatedSources?.includes(source))) &&
      parts.some(part=>part.every(w=>terms.has(w))));
    if (!matches.length) return [row];
    const correction = matches.find(block=>block.explicit && block.i>i);
    const sources = matches.map(block=>block.row.source);
    const compoundParts = splitCompoundItems(row);
    if (compoundParts.length >= 2) {
      const isPartMatched = part => {
        const pTerms = subjectTerms(part.text);
        const pScope = new Set(scopeTerms(part.text));
        return matches.some(({parts}) =>
          parts.some(pt => pt.every(w => pScope.has(w))) ||
          termsMatchExclusion(pTerms, new Set(parts.flat()))
        );
      };
      const cancelledParts = compoundParts.filter(isPartMatched);
      const keptParts = compoundParts.filter(p => !cancelledParts.includes(p));
      if (cancelledParts.length > 0 && keptParts.length > 0) {
        const keptRows = keptParts.map(k => ({...k, id: row.id + "-kept-" + k.source.start}));
        if (correction && matches.every(block => block.explicit && block.i > i)) {
          for (const {row:blocker} of matches) {
            const prior = history.get(blocker.id) || [];
            history.set(blocker.id, [...prior, ...cancelledParts.map(c => c.source)]);
          }
          return keptRows;
        }
        for (const {row:blocker} of matches) {
          const others = disputed.get(blocker.id) || [];
          disputed.set(blocker.id, [...others, ...cancelledParts.map(c => c.source)]);
        }
        return [
          ...keptRows,
          ...cancelledParts.map(c => ({
            ...c,
            id: row.id + "-disputed-" + c.source.start,
            status: "Unclear",
            priority: "High",
            reason: "This requirement overlaps a removal or exclusion; it is not on the confirmed checklist.",
            question: "Should this requirement be included or excluded?",
            relatedSources: sources
          }))
        ];
      }
    }
    const withPart = /\s+with\s+|\s+and\s+(?=(?:a|an|the)\s+)/i.exec(row.text);
    let retained = [];
    let affected = row;
    if (withPart) {
      const main = row.text.slice(0,withPart.index).trimEnd();
      const start = withPart.index+withPart[0].length;
      const tail = row.text.slice(start);
      const mainTerms = new Set(scopeTerms(main));
      const hits = text=>{
        const list = new Set(scopeTerms(text));
        return matches.some(({parts})=>parts.some(part=>part.every(w=>list.has(w))));
      };
      // Only split a clear base deliverable plus independent named features.
      if (mainTerms.size && delivery.test(main) && !hits(main) && hits(tail)) {
        retained = [orderedSpan(row,main,0,row.id+"-kept")];
        const found = [];
        let endOfPart = start;
        for (const part of tail.split(/\s*,\s*|\s+\band\s+/i)) {
          const offset = row.text.indexOf(part,endOfPart);
          endOfPart = offset+part.length;
          const clean = part.trim().replace(/[.!]+$/,"");
          if (!clean) continue;
          const pos = offset+part.indexOf(clean);
          if (hits(clean)) found.push({clean,pos});
          else if (/^(?:a|an|the)\s+[\p{L}][\p{L}\d -]*$/iu.test(clean) && !tentative.test(clean) && !vague.test(clean))
            retained.push(orderedSpan(row,clean,pos,row.id+"-kept-"+pos,"Add "+clean));
        }
        if (found.length===1) {
          const {clean,pos} = found[0];
          const tailTerms = new Set(scopeTerms(clean));
          if (matches.every(({parts})=>parts.some(part=>part.every(w=>tailTerms.has(w)))))
            affected = orderedSpan(row,clean,pos,row.id);
        }
        // If the target cannot be isolated, do not promote any of the affected tail.
        if (affected===row) retained=retained.slice(0,1);
      }
    }
    if (correction && (affected!==row || !retained.length) && matches.every(block=>block.explicit && block.i>i)) {
      for (const {row:blocker} of matches) {
        const prior = history.get(blocker.id) || [];
        history.set(blocker.id,[...prior,affected.source]);
      }
      return retained;
    }
    for (const {row:blocker} of matches) {
      const others = disputed.get(blocker.id) || [];
      disputed.set(blocker.id,[...others,affected.source]);
    }
    conflicts.set(affected.id,{retained, matches, affected});
    return [...retained,{...affected,status:"Unclear",priority:"High",
      reason:"This requirement overlaps a removal or exclusion; it is not on the confirmed checklist.",
      question:"Should this requirement be included or excluded?",relatedSources:sources}];
  });
  return derived.map(row=>{
    const opposing = disputed.get(row.id);
    const prior = history.get(row.id);
    if (!opposing && !prior) return row;
    return {...row, relatedSources:[...(row.relatedSources || []),...(prior || []),...(opposing || [])],
      ...(opposing ? {status:"Unclear", priority:"High", question:undefined, reason:"The client also requested this scope. Resolve the linked inclusion question."} : {})};
  });
}

const pageNumbers = ["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const pageCount = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)[ -]pages?\b/i;
const budgetRange = /\b(?:between\s+(?:[$£€₹]|USD|GBP|EUR|INR|Rs\.?)?\s*\d[\d,]*(?:\.\d+)?k?\s+and\s+(?:[$£€₹]|USD|GBP|EUR|INR|Rs\.?)?\s*\d|\d[\d,]*(?:\.\d+)?k?\s*(?:to|[-–—])\s*(?:[$£€₹]|USD|GBP|EUR|INR|Rs\.?)?\s*\d)/i;
const budgetScopeQualifier = /\b(design|development|dev|hosting|marketing|seo|content|copy|photo(?:graphy)?|video|frontend|backend|mobile|app|maintenance|support|ads?|advertising|infra(?:structure)?|cloud|testing|qa)\s+budget\b/i;
const budgetMoneyPattern = /^(?:(?:actually|correction|update|yes|sure|confirmed|agreed)\s*[,:\u2013\u2014]?\s*)?(?:(?:(?:the|our|my|total|final|confirmed|agreed|approved|settled|exact|fixed|capped|project|estimated|maximum|max|updated|revised|new)\s+)*(?:[a-z]+\s+)?budget\s*(?:is|should be|will be|of|to|:|=)\s*(?:around|about|roughly|approximately|up to)?\s*)?(?:(USD|GBP|EUR|INR|Rs\.?)\s*|([$£€₹])\s*)?(\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?)(k)?(?:\s*(USD|GBP|EUR|INR|Rs\.?|rupees?|dollars?|pounds?|euros?))?[.!]?$/i;

function normalizeCurrency(code, symbol) {
  const map = { "$": "USD", "£": "GBP", "€": "EUR", "₹": "INR", "rs": "INR", "rs.": "INR", "rupee": "INR", "rupees": "INR", "dollar": "USD", "dollars": "USD", "pound": "GBP", "pounds": "GBP", "euro": "EUR", "euros": "EUR" };
  const raw = (code || symbol || "").trim().toLowerCase();
  return map[raw] || raw.toUpperCase();
}

const budgetMaxPattern = /\b(?:cannot exceed|must not exceed|not exceed|no more than|at most|max(?:imum)?(?:\s+budget)?(?:\s+is|\s+of|:|=)?|up to|under|below|capped at|limit(?:ed)? to)\s*(?:(USD|GBP|EUR|INR|Rs\.?)\s*|([$£€₹])\s*)?(\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?)(k)?(?:\s*(USD|GBP|EUR|INR|Rs\.?|rupees?|dollars?|pounds?|euros?))?/i;
const budgetMinPattern = /\b(?:at least|min(?:imum)?(?:\s+budget)?(?:\s+is|\s+of|:|=)?|no less than|above|over|starting at)\s*(?:(USD|GBP|EUR|INR|Rs\.?)\s*|([$£€₹])\s*)?(\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?)(k)?(?:\s*(USD|GBP|EUR|INR|Rs\.?|rupees?|dollars?|pounds?|euros?))?/i;
const budgetBetweenPattern = /\b(?:between\s+|from\s+)?(?:(USD|GBP|EUR|INR|Rs\.?)\s*|([$£€₹])\s*)?(\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?)(k)?(?:\s*(USD|GBP|EUR|INR|Rs\.?|rupees?|dollars?|pounds?|euros?))?\s+(?:and|to|[-–—])\s+(?:(USD|GBP|EUR|INR|Rs\.?)\s*|([$£€₹])\s*)?(\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?)(k)?(?:\s*(USD|GBP|EUR|INR|Rs\.?|rupees?|dollars?|pounds?|euros?))?/i;

function quantity(text, kind) {
  if (kind === "budget") {
    const clean = String(text || "").replaceAll("\u2019", "'").trim();
    const scopeMatch = budgetScopeQualifier.exec(clean);
    const key = scopeMatch ? `budget:${scopeMatch[1].toLowerCase()}` : "budget";
    if (budgetRange.test(clean)) {
      const rm = budgetBetweenPattern.exec(clean);
      if (!rm) return null;
      const n1 = Number(rm[3].replaceAll(",", "")) * (rm[4] ? 1000 : 1);
      const n2 = Number(rm[8].replaceAll(",", "")) * (rm[9] ? 1000 : 1);
      const curr = normalizeCurrency(rm[1] || rm[5] || rm[6] || rm[10], rm[2] || rm[7]);
      if (!Number.isFinite(n1) || !Number.isFinite(n2) || n1 <= 0 || n2 < n1) return null;
      return { key, kind: "range", currency: curr, min: n1, max: n2, value: `${n1}-${n2}${curr}` };
    }
    const maxM = budgetMaxPattern.exec(clean);
    if (maxM) {
      const n = Number(maxM[3].replaceAll(",", "")) * (maxM[4] ? 1000 : 1);
      const curr = normalizeCurrency(maxM[1] || maxM[5], maxM[2]);
      if (!Number.isFinite(n) || n <= 0) return null;
      return { key, kind: "max", currency: curr, min: 0, max: n, value: `<=${n}${curr}` };
    }
    const minM = budgetMinPattern.exec(clean);
    if (minM) {
      const n = Number(minM[3].replaceAll(",", "")) * (minM[4] ? 1000 : 1);
      const curr = normalizeCurrency(minM[1] || minM[5], minM[2]);
      if (!Number.isFinite(n) || n <= 0) return null;
      return { key, kind: "min", currency: curr, min: n, max: Infinity, value: `>=${n}${curr}` };
    }
    const match = budgetMoneyPattern.exec(clean);
    if (!match) return null;
    const currencyPrefix = match[1] || "";
    const currencySymbol = match[2] || "";
    const rawNum = Number(match[3].replaceAll(",", ""));
    if (!Number.isFinite(rawNum) || rawNum <= 0) return null;
    const numeric = match[4] ? rawNum * 1000 : rawNum;
    const currencySuffix = match[5] || "";
    const currency = normalizeCurrency(currencyPrefix || currencySuffix, currencySymbol);
    return { key, kind: "exact", currency, min: numeric, max: numeric, value: `${numeric}${currency}` };
  }
  const match = pageCount.exec(text);
  if (!match) return null;
  const key = text.toLowerCase().replace(pageCount,"# pages").replace(/\b(an?)\b/,"a").replace(/[.!]$/, "");
  return {key,value:Number(match[1]) || pageNumbers.indexOf(match[1].toLowerCase())};
}

function budgetsConflict(measures) {
  for (let i = 0; i < measures.length; i++) {
    for (let j = i + 1; j < measures.length; j++) {
      const a = measures[i];
      const b = measures[j];
      if (a.currency && b.currency && a.currency !== b.currency) return true;
      if (Math.max(a.min, b.min) > Math.min(a.max, b.max)) return true;
    }
  }
  return false;
}

function flagQuantityConflicts(rows, decisions) {
  const groups = new Map();
  const supersededIds = new Set();
  for (let idx = 0; idx < rows.length; idx++) {
    const row = rows[idx];
    if (!row || supersededIds.has(row.id) || row.status !== "Confirmed") continue;
    const kind = row.kind === "Constraint" && /\bbudget\b/i.test(row.text) ? "budget" : "page count";
    if (kind === "page count" && row.kind !== "Deliverable") continue;
    const measure = quantity(row.text,kind);
    if (!measure) continue;
    const group = groups.get(measure.key) || {kind,key:measure.key,values:new Set(),measures:[],members:[]};
    // Explicit correction cue (e.g. "Actually, budget is INR 40,000.") supersedes prior values of the same scope.
    if (kind === "budget" && group.members.length > 0 && correctionCue.test(row.text.trim())) {
      const supersededSources = group.members.map(m => m.source).filter(Boolean);
      const updatedRow = { ...row, relatedSources: [...(row.relatedSources || []), ...supersededSources] };
      rows[idx] = updatedRow;
      for (const prev of group.members) supersededIds.add(prev.id);
      group.values.clear();
      group.values.add(measure.value);
      group.measures = [measure];
      group.members = [updatedRow];
      groups.set(measure.key, group);
      continue;
    }
    group.values.add(measure.value);
    group.measures.push(measure);
    group.members.push(row);
    groups.set(measure.key,group);
  }
  if (supersededIds.size > 0) {
    for (let i = rows.length - 1; i >= 0; i--) {
      if (supersededIds.has(rows[i].id)) rows.splice(i, 1);
    }
  }
  for (const group of groups.values()) {
    const hasConflict = group.kind === "budget" ? budgetsConflict(group.measures) : group.values.size >= 2;
    if (!hasConflict) continue;
    const first = group.members[0];
    decisions.set(first.id,group);
    for (const row of group.members) {
      rows[rows.indexOf(row)] = {...row,status:"Unclear",priority:"High",
        reason:"The client supplied conflicting values for the same "+group.kind+".",
        relatedSources:[...(row.relatedSources || []),...group.members.filter(other=>other!==row).map(other=>other.source)],
        question:row===first ? "Which "+group.kind+" should we use?" : undefined};
    }
  }
}

function deduplicateFindings(rows) {
  const unique = [];
  const byKey = new Map();
  const sourceKey = s => (s ? `${s.document}:${s.start}:${s.end}` : "");

  for (const row of rows) {
    if (!row || row.kind === "Gap") {
      unique.push(row);
      continue;
    }
    const key = `${row.status}|${row.kind}|${normalizeRequirement(row.text)}`;
    const existing = byKey.get(key);
    if (!existing) {
      const cloned = { ...row };
      byKey.set(key, cloned);
      unique.push(cloned);
      continue;
    }
    const seenSources = new Set([
      ...(existing.source ? [sourceKey(existing.source)] : []),
      ...(existing.relatedSources || []).map(sourceKey)
    ]);
    const extraSources = [];
    for (const src of [row.source, ...(row.relatedSources || [])]) {
      const sk = sourceKey(src);
      if (src && sk && !seenSources.has(sk)) {
        seenSources.add(sk);
        extraSources.push(src);
      }
    }
    if (extraSources.length) {
      existing.relatedSources = [...(existing.relatedSources || []), ...extraSources];
    }
    if (!existing.question && row.question) {
      existing.question = row.question;
    }
  }
  return unique;
}

function appendPlanningGaps(rows, addressed = new Set(), clausesWithTiming = new Set()) {
  const hasWebsite = rows.some(f=>f.kind==="Deliverable" && f.status==="Confirmed" && websiteName.test(f.text));
  for (const [key,text,question,priority,pattern] of hasWebsite ? [...gaps,...siteGaps] : gaps) {
    const id = "gap-"+key;
    const present = pattern ? rows.some(f=>pattern.test(f.text) && (!(key==="pages" || key==="content") || f.status==="Confirmed")) : rows.some(f=>f.kind==="Deliverable" && f.status==="Confirmed");
    const timingCovered = key==="timing" && (rows.some(f=>(f.question && f.question.startsWith("Which ") && /date|deadline/.test(f.question)) || f.question==="What exact date is the website needed by?" || (f.kind==="Constraint" && timingMilestone(f.text))) || [...addressed].some(x=>clausesWithTiming.has(x)));
    if (!present && !timingCovered && !addressed.has(id)) rows.push({id,text,question,priority,status:"Missing",kind:"Gap",source:null,reason:"Planning detail not identified in the supplied text."});
  }
  return rows;
}

function buildAnalysisResult(rows, documents) {
  const confirmed = rows.filter(f=>f.status==="Confirmed");
  const checklist = confirmed.filter(f=>f.kind==="Deliverable");
  const questions = rows.filter(f=>f.question).sort((a,b)=>Number(b.priority==="High")-Number(a.priority==="High"));
  const sections = [
    ["Confirmed deliverables",checklist],["Project details",confirmed.filter(f=>f.kind==="Constraint")],
    ["Exclusions",confirmed.filter(f=>f.kind==="Exclusion")],["Needs clarification",rows.filter(f=>f.status==="Unclear")],
    ["Missing information",rows.filter(f=>f.status==="Missing")]
  ];
  const brief = "# Project brief\n\n"+sections.map(([title,items])=>"## "+title+"\n"+(items.length ? items.map(f=>"- "+(f.status==="Confirmed" ? "" : "To be confirmed: ")+f.text).join("\n") : "None identified.")).join("\n\n");
  return {findings:rows,documents,confirmed:confirmed.length,total:rows.length,score:rows.length ? Math.round(confirmed.length*100/rows.length) : 0,checklist,questions,brief};
}

export function analyse(value) {
  const {request,answers} = validate(value);
  const documents = {request};
  let active = clauses(request,"request","s-");
  const addressed = new Set();
  const clausesWithTiming = new Set();
  const detailQuestions = new Map();
  function findings(conflicts, quantities = new Map()) {
    const rows = reconcile(active,conflicts);
    flagQuantityConflicts(rows,quantities);
    flagStaleQuantityDependencies(rows);
    for (const {kind,group} of findDateConflicts(rows)) {
      const name = milestoneLabels[kind];
      const choices = [...new Set(group.flatMap(({dates})=>dates.map(date=>date.label)))].join("; ");
      for (const [i,{row}] of group.entries()) {
        const index = rows.indexOf(row);
        rows[index] = {...row, status:"Unclear", priority:"High",
          reason:"The stated "+name+" is inconsistent: "+choices+".",
          relatedSources:[...(row.relatedSources || []),...group.filter(entry=>entry.row!==row).map(entry=>entry.row.source)],
          question:undefined,
          ...(i===0 ? {question:"Which "+name+" should we use?"} : {})
        };
      }
    }
    return appendPlanningGaps(deduplicateFindings(rows), addressed, clausesWithTiming);
  }
  for (const answer of answers) {
    const conflicts = new Map();
    const quantities = new Map();
    const openFindings = findings(conflicts,quantities);
    const target = openFindings.find(f=>f.id===answer.target && f.question) ||
      openFindings.find(f=>"baseline-"+f.id===answer.target && f.question);
    if (!target) throw new InputError("This question is no longer open. Reanalyse the current request.");
    const doc = "reply-"+target.id;
    const conflict = findDateConflicts(reconcile(active)).find(({group})=>group.some(({row})=>row.id===target.id));
    const detailQuestion = detailQuestions.get(target.id) ||
      ((/^gap-(?:audience|timing|acceptance|pages|content)$/.test(target.id) || target.question==="What exact date is the website needed by?") && target.question);
    const isTiming = !!conflict || detailQuestion==="What exact date is the website needed by?";
    let replacements = clauses(answer.text,doc,target.id+"-a-",!!detailQuestion || isTiming);
    const isStaleQuantityDecision = typeof target.reason === "string" && target.reason.includes("updated deliverable specifies");
    if (isStaleQuantityDecision && replacements.length === 1) {
      const cleanAns = answer.text.trim();
      const targetMatch = /specifies\s+(\d+)\s+pages/i.exec(target.reason);
      const nextPages = targetMatch?.[1];
      if (!tentative.test(cleanAns) && !undecided.test(cleanAns) && !cleanAns.endsWith("?")) {
        if (/^(?:yes|ok|okay|sure|agreed|update|confirm)(?:[.!,\s]|$)/i.test(cleanAns) && nextPages && (!pageCount.test(cleanAns) || cleanAns.includes(nextPages))) {
          replacements[0] = {
            ...replacements[0],
            text: target.text.replace(pageCount, `${nextPages} pages`),
            status: "Confirmed",
            kind: "Constraint",
            priority: "Medium",
            question: undefined,
            reason: "The client confirmed the updated acceptance criterion.",
            relatedSources: [...(replacements[0].relatedSources || []), target.source, ...(target.relatedSources || [])]
          };
        } else if (replacements[0].status === "Confirmed") {
          replacements[0] = {
            ...replacements[0],
            kind: "Constraint",
            relatedSources: [...(replacements[0].relatedSources || []), target.source, ...(target.relatedSources || [])]
          };
        }
      }
    }
    const isDependentDecision = target.reason === "This constraint or acceptance criterion references a removed or changed requirement and requires confirmation.";
    if (isDependentDecision && replacements.length === 1) {
      const cleanAns = answer.text.trim();
      const isConcrete = !tentative.test(cleanAns) && !undecided.test(cleanAns) && !cleanAns.endsWith("?") &&
        !/^(?:yes|no|ok|okay|sure)[.!]?$/i.test(cleanAns);
      if (isConcrete && (target.kind === "Constraint" || /^acceptance criteria\s*:/i.test(target.text)) && !exclusion.test(cleanAns)) {
        const cleanReply = cleanAns.replace(/[.!?]+$/, "");
        const updatedText = /^acceptance criteria\s*:/i.test(cleanAns)
          ? cleanAns
          : /^acceptance criteria\s*:/i.test(target.text)
            ? `Acceptance criteria: ${target.text.replace(/^acceptance criteria\s*:\s*/i, "").replace(/[.!?]+$/, "")} (${cleanReply}).`
            : `Acceptance criteria: ${cleanReply}.`;
        replacements[0] = {
          ...replacements[0],
          text: updatedText,
          status: "Confirmed",
          kind: "Constraint",
          priority: "Medium",
          question: undefined,
          reason: "The client confirmed the updated dependent requirement.",
          relatedSources: [...(replacements[0].relatedSources || []), target.source, ...(target.relatedSources || [])]
        };
      } else if (replacements[0].status === "Unclear" && replacements[0].kind === "Context" && isConcrete) {
        replacements[0] = {
          ...replacements[0],
          text: /^acceptance criteria\s*:/i.test(cleanAns) ? cleanAns : `Acceptance criteria: ${cleanAns.replace(/[.!?]+$/, "")}.`,
          status: "Confirmed",
          kind: "Constraint",
          priority: "Medium",
          question: undefined,
          reason: "The client confirmed the updated dependent requirement.",
          relatedSources: [...(replacements[0].relatedSources || []), target.source, ...(target.relatedSources || [])]
        };
      } else if (replacements[0].status === "Confirmed") {
        replacements[0] = {
          ...replacements[0],
          relatedSources: [...(replacements[0].relatedSources || []), target.source, ...(target.relatedSources || [])]
        };
      }
    }
    if (detailQuestion) for (const row of replacements) {
      if (row.status==="Unclear") {
        row.question = detailQuestion;
        detailQuestions.set(row.id,detailQuestion);
      }
    }
    if (conflict) {
      const ignoreClause = /^(?:please\s+)?(?:ignore|disregard|drop|forget|skip|cancel|remove|omit|not\b|instead of|rather than)\b/i;
      const effectiveReplacements = replacements.filter(r => !ignoreClause.test(r.text.trim()));
      const confirmation = effectiveReplacements[0];
      const answerDate = datesIn(confirmation?.text || answer.text);
      const explicitMilestone = confirmation && timingMilestone(confirmation.text);
      const dateText = answerDate[0]?.label || "";
      const settledDate = (confirmation?.text || answer.text).trim().replace(/[.!]+$/, "")
        .replace(confirmationLead,"")
        .replace(/^(?:(?:we|i) confirm\s+|confirmed(?: date)?\s*:\s*|(?:please )?use\s+)/i,"")
        .replace(/\s+is (?:confirmed|final)$/i,"") === dateText;
      const allDateConflicts = findDateConflicts(reconcile(active));
      const milestoneMatches = explicitMilestone
        ? (explicitMilestone.kind === conflict.kind || allDateConflicts.length === 1)
        : settledDate;
      if (effectiveReplacements.length!==1 || answerDate.length!==1 || confirmation?.status!=="Confirmed" || confirmation.kind!=="Constraint" || !milestoneMatches)
        throw new InputError("Enter one confirmed "+milestoneLabels[conflict.kind]+", such as "+conflict.group[0].date.label+".");
      confirmation.kind = "Constraint";
      if (!explicitMilestone) confirmation.text = milestoneLabels[conflict.kind][0].toUpperCase()+milestoneLabels[conflict.kind].slice(1)+": "+dateText+".";

      confirmation.reason = "The client confirmed the "+milestoneLabels[conflict.kind]+".";
      confirmation.relatedSources = conflict.group.map(({row})=>row.source);
      replacements = [confirmation];
    }
    if (isTiming && replacements.some(f=>f.status==="Confirmed")) clausesWithTiming.add(target.id);
    if (!replacements.length) throw new InputError("Enter a clarification containing a statement.");
    documents[doc] = answer.text;
    addressed.add(target.id);
    const replaced = new Set(conflict ? conflict.group.map(({row})=>row.id) : [target.id]);
    const quantityDecision = quantities.get(target.id);
    if (quantityDecision) {
      const {kind,key,members} = quantityDecision;
      const row = replacements[0];
      const measure = row && quantity(row.text,kind);
      const shortCount = kind==="page count" && /^# pages$/.test(measure?.key);
      if (replacements.length!==1 || !measure || (!shortCount && measure.key!==key) ||
          (row.status!=="Confirmed" && !(shortCount || kind==="budget"))) {
        throw new InputError("Enter one confirmed "+kind+" for this requirement.");
      }
      if (shortCount) row.text = members[0].text.replace(pageCount,measure.value+"-page");
      if (kind==="budget" && !/\bbudget\b/i.test(row.text)) row.text = "Budget: "+row.text;
      Object.assign(row,{status:"Confirmed",kind:members[0].kind,question:undefined,
        reason:"The client confirmed the "+kind+".",relatedSources:members.map(f=>f.source)});
      for (const member of members) replaced.add(member.id);
    }
    const scope = conflicts.get(target.id);
    if (scope) {
      const terms = new Set(scopeTerms(scope.affected.text));
      const replyTerms = replacements.map(row=>new Set(scopeTerms(row.text)));
      const addresses = part=>part.every(word=>terms.has(word)) &&
        replyTerms.some(words=>part.every(word=>words.has(word)));
      if (!scope.matches.some(block=>block.parts.some(addresses))) {
        throw new InputError("Name the disputed requirement in your clarification so the team can record the decision.");
      }
      for (const block of scope.matches) {
        // A reply about one feature cannot retire an exclusion shared by other decisions.
        const shared = [...conflicts.values()].some(other=>other!==scope && other.matches.includes(block));
        if (!shared && block.parts.every(addresses)) {
          replaced.add(block.row.id);
        }
      }
      for (const row of replacements) row.relatedSources = [...(row.relatedSources || []),target.source,...target.relatedSources];
    }
    active = active.flatMap(f=>f.id===target.id && scope ? scope.retained : replaced.has(f.id) ? [] : [f]).concat(replacements);
    if (active.length > 300) throw new InputError("Limit the combined brief to 300 statements.");
  }
  const rows = findings();
  return buildAnalysisResult(rows, documents);
}

const diffStop = new Set([
  ...scopeStop,
  "maybe","might","perhaps","possibly","optional","ideally","preferably","tentative",
  "could","would","instead","rather","new","updated","changed","only",
  "change","modify","revise","adjust","set"
]);

function normalizeRequirement(text) {
  return String(text || "")
    .toLowerCase()
    .replaceAll(/[\u2019']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/g, "")
    .trim();
}

function subjectTerms(text) {
  const words = (String(text || "").toLowerCase().replaceAll(/[\u2019']/g, "").match(/[a-z0-9]+/g) || [])
    .filter(w => !diffStop.has(w) && !/^\d+$/.test(w))
    .map(w => (w.length > 3 && /[^sui]s$/.test(w) ? w.slice(0, -1) : w));
  return new Set(words);
}

const genericDependencyTerms = new Set([
  "app","application","website","site","page","pages","system","platform","feature","features",
  "tool","module","service","section","integration","support","option","flow","process",
  "criteria","acceptance","user","client","admin","work","project","release","step","steps",
  "data","item","items","test","complete","verify","check","ensure","pass","sandbox"
]);

const dependencyConceptGroups = [
  new Set(["payment","checkout","billing","stripe","paypal","razorpay","invoice","refund","transaction","card","cash","cod"]),
  new Set(["auth","authentication","login","signup","password","oauth","sso","session"]),
  new Set(["booking","reservation","schedule","calendar","slot","appointment"]),
  new Set(["notification","email","sms","alert","reminder","push"])
];

const paymentConceptGroup = dependencyConceptGroups[0];

function dependentConstraintMatch(row, exclTerms) {
  if (!row || !exclTerms?.size) return { matched: false, isPayment: false };
  const cTerms = subjectTerms(row.text);
  if (!cTerms.size) return { matched: false, isPayment: false };
  let sharedExact = 0;
  let sharedMeaningful = false;
  for (const t of exclTerms) {
    if (cTerms.has(t)) {
      sharedExact++;
      if (!genericDependencyTerms.has(t)) sharedMeaningful = true;
    }
  }
  const conceptHit = dependencyConceptGroups.some(group => {
    const exclInGroup = [...exclTerms].some(t => group.has(t));
    const cInGroup = [...cTerms].some(t => group.has(t));
    return exclInGroup && cInGroup;
  });
  const matched =
    (exclTerms.size >= 1 && sharedExact === exclTerms.size) ||
    sharedMeaningful ||
    conceptHit ||
    termsMatchExclusion(cTerms, exclTerms);
  if (!matched) return { matched: false, isPayment: false };
  const isPayment =
    [...exclTerms].some(t => paymentConceptGroup.has(t)) ||
    [...cTerms].some(t => paymentConceptGroup.has(t));
  return { matched: true, isPayment };
}

function pairScore(prev, next) {
  if ((prev.kind === "Exclusion") !== (next.kind === "Exclusion")) return 0;
  if (normalizeRequirement(prev.text) === normalizeRequirement(next.text)) return 1;
  const prevTiming = timingMilestone(prev.text);
  const nextTiming = timingMilestone(next.text);
  if (prevTiming && nextTiming && prevTiming.kind === nextTiming.kind) return 0.95;
  const prevBudget = prev.kind === "Constraint" && /\bbudget\b/i.test(prev.text) ? quantity(prev.text, "budget") : null;
  const nextBudget = next.kind === "Constraint" && /\bbudget\b/i.test(next.text) ? quantity(next.text, "budget") : null;
  if (prevBudget && nextBudget) return 0.9;
  const prevPages = prev.kind === "Deliverable" ? quantity(prev.text, "page count") : null;
  const nextPages = next.kind === "Deliverable" ? quantity(next.text, "page count") : null;
  if (prevPages && nextPages && prevPages.key === nextPages.key) return 0.9;

  const a = subjectTerms(prev.text);
  const b = subjectTerms(next.text);
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const token of a) if (b.has(token)) shared++;
  if (!shared) return 0;
  const union = a.size + b.size - shared;
  const jaccard = shared / union;
  const overlap = shared / Math.min(a.size, b.size);
  if (jaccard >= 0.45 || overlap >= 0.75) return jaccard * 0.8 + overlap * 0.2;
  return 0;
}

function splitCompoundItems(finding) {
  if (!finding || finding.kind !== "Deliverable" || !finding.source) return [];
  const raw = String(finding.text || "");
  const lead = /^((?:(?:please|also)\s+)*(?:build|create|include|add|provide|deliver|implement|support|design|develop|show|display|offer)\s+)(.+?)([.!?]?)$/i.exec(raw);
  if (!lead) return [];
  const [, prefix, body] = lead;
  const hasComma = /,/.test(body);
  if (!hasComma && (/\bwith\b/i.test(body) || !/\s+and\s+(?:(?:a|an|the|my|our)\s+\S+|\S+\s+\S+)/i.test(body))) return [];
  const verb = (prefix.trim().split(/\s+/).pop() || "Include");
  const capVerb = verb[0].toUpperCase() + verb.slice(1).toLowerCase();
  const pieces = [];
  let cursor = prefix.length;
  const splitter = hasComma
    ? /\s*,\s*and\s+|\s*,\s*|\s+and\s+/i
    : /\s+and\s+(?=(?:a|an|the|my|our)\s+\S|\S+\s+\S)/i;
  for (const part of body.split(splitter)) {
    const idx = raw.indexOf(part, cursor);
    if (idx === -1) continue;
    cursor = idx + part.length;
    const clean = part.trim().replace(/^[.,;]+|[.,;]+$/g, "").trim();
    if (!clean || tentative.test(clean) || exclusion.test(clean)) return [];
    const relStart = idx + part.indexOf(clean);
    const relEnd = relStart + clean.length;
    pieces.push({
      ...finding,
      id: `${finding.id}-part-${relStart}-${relEnd}`,
      text: `${capVerb} ${clean}`,
      source: {
        document: finding.source.document,
        start: finding.source.start + relStart,
        end: finding.source.start + relEnd
      }
    });
  }
  return pieces.length >= 2 ? pieces : [];
}

function termsMatchExclusion(targetTerms, exclTerms) {
  if (!targetTerms.size || !exclTerms.size) return false;
  let shared = 0;
  for (const t of targetTerms) if (exclTerms.has(t)) shared++;
  if (!shared) return false;
  // Require strong containment so a single generic overlapping word doesn't wipe out an unrelated deliverable.
  if (shared === exclTerms.size && exclTerms.size >= 1) {
    return shared / targetTerms.size >= 0.45 || targetTerms.size <= 3;
  }
  return shared / Math.min(targetTerms.size, exclTerms.size) >= 0.75;
}

function decomposeAndDeduplicate(items) {
  const expanded = [];
  for (const item of items) {
    if (!item || item.kind === "Gap") continue;
    const parts = splitCompoundItems(item);
    if (parts.length >= 2) {
      expanded.push(...parts);
    } else {
      expanded.push(item);
    }
  }
  const seen = new Map();
  const out = [];
  for (const item of expanded) {
    const key = `${item.kind}|${item.status}|${normalizeRequirement(item.text)}`;
    const existing = seen.get(key);
    if (existing) {
      const mergedSources = [...(existing.relatedSources || [])];
      if (item.source) mergedSources.push(item.source);
      if (item.relatedSources?.length) mergedSources.push(...item.relatedSources);
      existing.relatedSources = mergedSources;
    } else {
      const clone = { ...item, relatedSources: item.relatedSources ? [...item.relatedSources] : undefined };
      seen.set(key, clone);
      out.push(clone);
    }
  }
  return out;
}

export function compareAnalyses(baseline, updated) {
  if (!baseline || !Array.isArray(baseline.findings) || !updated || !Array.isArray(updated.findings)) {
    throw new InputError("Both baseline and updated analyses are required for comparison.");
  }
  const baseItems = decomposeAndDeduplicate(baseline.findings);
  const nextItems = decomposeAndDeduplicate(updated.findings);
  const usedBase = new Set();
  const usedNext = new Set();
  const changes = [];

  // Pass 1: exact unchanged matches
  for (let i = 0; i < baseItems.length; i++) {
    const prev = baseItems[i];
    const normPrev = normalizeRequirement(prev.text);
    for (let j = 0; j < nextItems.length; j++) {
      if (usedNext.has(j)) continue;
      const next = nextItems[j];
      if (prev.status === next.status && prev.kind === next.kind && normPrev === normalizeRequirement(next.text)) {
        usedBase.add(i);
        usedNext.add(j);
        changes.push({
          id: `unchanged-${prev.id}-${next.id}`,
          changeType: "Unchanged",
          previous: prev,
          updated: next,
          isConfirmedCommitment: next.status === "Confirmed",
          summary: next.status === "Confirmed" ? "Unchanged from baseline." : "Unchanged tentative item — still needs clarification."
        });
        break;
      }
    }
  }

  // Pass 2: best-match modified requirements
  const candidates = [];
  for (let i = 0; i < baseItems.length; i++) {
    if (usedBase.has(i)) continue;
    for (let j = 0; j < nextItems.length; j++) {
      if (usedNext.has(j)) continue;
      const score = pairScore(baseItems[i], nextItems[j]);
      if (score > 0) candidates.push({ i, j, score });
    }
  }
  candidates.sort((a, b) => b.score - a.score || a.i - b.i || a.j - b.j);
  for (const { i, j } of candidates) {
    if (usedBase.has(i) || usedNext.has(j)) continue;
    usedBase.add(i);
    usedNext.add(j);
    const prev = baseItems[i];
    const next = nextItems[j];
    const isConfirmedCommitment = next.status === "Confirmed";
    const summary = !isConfirmedCommitment
      ? "Updated wording is tentative or unclear — not a confirmed commitment."
      : prev.status !== "Confirmed"
        ? "Clarified and confirmed from an unclear baseline item."
        : "Requirement details updated from baseline.";
    changes.push({
      id: `modified-${prev.id}-${next.id}`,
      changeType: "Modified",
      previous: prev,
      updated: next,
      isConfirmedCommitment,
      summary
    });
  }

  // Pass 3: baseline requirements explicitly removed by an exclusion in updated scope
  for (let i = 0; i < baseItems.length; i++) {
    if (usedBase.has(i) || baseItems[i].kind === "Exclusion") continue;
    const prev = baseItems[i];
    const prevTerms = subjectTerms(prev.text);
    if (!prevTerms.size) continue;
    for (let j = 0; j < nextItems.length; j++) {
      if (usedNext.has(j)) continue;
      const next = nextItems[j];
      if (next.kind !== "Exclusion" || next.status !== "Confirmed") continue;
      const nextTerms = subjectTerms(next.text);
      if (termsMatchExclusion(prevTerms, nextTerms)) {
        usedBase.add(i);
        usedNext.add(j);
        changes.push({
          id: `removed-${prev.id}-${next.id}`,
          changeType: "Removed",
          previous: prev,
          updated: next,
          isConfirmedCommitment: prev.status === "Confirmed",
          summary: "Requirement explicitly excluded or removed in updated scope."
        });
        break;
      }
    }
  }

  // Pass 4: remaining removed and added items
  for (let i = 0; i < baseItems.length; i++) {
    if (usedBase.has(i)) continue;
    const prev = baseItems[i];
    changes.push({
      id: `removed-${prev.id}`,
      changeType: "Removed",
      previous: prev,
      updated: null,
      isConfirmedCommitment: prev.status === "Confirmed",
      summary: prev.status === "Confirmed"
        ? "Requirement present in baseline was omitted in updated scope."
        : "Unclear baseline item was omitted in updated scope."
    });
  }

  for (let j = 0; j < nextItems.length; j++) {
    if (usedNext.has(j)) continue;
    const next = nextItems[j];
    const isConfirmedCommitment = next.status === "Confirmed";
    changes.push({
      id: `added-${next.id}`,
      changeType: "Added",
      previous: null,
      updated: next,
      isConfirmedCommitment,
      summary: isConfirmedCommitment
        ? "New confirmed requirement added."
        : "Tentative or unclear addition — not a confirmed commitment."
    });
  }

  const order = { Added: 0, Modified: 1, Removed: 2, Unchanged: 3 };
  changes.sort((a, b) => order[a.changeType] - order[b.changeType]);
  const counts = { Added: 0, Modified: 0, Removed: 0, Unchanged: 0 };
  let confirmedChangeCount = 0;
  let tentativeChangeCount = 0;
  for (const c of changes) {
    counts[c.changeType]++;
    if (c.changeType !== "Unchanged") {
      if (c.isConfirmedCommitment) confirmedChangeCount++;
      else tentativeChangeCount++;
    }
  }

  return {
    changes,
    counts,
    confirmedChangeCount,
    tentativeChangeCount,
    baselineDocuments: baseline.documents || {},
    updatedDocuments: updated.documents || {},
    baselineScore: baseline.score ?? 0,
    updatedScore: updated.score ?? 0
  };
}

function remapDocKey(doc, prefix) {
  if (!doc) return doc;
  if (doc === "request") return prefix;
  return doc.startsWith(prefix + "-") ? doc : `${prefix}-${doc}`;
}

function remapFinding(finding, prefix) {
  const mapSource = src => src ? { ...src, document: remapDocKey(src.document, prefix) } : null;
  return {
    ...finding,
    id: finding.id.startsWith(prefix + "-") ? finding.id : `${prefix}-${finding.id}`,
    source: mapSource(finding.source),
    ...(finding.relatedSources ? { relatedSources: finding.relatedSources.map(mapSource).filter(Boolean) } : {})
  };
}

export function detectUpdateMode(baseline, updateAnalysis) {
  if (!baseline || !Array.isArray(baseline.findings) || !updateAnalysis || !Array.isArray(updateAnalysis.findings)) {
    return "complete";
  }
  const baseItems = baseline.findings.filter(f => f && f.kind !== "Gap");
  const nextItems = updateAnalysis.findings.filter(f => f && f.kind !== "Gap");
  if (!baseItems.length) return "complete";

  const updateText = String(updateAnalysis.documents?.request || "").trim();
  const hasIncrementalCue = /^(?:also|please also|update|change|correction|actually|on second thought|add|remove|drop|cancel|delete|replace|instead of|make it|we also|i also|no longer|don['\u2019]t need|do not need|skip)\b/i.test(updateText);

  let matchedBaseCount = 0;
  for (const b of baseItems) {
    const bTerms = subjectTerms(b.text);
    const matched = nextItems.some(u => {
      if (pairScore(b, u) > 0) return true;
      if (u.kind === "Exclusion" && b.kind !== "Exclusion" && bTerms.size) {
        const uTerms = subjectTerms(u.text);
        let shared = 0;
        for (const t of bTerms) if (uTerms.has(t)) shared++;
        return shared > 0 && shared / Math.min(bTerms.size, uTerms.size) >= 0.5;
      }
      return false;
    });
    if (matched) matchedBaseCount++;
  }

  if (hasIncrementalCue && matchedBaseCount < baseItems.length) return "partial";
  if (baseItems.length >= 2 && nextItems.length < baseItems.length && matchedBaseCount / baseItems.length < 0.5) {
    return "partial";
  }
  return "complete";
}

export function mergeIncrementalUpdate(baseline, updateAnalysis) {
  if (!baseline || !Array.isArray(baseline.findings) || !updateAnalysis || !Array.isArray(updateAnalysis.findings)) {
    throw new InputError("Both baseline and update analyses are required to merge an incremental update.");
  }

  const mergedDocuments = {};
  for (const [key, val] of Object.entries(baseline.documents || {})) {
    mergedDocuments[remapDocKey(key, "baseline")] = val;
  }
  for (const [key, val] of Object.entries(updateAnalysis.documents || {})) {
    mergedDocuments[remapDocKey(key, "update")] = val;
  }
  const baseReq = baseline.documents?.request || "";
  const updReq = updateAnalysis.documents?.request || "";
  mergedDocuments.request = baseReq && updReq ? `${baseReq}\n\n[Client update]\n${updReq}` : (updReq || baseReq);

  const baseState = baseline.findings
    .filter(f => f && f.kind !== "Gap")
    .map(f => ({ row: remapFinding(f, "baseline"), status: "keep", replacement: null, disputeSource: null }));
  const nextItems = updateAnalysis.findings
    .filter(f => f && f.kind !== "Gap")
    .map(f => remapFinding(f, "update"));

  const hasPaymentReplacement = nextItems.some(
    u => u.kind === "Deliverable" && u.status === "Confirmed" &&
      [...subjectTerms(u.text)].some(t => paymentConceptGroup.has(t))
  );

  const additions = [];
  const flagDependentConstraints = (exclFinding, exclTerms) => {
    for (const entry of baseState) {
      if (entry.status !== "keep" || entry.row.kind === "Exclusion") continue;
      if (entry.row.kind !== "Constraint" && entry.row.kind !== "Deliverable") continue;
      // When a replacement payment method is supplied in the same update, preserve gateway-agnostic conditions.
      if (hasPaymentReplacement && [...exclTerms].some(t => paymentConceptGroup.has(t))) {
        const cTerms = subjectTerms(entry.row.text);
        const gatewaySpecific = ["stripe", "paypal", "razorpay"].some(g => exclTerms.has(g) && cTerms.has(g));
        if (!gatewaySpecific && !/\btest checkout and payment\b/i.test(entry.row.text)) continue;
      }
      const dep = dependentConstraintMatch(entry.row, exclTerms);
      if (dep.matched) {
        entry.status = "disputed";
        entry.disputeSource = exclFinding.source;
        entry.disputeReason = "This constraint or acceptance criterion references a removed or changed requirement and requires confirmation.";
        entry.disputeQuestion = dep.isPayment
          ? "Should an alternative payment method be used, or should this payment-related requirement be updated or removed?"
          : "Should this dependent constraint or acceptance criterion be updated, replaced, or removed?";
      }
    }
  };

  for (const u of nextItems) {
    if (u.kind === "Exclusion") {
      const uTerms = subjectTerms(u.text);
      let handledPartial = false;
      if (uTerms.size) {
        for (let idx = 0; idx < baseState.length; idx++) {
          const entry = baseState[idx];
          if (entry.status !== "keep" || entry.row.kind === "Exclusion") continue;
          const parts = splitCompoundItems(entry.row);
          if (parts.length >= 2) {
            const cancelled = parts.filter(p => termsMatchExclusion(subjectTerms(p.text), uTerms));
            const kept = parts.filter(p => !cancelled.includes(p));
            if (cancelled.length > 0 && kept.length > 0) {
              const replacementEntries = kept.map(k => ({ row: k, status: "keep", replacement: null, disputeSource: null }));
              if (u.status === "Confirmed") {
                baseState.splice(idx, 1, ...replacementEntries);
                additions.push({
                  ...u,
                  relatedSources: [...(u.relatedSources || []), ...cancelled.map(c => c.source).filter(Boolean)]
                });
                flagDependentConstraints(u, uTerms);
              } else {
                const disputedEntries = cancelled.map(c => ({ row: c, status: "disputed", replacement: null, disputeSource: u.source }));
                baseState.splice(idx, 1, ...replacementEntries, ...disputedEntries);
              }
              handledPartial = true;
              break;
            }
          }
        }
      }
      if (handledPartial) continue;

      let targetEntry = null;
      if (uTerms.size) {
        for (const entry of baseState) {
          if (entry.status !== "keep" || entry.row.kind === "Exclusion" || entry.row.kind === "Constraint") continue;
          const bTerms = subjectTerms(entry.row.text);
          if (termsMatchExclusion(bTerms, uTerms)) {
            targetEntry = entry;
            break;
          }
        }
      }
      if (targetEntry) {
        if (u.status === "Confirmed") {
          targetEntry.status = "removed";
          additions.push({
            ...u,
            relatedSources: [...(u.relatedSources || []), ...(targetEntry.row.source ? [targetEntry.row.source] : [])]
          });
          flagDependentConstraints(u, uTerms);
        } else {
          targetEntry.status = "disputed";
          targetEntry.disputeSource = u.source;
        }
      } else {
        additions.push(u);
      }
      continue;
    }

    let bestEntry = null;
    let bestScore = 0;
    for (const entry of baseState) {
      if (entry.status !== "keep") continue;
      const score = pairScore(entry.row, u);
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    if (bestEntry) {
      const exactMatch =
        bestEntry.row.status === u.status &&
        bestEntry.row.kind === u.kind &&
        normalizeRequirement(bestEntry.row.text) === normalizeRequirement(u.text);
      if (!exactMatch) {
        bestEntry.status = "replaced";
        bestEntry.replacement = {
          ...u,
          relatedSources: [...(u.relatedSources || []), ...(bestEntry.row.source ? [bestEntry.row.source] : [])]
        };
      }
    } else {
      additions.push(u);
    }
  }

  const mergedRows = [];
  for (const entry of baseState) {
    if (entry.status === "keep") mergedRows.push(entry.row);
    else if (entry.status === "disputed") {
      mergedRows.push({
        ...entry.row,
        status: "Unclear",
        priority: "High",
        reason: entry.disputeReason || "A tentative removal or change was proposed; confirm before removing.",
        question: entry.disputeQuestion || "Should this requirement still be included or removed?",
        relatedSources: [...(entry.row.relatedSources || []), ...(entry.disputeSource ? [entry.disputeSource] : [])]
      });
    } else if (entry.status === "replaced" && entry.replacement) {
      mergedRows.push(entry.replacement);
    }
  }
  mergedRows.push(...additions);

  const dedupedRows = deduplicateFindings(mergedRows);
  flagStaleQuantityDependencies(dedupedRows);
  const ensureSentence = text => {
    const t = String(text || "").trim();
    return /[.!?]$/.test(t) ? t : `${t}.`;
  };
  const baseParts = [];
  let cursor = 0;
  for (const r of dedupedRows) {
    if (!(r.source?.document === "baseline" || r.source?.document?.startsWith("baseline-"))) continue;
    const sent = canonicalSentenceForRow(r, ensureSentence);
    const bodyLen = sent.length;
    if (r.question) {
      r.id = `s-${cursor}-${cursor + bodyLen}`;
    }
    baseParts.push(sent);
    cursor += sent.length + 1; // +1 for joining space
  }
  const canonicalBaseText = baseParts.join(" ");
  mergedDocuments.request = canonicalBaseText && updReq
    ? `${canonicalBaseText}\n\n[Client update]\n${updReq}`
    : (updReq || canonicalBaseText || baseReq);
  validateEvidenceOffsets(dedupedRows, mergedDocuments);
  const { addressed, clausesWithTiming } = extractAddressedGaps(dedupedRows);
  appendPlanningGaps(dedupedRows, addressed, clausesWithTiming);
  return buildAnalysisResult(dedupedRows, mergedDocuments);
}

export function parseStructuredBrief(briefText) {
  const items = [];
  let section = "Deliverable";
  for (const rawLine of String(briefText || "").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^#\s+/.test(line)) continue;
    const heading = /^##\s+(.+)$/.exec(line);
    if (heading) {
      const title = heading[1].trim().toLowerCase();
      if (title.includes("deliverable")) section = "Deliverable";
      else if (title.includes("detail")) section = "Constraint";
      else if (title.includes("exclusion") || title.includes("out of scope")) section = "Exclusion";
      else if (title.includes("clarification")) section = "Unclear";
      else if (title.includes("missing")) section = "Missing";
      continue;
    }
    if (/^readiness\s*:/i.test(line)) continue;
    if (/^none identified\.?$/i.test(line)) continue;
    if (section === "Missing") continue;
    const cleaned = line.replace(/^[-*•]\s*/, "").trim();
    if (!cleaned) continue;
    const isTentative = /^to be confirmed\s*:/i.test(cleaned);
    const text = cleaned.replace(/^to be confirmed\s*:\s*/i, "").trim();
    if (text && !/^none identified\.?$/i.test(text)) {
      items.push({ section, text, isTentative });
    }
  }
  return { items };
}

export function prepareSyncedBriefAnalysis(previousResult, editedBrief) {
  const parsed = parseStructuredBrief(editedBrief);
  const existingPool = (previousResult?.findings || []).filter(f => f && f.kind !== "Gap");
  const usedExisting = new Set();
  const unchangedFindings = [];
  const changedLines = [];

  for (const item of parsed.items) {
    const norm = normalizeRequirement(item.text);
    const matchIdx = existingPool.findIndex(
      (f, idx) => !usedExisting.has(idx) && normalizeRequirement(f.text) === norm
    );
    if (matchIdx !== -1) {
      usedExisting.add(matchIdx);
      unchangedFindings.push(existingPool[matchIdx]);
    } else {
      changedLines.push(item.text);
    }
  }

  const droppedFindings = existingPool.filter((_, idx) => !usedExisting.has(idx));
  return { unchangedFindings, changedLines, droppedFindings };
}

function flagStaleQuantityDependencies(rows) {
  const confirmedPages = rows
    .filter(r => r && r.kind === "Deliverable" && r.status === "Confirmed")
    .map(r => ({ row: r, q: quantity(r.text, "page count") }))
    .filter(x => x.q && Number.isFinite(x.q.value));
  if (confirmedPages.length !== 1) return;
  const target = confirmedPages[0];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    if (!r || r.kind !== "Constraint" || r.status !== "Confirmed") continue;
    const m = pageCount.exec(r.text);
    if (!m) continue;
    const val = Number(m[1]) || pageNumbers.indexOf(m[1].toLowerCase());
    if (val > 0 && val !== target.q.value) {
      rows[i] = {
        ...r,
        status: "Unclear",
        priority: "High",
        reason: `This acceptance criterion references ${val} pages, while the updated deliverable specifies ${target.q.value} pages.`,
        question: `Should this acceptance criterion be updated to match the ${target.q.value}-page scope?`,
        relatedSources: [...(r.relatedSources || []), ...(target.row.source ? [target.row.source] : [])]
      };
    }
  }
}

function validateEvidenceOffsets(rows, docs) {
  const isValidSrc = s => {
    if (!s || typeof s.document !== "string") return false;
    const docText = docs?.[s.document];
    return typeof docText === "string" && s.start >= 0 && s.end <= docText.length && s.start < s.end;
  };
  for (const r of rows) {
    if (!r) continue;
    if (r.source && !isValidSrc(r.source)) r.source = null;
    if (Array.isArray(r.relatedSources)) {
      r.relatedSources = r.relatedSources.filter(isValidSrc);
    }
  }
}

function preserveImmutableOrigin(previousResult, nextDocs, rows) {
  const originKey = nextDocs["origin-request"]
    ? "origin-request"
    : previousResult?.documents?.request
      ? "origin-request"
      : null;
  if (originKey && !nextDocs[originKey] && previousResult?.documents?.request) {
    nextDocs[originKey] = previousResult.documents.request;
  }
  const mapSrc = s => (s && s.document === "request" && originKey ? { ...s, document: originKey } : s);
  for (const r of rows) {
    if (!r) continue;
    if (r.source) r.source = mapSrc(r.source);
    if (Array.isArray(r.relatedSources)) {
      r.relatedSources = r.relatedSources.map(mapSrc).filter(Boolean);
    }
  }
}

function extractAddressedGaps(rows) {
  const addressed = new Set();
  const clausesWithTiming = new Set();
  for (const r of rows) {
    if (!r || r.status !== "Confirmed") continue;
    const sources = [r.source?.document || "", ...(r.relatedSources || []).map(s => s?.document || ""), r.id || ""];
    for (const key of ["audience", "timing", "acceptance", "pages", "content"]) {
      const gapId = `gap-${key}`;
      if (sources.some(s => s.includes(`reply-${gapId}`) || s.includes(`${gapId}-a-`))) {
        addressed.add(gapId);
        if (key === "timing") clausesWithTiming.add(gapId);
      }
    }
  }
  return { addressed, clausesWithTiming };
}

function canonicalSentenceForRow(r, ensureSentence) {
  const sent = ensureSentence(r.text);
  const srcHint = `${r.id || ""} ${r.source?.document || ""}`;
  if (r.status === "Confirmed" && r.kind === "Constraint") {
    if (srcHint.includes("gap-audience") && !gaps[1][4].test(sent)) return `Target audience: ${sent}`;
    if (srcHint.includes("gap-timing") && !gaps[2][4].test(sent) && !timingMilestone(sent)) return `Delivery timeline: ${sent}`;
    if (srcHint.includes("gap-acceptance") && !gaps[3][4].test(sent)) return `Acceptance criteria: ${sent}`;
  }
  return sent;
}

function assignCanonicalRequestAndIds(rows, nextDocs) {
  const ensureSentence = text => {
    const t = String(text || "").trim();
    return /[.!?]$/.test(t) ? t : `${t}.`;
  };
  const parts = [];
  let cursor = 0;
  for (const r of rows) {
    if (!r || r.kind === "Gap") continue;
    const sent = canonicalSentenceForRow(r, ensureSentence);
    if (r.question) {
      const nextId = `s-${cursor}-${cursor + sent.length}`;
      if (r.id && r.id !== nextId) r.previousId = r.id;
      r.id = nextId;
    }
    parts.push(sent);
    cursor += sent.length + 1;
  }
  nextDocs.request = parts.join(" ");
}

export function mergeSyncedBrief(previousResult, editedBrief, changedAnalysis) {
  const { unchangedFindings, droppedFindings } = prepareSyncedBriefAnalysis(previousResult, editedBrief);
  const newItems = (changedAnalysis?.findings || [])
    .filter(f => f && f.kind !== "Gap")
    .map(f => ({
      ...f,
      source: f.source ? { ...f.source, document: "brief-sync" } : null
    }));
  const usedDropped = new Set();

  const mergedNew = newItems.map(item => {
    let bestIdx = -1;
    let bestScore = 0;
    for (let i = 0; i < droppedFindings.length; i++) {
      if (usedDropped.has(i)) continue;
      const score = pairScore(droppedFindings[i], item);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    if (bestIdx !== -1) {
      usedDropped.add(bestIdx);
      const prev = droppedFindings[bestIdx];
      return {
        ...item,
        id: prev.id,
        relatedSources: [
          ...(item.relatedSources || []),
          ...(prev.source ? [prev.source] : []),
          ...(prev.relatedSources || [])
        ]
      };
    }
    return item;
  });

  const combined = deduplicateFindings([...unchangedFindings.map(f => ({ ...f })), ...mergedNew]);
  const nextDocs = { ...(previousResult?.documents || {}) };
  if (changedAnalysis?.documents?.request) {
    nextDocs["brief-sync"] = changedAnalysis.documents.request;
  }
  preserveImmutableOrigin(previousResult, nextDocs, combined);
  flagStaleQuantityDependencies(combined);
  assignCanonicalRequestAndIds(combined, nextDocs);
  validateEvidenceOffsets(combined, nextDocs);
  const { addressed, clausesWithTiming } = extractAddressedGaps(combined);
  appendPlanningGaps(combined, addressed, clausesWithTiming);
  return buildAnalysisResult(combined, nextDocs);
}

export function replaceRequirementById(previousResult, targetFindingId, replacementAnalysis) {
  if (!previousResult || !Array.isArray(previousResult.findings) || !replacementAnalysis || !Array.isArray(replacementAnalysis.findings)) {
    throw new InputError("Previous analysis, target finding ID, and replacement analysis are required.");
  }
  const prevFindings = previousResult.findings.filter(f => f && f.kind !== "Gap").map(f => ({ ...f }));
  const targetIndex = prevFindings.findIndex(f => f.id === targetFindingId);
  if (targetIndex === -1) {
    throw new InputError("The requirement being revised is no longer present in the brief.");
  }
  const prevTarget = prevFindings[targetIndex];
  const existingDocs = previousResult.documents || {};
  let revDocKey = `revision-${targetFindingId}`;
  if (revDocKey in existingDocs) {
    let n = 2;
    while (`${revDocKey}-${n}` in existingDocs) n++;
    revDocKey = `${revDocKey}-${n}`;
  }
  const replacementItems = replacementAnalysis.findings
    .filter(f => f && f.kind !== "Gap")
    .map((item, idx) => ({
      ...item,
      id: idx === 0 ? prevTarget.id : `${revDocKey}-${item.id}`,
      source: item.source ? { ...item.source, document: revDocKey } : null,
      relatedSources: [
        ...(item.relatedSources || []),
        ...(prevTarget.source ? [prevTarget.source] : []),
        ...(prevTarget.relatedSources || [])
      ]
    }));

  const nextRows = [
    ...prevFindings.slice(0, targetIndex),
    ...replacementItems,
    ...prevFindings.slice(targetIndex + 1)
  ];
  const dedupedRows = deduplicateFindings(nextRows);
  const nextDocs = { ...(previousResult.documents || {}) };
  if (replacementAnalysis.documents?.request) {
    nextDocs[revDocKey] = replacementAnalysis.documents.request;
  }
  preserveImmutableOrigin(previousResult, nextDocs, dedupedRows);
  flagStaleQuantityDependencies(dedupedRows);
  assignCanonicalRequestAndIds(dedupedRows, nextDocs);
  validateEvidenceOffsets(dedupedRows, nextDocs);
  const { addressed, clausesWithTiming } = extractAddressedGaps(dedupedRows);
  appendPlanningGaps(dedupedRows, addressed, clausesWithTiming);
  return buildAnalysisResult(dedupedRows, nextDocs);
}
