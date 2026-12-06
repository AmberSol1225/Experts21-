// Browser-side calls to the Netlify Function at /api/chat. No API key here:
// the function adds it on the server.

const ENDPOINT = "/api/chat";
const CODE_KEY = "experts21.accessCode";

export const getAccessCode = () => localStorage.getItem(CODE_KEY) ?? "";
export const setAccessCode = (code) => localStorage.setItem(CODE_KEY, code);

export class AccessCodeError extends Error {}

function headers() {
  const h = { "content-type": "application/json" };
  const code = getAccessCode();
  if (code) h["x-access-code"] = code;
  return h;
}

async function errorFrom(res) {
  let data = {};
  try { data = await res.json(); } catch { /* not JSON */ }
  if (res.status === 401 && data.accessCodeRequired) return new AccessCodeError(data.error);
  if (res.status === 404) return new Error("The /api/chat function wasn't found. Run the app with `netlify dev` locally, or check the Functions tab in Netlify.");
  return new Error(data.error ?? `Request failed (${res.status})`);
}

export async function getStatus() {
  try {
    const res = await fetch(ENDPOINT, { headers: headers() });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getPlan(question, history, signal) {
  const res = await fetch(ENDPOINT, { method: "POST", headers: headers(), signal, body: JSON.stringify({ action: "plan", question, history }) });
  if (!res.ok) throw await errorFrom(res);
  return res.json();
}

/**
 * POST a streaming action ("ask" or "synthesize") and call onText(fullTextSoFar) as text arrives.
 * Resolves to { text, done } where done is the server's final event (model, usage, refusal...).
 */
export async function streamAction(body, onText, signal) {
  const res = await fetch(ENDPOINT, { method: "POST", headers: headers(), signal, body: JSON.stringify(body) });
  if (!res.ok) throw await errorFrom(res);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";
  let done = null;
  for (;;) {
    const { value, done: end } = await reader.read();
    if (end) break;
    buffer += decoder.decode(value, { stream: true });
    let i;
    while ((i = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, i);
      buffer = buffer.slice(i + 1);
      if (!line.trim()) continue;
      const event = JSON.parse(line);
      if (event.type === "text") {
        text += event.text;
        onText(text);
      } else if (event.type === "done") {
        done = event;
      } else if (event.type === "error") {
        throw new Error(event.message);
      }
    }
  }
  // No final event: Netlify stopped the function at its 60-second limit.
  if (!done) done = { cutOff: true };
  return { text, done };
}
