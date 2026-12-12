import { analyse, InputError } from "./engine.mjs";

const LIMIT = 192 * 1024;
const headers = { "Cache-Control": "no-store, private", "X-Content-Type-Options": "nosniff" };
const fail = (error, status) => Response.json({ error }, { status, headers });

export async function handleAnalysis(req) {
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail("Use application/json.", 415);
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return fail("Cross-origin requests are disabled.", 403);
  if (Number(req.headers.get("content-length")) > LIMIT) return fail("Request is too large.", 413);
  const reader = req.body?.getReader();
  if (!reader) return fail("A request body is required.", 400);
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0, body = "";
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > LIMIT) { await reader.cancel(); return fail("Request is too large.", 413); }
      body += decoder.decode(value, {stream:true});
    }
    body += decoder.decode();
    return Response.json(analyse(JSON.parse(body)), {headers});
  } catch (error) {
    if (error instanceof InputError) return fail(error.message, 422);
    if (error instanceof SyntaxError || error instanceof TypeError) return fail("Invalid JSON or UTF-8 input.", 400);
    return fail("Analysis could not be completed. Please retry.", 500);
  } finally { reader.releaseLock(); }
}