import test from "node:test";
import assert from "node:assert/strict";
import {handleAnalysis} from "../lib/http.mjs";
const post=(body,headers={})=>handleAnalysis(new Request("https://briefready.example/api/analyse",{method:"POST",body,headers:{"content-type":"application/json",...headers}}));
test("route returns analysis without caching",async()=>{
  const response=await post(JSON.stringify({request:"Build a map."}));
  assert.equal(response.status,200);
  assert.match(response.headers.get("cache-control"),/no-store/);
  assert.equal((await response.json()).checklist.length,1);
});
test("route validates transport type, origin, syntax and schema",async()=>{
  assert.equal((await post("{}",{"content-type":"text/plain"})).status,415);
  assert.equal((await post("{}",{origin:"https://elsewhere.example"})).status,403);
  assert.equal((await post("{")).status,400);
  assert.equal((await post("{}")).status,422);
});
test("actual body size is bounded even without a declared length",async()=>{
  assert.equal((await post("x".repeat(200000))).status,413);
});

test("analysis API keeps withdrawn and disputed work out of the brief across replies", async () => {
  const request = "Build a directory. Add maps. No maps. Add payments. We cancelled payments. If approved, build charts and add exports.";
  async function review(answers) {
    const response = await post(JSON.stringify({request,answers}));
    assert.equal(response.status,200);
    return response.json();
  }
  const first = await review([]);
  const conflict = first.questions.find(f=>f.question.includes("included or excluded"));
  assert.equal(request.slice(conflict.source.start,conflict.source.end),"Add maps.");
  const reply = "Include maps. Exclude maps.";
  const second = await review([{target:conflict.id,text:reply}]);
  for (const result of [first,second]) {
    assert.deepEqual(result.checklist.map(f=>f.text),["Build a directory."]);
    assert.equal(result.brief.split("## Confirmed deliverables\n")[1].split("\n\n")[0],"- Build a directory.");
    assert.ok(result.findings.some(f=>f.status==="Missing" && f.source===null));
    assert.equal(result.questions.filter(f=>f.question.includes("included or excluded")).length,1);
  }
  const open = second.questions.find(f=>f.question.includes("included or excluded"));
  assert.equal(second.documents[open.source.document].slice(open.source.start,open.source.end),"Include maps.");
});
