import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import team from "./generated/agents.public.json";
import { AccessCodeError, getAccessCode, getPlan, getStatus, setAccessCode, streamAction } from "./api.js";

const TEAM_ID = "expert-orchestrator";
const STORE_KEY = "experts21.chats.v1";
const byName = Object.fromEntries(team.agents.map((a) => [a.name, a]));
const orchestrator = byName[TEAM_ID];

// ---------- small helpers ----------

const initials = (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function loadChats() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) ?? {}; } catch { return {}; }
}

function ModelBadge({ model }) {
  return <span className={`badge model-${model}`} title={`Model ("brain"): ${model}`}>{model}</span>;
}

function Avatar({ agent, size = "md" }) {
  return <div className={`avatar avatar-${size} model-bg-${agent.model}`} aria-hidden="true">{initials(agent.firstName)}</div>;
}

function Markdown({ children }) {
  return <div className="md"><ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown></div>;
}

function Notice({ done }) {
  if (!done) return null;
  if (done.cutOff) return <p className="notice warn">The answer was cut off at Netlify's 60-second limit. Ask for a shorter answer, or ask a narrower question.</p>;
  if (done.refusal) return <p className="notice warn">The model declined: {done.refusal}</p>;
  if (done.truncated) return <p className="notice warn">The answer hit the length limit and stopped early.</p>;
  return null;
}

// ---------- sidebar ----------

function Sidebar({ selected, onSelect, open, onClose }) {
  const [filter, setFilter] = useState("");
  const q = filter.trim().toLowerCase();
  const match = (a) => !q || [a.firstName, a.role, a.name, a.voice, a.description, a.model].join(" ").toLowerCase().includes(q);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <span className="brand-mark">☕</span>
        <div>
          <div className="brand-name">Experts21</div>
          <div className="brand-sub">Boca Raton coffee shop team</div>
        </div>
        <button className="icon-btn only-mobile" onClick={onClose} aria-label="Close expert list">✕</button>
      </div>

      <button className={`team-btn ${selected === TEAM_ID ? "active" : ""}`} onClick={() => onSelect(TEAM_ID)}>
        <span className="team-btn-icon">✦</span>
        <span>
          <strong>Ask the whole team</strong>
          <small>{orchestrator.firstName} picks the right experts and combines their answers</small>
        </span>
      </button>

      <input className="search" type="search" placeholder="Search experts…" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Search experts" />

      <nav className="agent-list">
        {team.areas.map((area) => {
          const agents = team.agents.filter((a) => a.area === area && match(a));
          if (!agents.length) return null;
          return (
            <section key={area}>
              <h3 className="area">{area}</h3>
              {agents.map((a) => (
                <button key={a.name} className={`agent-card ${selected === a.name ? "active" : ""}`} onClick={() => onSelect(a.name)} title={a.description}>
                  <Avatar agent={a} size="sm" />
                  <span className="agent-card-body">
                    <span className="agent-card-top">
                      <strong>{a.firstName}</strong>
                      <ModelBadge model={a.model} />
                    </span>
                    <span className="agent-role">{a.role}</span>
                    <span className="agent-voice">{a.voice}</span>
                  </span>
                </button>
              ))}
            </section>
          );
        })}
      </nav>
      <footer className="sidebar-foot">
        {team.agents.length} agents · read from the repo at build time ({new Date(team.builtAt).toLocaleDateString()})
      </footer>
    </aside>
  );
}

// ---------- header ----------

function ChatHeader({ agent, isTeam, onNew, onMenu, hasMessages }) {
  return (
    <header className="chat-header">
      <button className="icon-btn only-mobile" onClick={onMenu} aria-label="Show experts">☰</button>
      <Avatar agent={agent} />
      <div className="chat-header-text">
        <div className="chat-title">
          {isTeam ? "The whole team" : agent.firstName}
          <span className="chat-role">{isTeam ? `led by ${agent.firstName}, ${agent.role}` : agent.role}</span>
          <ModelBadge model={agent.model} />
        </div>
        <div className="chat-persona">
          <span><b>Voice:</b> {agent.voice}</span>
          <span><b>Working style:</b> {agent.workingStyle}</span>
        </div>
      </div>
      {hasMessages && <button className="ghost-btn" onClick={onNew}>New chat</button>}
    </header>
  );
}

// ---------- message views ----------

function EmptyState({ agent, isTeam, onPick }) {
  const examples = isTeam
    ? [
        "Should we open until 10 pm Sunday–Thursday during the semester? Give cost, sales needed, staffing and permits.",
        "Is a $7.75 average ticket realistic for students, and how do we raise it without losing them?",
        "We plan to open in late August. What has to happen in the next 90 days, in order?",
      ]
    : [
        `What can you help me with, ${agent.firstName}?`,
        agent.knowledgeFiles.some((k) => !k.path.endsWith("README.md"))
          ? "Review the documents in your knowledge folder. What matters most?"
          : "What should I put in your knowledge folder to get better answers?",
        `What's the biggest risk in your area for this café?`,
      ];
  return (
    <div className="empty">
      <Avatar agent={agent} size="lg" />
      <h2>{isTeam ? "Ask the whole team" : `Talk to ${agent.firstName}`}</h2>
      <p className="empty-desc">
        {isTeam
          ? `${agent.firstName} frames your question, picks the fewest experts who cover it, runs them in parallel and combines their answers into one recommendation.`
          : agent.description}
      </p>
      {!isTeam && (
        <p className="empty-meta">
          Skills: {agent.skills.join(", ") || "none"} · Knowledge files: {agent.knowledgeFiles.length ? agent.knowledgeFiles.map((k) => k.path.split("/").pop()).join(", ") : "none"}
        </p>
      )}
      <div className="examples">
        {examples.map((e) => <button key={e} className="example" onClick={() => onPick(e)}>{e}</button>)}
      </div>
    </div>
  );
}

function UserMessage({ text }) {
  return <div className="msg msg-user"><div className="bubble">{text}</div></div>;
}

function AgentMessage({ agent, msg }) {
  return (
    <div className="msg msg-agent">
      <Avatar agent={agent} size="sm" />
      <div className="bubble">
        <div className="msg-name">{agent.firstName} <span>{agent.role}</span></div>
        {msg.error ? <p className="notice error">{msg.error}</p> : msg.content ? <Markdown>{msg.content}</Markdown> : <Typing />}
        <Notice done={msg.done} />
      </div>
    </div>
  );
}

function Typing({ label = "Thinking" }) {
  return <div className="typing"><span /><span /><span /> {label}…</div>;
}

const STATUS_LABEL = { waiting: "waiting", running: "answering", done: "done", error: "failed" };

function TeamMessage({ msg }) {
  const lead = orchestrator;
  return (
    <div className="msg msg-agent">
      <Avatar agent={lead} size="sm" />
      <div className="bubble team-bubble">
        <div className="msg-name">{lead.firstName} <span>{lead.role}</span></div>
        {msg.stage === "planning" && <Typing label={`${lead.firstName} is choosing experts`} />}
        {msg.framing && <p className="framing"><b>Framing:</b> {msg.framing}</p>}

        {msg.experts?.length > 0 && (
          <div className="experts">
            {msg.experts.map((e) => {
              const a = byName[e.agent];
              return (
                <details key={e.agent} className={`expert expert-${e.status}`}>
                  <summary>
                    <Avatar agent={a} size="xs" />
                    <strong>{a.firstName}</strong>
                    <span className="expert-role">{a.role}</span>
                    <ModelBadge model={a.model} />
                    <span className={`status status-${e.status}`}>{STATUS_LABEL[e.status]}</span>
                  </summary>
                  <p className="why"><b>Why:</b> {e.why}</p>
                  <p className="why"><b>Brief:</b> {e.brief}</p>
                  {e.error ? <p className="notice error">{e.error}</p> : e.answer ? <Markdown>{e.answer}</Markdown> : <Typing />}
                  <Notice done={e.done} />
                </details>
              );
            })}
          </div>
        )}

        {msg.stage === "synthesizing" && !msg.content && <Typing label={`${lead.firstName} is combining the answers`} />}
        {msg.content && <div className="final"><div className="final-label">Combined answer</div><Markdown>{msg.content}</Markdown></div>}
        {msg.error && <p className="notice error">{msg.error}</p>}
        <Notice done={msg.done} />
      </div>
    </div>
  );
}

// ---------- app ----------

export default function App() {
  const [selected, setSelected] = useState(() => localStorage.getItem("experts21.selected") ?? TEAM_ID);
  const [chats, setChats] = useState(loadChats);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [needCode, setNeedCode] = useState(false);
  const [codeInput, setCodeInput] = useState(getAccessCode);
  const [menuOpen, setMenuOpen] = useState(false);
  const abortRef = useRef(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const agent = byName[selected] ?? orchestrator;
  const isTeam = agent.name === TEAM_ID;
  const messages = useMemo(() => chats[agent.name] ?? [], [chats, agent.name]);

  useEffect(() => { getStatus().then((s) => { setStatus(s); if (s?.accessCodeRequired && !getAccessCode()) setNeedCode(true); }); }, []);
  useEffect(() => { localStorage.setItem("experts21.selected", agent.name); }, [agent.name]);
  useEffect(() => {
    // Persist finished conversations only (skip ones mid-stream).
    if (!busy) localStorage.setItem(STORE_KEY, JSON.stringify(chats));
  }, [chats, busy]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages]);

  // Update the conversation for one agent; `fn` receives and returns the message list.
  const update = (name, fn) => setChats((c) => ({ ...c, [name]: fn(c[name] ?? []) }));
  const patchLast = (name, patch) =>
    update(name, (list) => list.map((m, i) => (i === list.length - 1 ? { ...m, ...(typeof patch === "function" ? patch(m) : patch) } : m)));

  function select(name) {
    if (busy) abortRef.current?.abort();
    setSelected(name);
    setMenuOpen(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  function handleError(name, err) {
    if (err.name === "AbortError") return patchLast(name, (m) => ({ error: m.content ? null : "Stopped.", stage: "done" }));
    if (err instanceof AccessCodeError) setNeedCode(true);
    patchLast(name, { error: err.message, stage: "done" });
  }

  async function askExpert(name, history) {
    update(name, (list) => [...list, { role: "assistant", content: "" }]);
    const payload = history.map(({ role, content }) => ({ role, content }));
    try {
      const { text, done } = await streamAction({ action: "ask", agent: name, messages: payload }, (t) => patchLast(name, { content: t }), abortRef.current.signal);
      patchLast(name, { content: text, done });
    } catch (err) {
      handleError(name, err);
    }
  }

  async function askTeam(question, earlier) {
    const name = TEAM_ID;
    const signal = abortRef.current.signal;
    // Earlier team turns, so follow-up questions have context.
    const history = [];
    for (let i = 0; i < earlier.length - 1; i++) {
      if (earlier[i].role === "user" && earlier[i + 1]?.content) history.push({ question: earlier[i].content, answer: earlier[i + 1].content });
    }
    update(name, (list) => [...list, { role: "assistant", team: true, stage: "planning", content: "" }]);
    try {
      // Step 1: Theo frames the question and picks experts.
      const plan = await getPlan(question, history, signal);
      const experts = plan.experts.map((e) => ({ ...e, status: "running", answer: "" }));
      patchLast(name, { framing: plan.framing, experts, stage: "experts" });

      // Step 2: run the chosen experts in parallel, each in its own function call.
      const setExpert = (agentName, patch) =>
        patchLast(name, (m) => ({ experts: m.experts.map((e) => (e.agent === agentName ? { ...e, ...patch } : e)) }));
      const answers = await Promise.all(
        plan.experts.map(async (e) => {
          try {
            const { text, done } = await streamAction(
              { action: "ask", agent: e.agent, mode: "team", messages: [{ role: "user", content: e.brief }] },
              (t) => setExpert(e.agent, { answer: t }),
              signal,
            );
            setExpert(e.agent, { answer: text, done, status: "done" });
            return { agent: e.agent, answer: text };
          } catch (err) {
            if (err.name === "AbortError") throw err;
            setExpert(e.agent, { error: err.message, status: "error" });
            return { agent: e.agent, answer: "" };
          }
        }),
      );

      // Step 3: Theo combines the answers.
      patchLast(name, { stage: "synthesizing" });
      const { text, done } = await streamAction(
        { action: "synthesize", question, framing: plan.framing, answers, history },
        (t) => patchLast(name, { content: t }),
        signal,
      );
      patchLast(name, { content: text, done, stage: "done" });
    } catch (err) {
      handleError(name, err);
    }
  }

  async function send(textArg) {
    const text = (textArg ?? input).trim();
    if (!text || busy) return;
    if (status && !status.hasApiKey) return;
    setInput("");
    setBusy(true);
    abortRef.current = new AbortController();
    const name = agent.name;
    const earlier = chats[name] ?? [];
    const userMsg = { role: "user", content: text };
    update(name, (list) => [...list, userMsg]);
    try {
      if (isTeam) await askTeam(text, earlier);
      else await askExpert(name, [...earlier.filter((m) => m.content && !m.error), userMsg]);
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function newChat() {
    if (busy) abortRef.current?.abort();
    update(agent.name, () => []);
  }

  function saveCode(e) {
    e.preventDefault();
    setAccessCode(codeInput.trim());
    setNeedCode(false);
  }

  return (
    <div className="app">
      <Sidebar selected={agent.name} onSelect={select} open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <div className="scrim only-mobile" onClick={() => setMenuOpen(false)} />}

      <main className="chat">
        <ChatHeader agent={agent} isTeam={isTeam} onNew={newChat} onMenu={() => setMenuOpen(true)} hasMessages={messages.length > 0} />

        {status === null && <div className="banner">Can't reach the /api/chat function. On Netlify it deploys automatically; locally, run <code>netlify dev</code>.</div>}
        {status && !status.hasApiKey && <div className="banner error">ANTHROPIC_API_KEY isn't set in Netlify. Add it under Site configuration → Environment variables, then redeploy.</div>}
        {needCode && (
          <form className="banner code-form" onSubmit={saveCode}>
            <span>This site needs an access code.</span>
            <input type="password" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="Access code" aria-label="Access code" autoFocus />
            <button type="submit">Save</button>
          </form>
        )}

        <div className="messages">
          {messages.length === 0 ? (
            <EmptyState agent={agent} isTeam={isTeam} onPick={(t) => send(t)} />
          ) : (
            messages.map((m, i) =>
              m.role === "user" ? <UserMessage key={i} text={m.content} />
                : m.team ? <TeamMessage key={i} msg={m} />
                : <AgentMessage key={i} agent={agent} msg={m} />,
            )
          )}
          <div ref={endRef} />
        </div>

        <form className="composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={isTeam ? "Ask the whole team a question…" : `Message ${agent.firstName}…`}
            rows={2}
            aria-label="Your message"
          />
          {busy
            ? <button type="button" className="send stop" onClick={() => abortRef.current?.abort()}>Stop</button>
            : <button type="submit" className="send" disabled={!input.trim() || (status && !status.hasApiKey)}>Send</button>}
        </form>
        <p className="disclaimer">Planning-level guidance only. Legal, tax, insurance and lending answers must be confirmed by a licensed professional.</p>
      </main>
    </div>
  );
}
