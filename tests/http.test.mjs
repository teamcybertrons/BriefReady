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