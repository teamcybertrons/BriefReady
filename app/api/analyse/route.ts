import {handleAnalysis} from "../../../lib/http.mjs";
export const runtime = "nodejs";
export async function POST(request: Request) { return handleAnalysis(request); }
