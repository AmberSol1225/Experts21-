// Netlify Function: POST /api/chat  (and GET /api/chat for a status check)
// Runs on Netlify's servers. The Anthropic API key comes from the ANTHROPIC_API_KEY
// environment variable set in Netlify and is never sent to the browser.
//
// Body actions:
//   { action: "ask", agent, messages, mode? }          -> streamed answer from one expert
//   { action: "plan", question, history? }             -> JSON plan from the orchestrator
//   { action: "synthesize", question, framing, answers, history? } -> streamed combined answer

import { ask, plan, synthesize, publicStatus, errorMessage, InputError } from "../../server/experts.mjs";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async (req) => {
  if (req.method === "GET") return json(publicStatus());
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);

  // Optional shared access code, so strangers who find the URL can't spend your API credits.
  const code = process.env.EXPERTS_ACCESS_CODE;
  if (code && req.headers.get("x-access-code") !== code) {
    return json({ error: "Access code required", accessCodeRequired: true }, 401);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Body must be JSON" }, 400);
  }

  try {
    switch (body?.action) {
      case "ask":
        return ask(body);
      case "plan":
        return json(await plan(body));
      case "synthesize":
        return synthesize(body);
      default:
        return json({ error: `Unknown action: ${body?.action}` }, 400);
    }
  } catch (err) {
    if (!(err instanceof InputError)) console.error(err);
    return json({ error: errorMessage(err) }, err instanceof InputError ? 400 : 502);
  }
};

export const config = { path: "/api/chat" };
