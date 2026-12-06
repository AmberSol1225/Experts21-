#!/usr/bin/env node
// Local smoke test for the Netlify Function, without the Netlify CLI.
// Calls the function's handler directly with web-standard Request objects.
//
//   node scripts/test-function.mjs              status check + input validation (no API call)
//   node scripts/test-function.mjs --live       also asks one expert and runs a small team question
//                                               (needs ANTHROPIC_API_KEY; costs a few cents to ~$1)

import handler from "../netlify/functions/chat.mjs";

const live = process.argv.includes("--live");
const URL_ = "http://localhost/api/chat";
const post = (body) => handler(new Request(URL_, { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } }));
let failures = 0;
const check = (ok, label) => { console.log(`${ok ? "PASS" : "FAIL"}  ${label}`); if (!ok) failures++; };

async function readStream(res, label) {
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", text = "", done = null, error = null;
  for (;;) {
    const { value, done: end } = await reader.read();
    if (end) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i); buf = buf.slice(i + 1);
      if (!line.trim()) continue;
      const ev = JSON.parse(line);
      if (ev.type === "text") text += ev.text;
      else if (ev.type === "done") done = ev;
      else if (ev.type === "error") error = ev.message;
    }
  }
  if (error) console.log(`      ${label} error: ${error}`);
  return { text, done, error };
}

// 1. Status
const status = await (await handler(new Request(URL_))).json();
check(status.ok && status.agents === 25, `GET status: ${status.agents} agents, hasApiKey=${status.hasApiKey}, accessCodeRequired=${status.accessCodeRequired}`);

// 2. Validation (no API call)
let r = await post({ action: "ask", agent: "nobody", messages: [{ role: "user", content: "hi" }] });
check(r.status === 400, `unknown agent -> 400 (${(await r.json()).error})`);
r = await post({ action: "ask", agent: "business-attorney", messages: [] });
check(r.status === 400, "empty messages -> 400");
r = await post({ action: "fly" });
check(r.status === 400, "unknown action -> 400");

// 3. Access code
process.env.EXPERTS_ACCESS_CODE = "test-code";
r = await post({ action: "plan", question: "x" });
check(r.status === 401, "access code set, none sent -> 401");
delete process.env.EXPERTS_ACCESS_CODE;

if (live) {
  // 4. One expert (haiku agent = cheap and fast)
  let t = Date.now();
  r = await post({ action: "ask", agent: "customer-experience-lead", messages: [{ role: "user", content: "In two sentences: who are you and what's your first rule for replying to a bad Google review?" }] });
  const one = await readStream(r, "ask");
  check(!one.error && one.text.length > 10, `ask customer-experience-lead (${one.done?.model}, ${((Date.now() - t) / 1000).toFixed(1)}s): "${one.text.slice(0, 120).replace(/\n/g, " ")}..."`);

  // 5. Team: plan -> experts in parallel -> synthesize
  const question = "In under 300 words: is a $7.75 average ticket realistic for our audience, and what one change would raise it?";
  t = Date.now();
  r = await post({ action: "plan", question });
  const p = await r.json();
  check(r.status === 200 && p.experts?.length > 0, `plan (${((Date.now() - t) / 1000).toFixed(1)}s): ${p.error ?? p.experts.map((e) => e.agent).join(", ")}`);
  if (p.experts?.length) {
    t = Date.now();
    const results = await Promise.all(p.experts.map(async (e) => {
      const res = await post({ action: "ask", agent: e.agent, mode: "team", messages: [{ role: "user", content: e.brief }] });
      const out = await readStream(res, e.agent);
      return { agent: e.agent, answer: out.text, ok: !out.error && out.text.length > 10, model: out.done?.model };
    }));
    check(results.every((x) => x.ok), `experts in parallel (${((Date.now() - t) / 1000).toFixed(1)}s): ${results.map((x) => `${x.agent}=${x.ok ? x.model : "FAILED"}`).join(", ")}`);
    t = Date.now();
    r = await post({ action: "synthesize", question, framing: p.framing, answers: results });
    const syn = await readStream(r, "synthesize");
    check(!syn.error && /Theo/.test(syn.text), `synthesize (${((Date.now() - t) / 1000).toFixed(1)}s, cache read ${syn.done?.usage.cacheRead} tokens): ${syn.text.length} chars, signed by Theo=${/Theo/.test(syn.text)}`);
    console.log("\n----- combined answer (first 900 chars) -----\n" + syn.text.slice(0, 900));
  }
}

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
