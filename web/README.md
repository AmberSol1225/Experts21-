# Experts21 web app: talk to your experts

A React web app for chatting with the expert team in this repository.

- **Sidebar:** lists every agent in `.claude/agents/`, grouped by area. Each entry shows the agent's first name, role, model ("brain") and voice.
- **Chat window:** pick an expert and chat. Each expert answers in its own voice and format, from its own knowledge folder, skills and the shared research.
- **Ask the whole team:** Theo, the expert orchestrator, frames your question and picks the experts who cover it. The app runs them in parallel, then Theo combines their answers into one recommendation. You can expand each expert's individual answer.

Your Claude API key never reaches the browser. The browser calls `/api/chat`, a **Netlify Function** that runs on Netlify's servers and reads the key from the `ANTHROPIC_API_KEY` environment variable.

## How it works

```
repo files ──(build time)──► web/scripts/build-agents.mjs
                               ├─► src/generated/agents.public.json    → browser: names, roles, voices, models only
                               └─► server/generated/team.server.mjs    → Netlify Function only: full prompts + documents

browser (React) ──POST /api/chat──► netlify/functions/chat.mjs ──► Claude API (key from ANTHROPIC_API_KEY)
```

**At build time,** `npm run build` reads these files:

| Source | Used for |
|---|---|
| `.claude/agents/*.md` | Name, role, personality, model and system prompt of every agent |
| `.claude/skills/<skill>/SKILL.md` | The skills each agent preloads (its `skills:` list), added to its prompt |
| `knowledge/<agent-name>/*` | Your documents for each agent, added to that agent's prompt |
| `docs/README.md`, `docs/01-…09-*.md` | The shared research, added to every prompt |
| `CLAUDE.md` ("The team" table) | Grouping agents by area in the sidebar |

**Models.** Each agent uses the model family in its `model:` line:

| Alias | Model ID |
|---|---|
| `opus` | `claude-opus-5-5` |
| `sonnet` | `claude-sonnet-5-5` |
| `haiku` | `claude-haiku-5-5` |

**Refusal fallback.** Opus and Sonnet requests have Anthropic's server-side refusal fallback turned on (`fallbacks: "default"`). If the model declines a request, the API retries it on another model instead of returning nothing.

**Prompt caching.** The shared research and each agent's prompt are cached, so follow-up questions cost less.

**"Ask the whole team" runs in three steps,** each a separate call to the function. Netlify stops any single function call after 60 seconds, so one long call wouldn't fit.

1. **Plan:** Theo returns a JSON plan: a framing, plus up to 6 experts with a brief for each. He can choose any agent except himself and `team-architect`.
2. **Experts:** the browser runs one streaming call per expert, in parallel.
3. **Synthesize:** Theo streams the combined answer.

## Deploy to Netlify (step by step)

You need a [Netlify](https://www.netlify.com/) account (the free plan works) and an Anthropic API key from the [Claude Console](https://platform.claude.com/) (Settings → API Keys).

1. **Make sure the code is on GitHub.** It's in the `main` branch of this repository.
2. **Create the site.** In Netlify, choose **Add new project** (or **Add new site**) → **Import an existing project** → **GitHub**. Authorize Netlify if asked, then pick this repository.
3. **Leave the build settings as they are.** Netlify reads `netlify.toml` at the root of the repo, which sets:
   - Base directory: `web`
   - Build command: `npm run build`
   - Publish directory: `web/dist`
   - Functions directory: `web/netlify/functions`
   - Node version: 22

   The settings page may show these values, or leave the fields blank. Either is fine, because `netlify.toml` wins.
4. **Add your API key before the first deploy.** On the same page, open **Add environment variables** (or after creating the site, go to **Project configuration → Environment variables → Add a variable**):
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** your key (starts with `sk-ant-`)
   - If Netlify offers the options, tick **Contains secret values** and choose the **Functions** scope.
5. **Deploy.** Click **Deploy**. The build takes about a minute.
   - If you added the key after the site was created, start a new deploy: **Deploys → Trigger deploy → Deploy site**.
6. **Open the site.** You'll get a URL like `https://your-site-name.netlify.app`.
   - Pick an expert, or **Ask the whole team**, and ask a question.
   - If the app shows "ANTHROPIC_API_KEY isn't set", recheck step 4 and redeploy.
7. **Recommended: protect it with an access code.** Anyone with the URL could otherwise use your API credits and ask the experts about your documents.
   - Add a second environment variable `EXPERTS_ACCESS_CODE` with a password of your choice, then redeploy.
   - The app asks for the code once per browser and stores it locally.

**Updating.** Every push to `main` rebuilds the site. This includes new or edited agents, skills, research files and knowledge documents. The app reads them at build time, so a change appears after the next deploy, not instantly.

## Run it on your computer

```bash
cd web
```

```bash
npm install
```

```bash
npm install -g netlify-cli
```

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

```bash
netlify dev
```

Run `netlify dev` from the repository root or from `web/`. It runs the build-time agent loader, the React dev server and the `/api/chat` function together, usually at http://localhost:8888.

`npm run dev` alone starts only the React app, without the function. The page then shows "Can't reach the /api/chat function".

### Tests

```bash
npm run build
```

Builds the app, just like Netlify does.

```bash
npm run test:function
```

Checks the function without calling Claude: status, input validation and the access code.

```bash
node scripts/test-function.mjs --live
```

Also asks one expert and runs a small team question. It needs `ANTHROPIC_API_KEY` and costs a few cents to about $1.

## Costs, limits and privacy

- **Cost per answer.** Each answer sends that agent's full prompt to Claude: the shared research (~22K tokens) plus its own instructions, skills and knowledge files. On Opus 5.5 ($4 / $20 per million input / output tokens), expect roughly:
  - $0.10–0.25 for an expert answer
  - $0.50–1.50 for a whole-team question
  - Follow-ups within 5 minutes reuse the prompt cache and cost less.

  Set a monthly spend limit in the Claude Console.
- **60-second limit.** Netlify stops a function after 60 seconds. To stay under it:
  - Experts answer at `medium` effort in direct chat, and at `low` effort when they answer for the team.
  - If an answer gets cut off, the app says so. Ask a narrower question or ask for a shorter answer.
- **Your documents.** Knowledge files are bundled into the function on Netlify's servers. They are never sent to the browser bundle, but the experts can quote them in answers. Use `EXPERTS_ACCESS_CODE` if the documents are confidential.
- **File types.** Text files (`.md`, `.txt`, `.csv`) in knowledge folders are added in full, up to 150 KB each. Binary files such as PDFs are listed but can't be read. Save a text copy next to them.
- **Chat history** is stored in your browser's local storage only. **New chat** clears the current conversation.
- **Differences from Claude Code.** In the web app the experts have no tools. They can't browse, open other files, save deliverables or call each other; their prompts tell them so. There is no second review round. For deep work with files and the web, use `/ask-experts` in Claude Code.

Answers are planning-level guidance. A licensed professional must confirm legal, tax, insurance and lending answers.

## Files

| Path | What it is |
|---|---|
| `../netlify.toml` | Netlify build settings (repo root) |
| `scripts/build-agents.mjs` | Build-time loader: agents, skills, knowledge, research |
| `netlify/functions/chat.mjs` | The `/api/chat` Netlify Function (entry point) |
| `server/experts.mjs` | Prompt assembly and Claude API calls (server only) |
| `src/App.jsx`, `src/api.js`, `src/styles.css` | The React app |
| `scripts/test-function.mjs` | Function smoke test |

## Sources

- Netlify Functions: 60-second execution limit for synchronous and streaming functions, and the `export default` / `config.path` format. [Configuration](https://docs.netlify.com/build/functions/configuration/) and [API reference](https://docs.netlify.com/build/functions/api/).
- Netlify file-based configuration (`netlify.toml`): https://docs.netlify.com/build/configure-builds/file-based-configuration/
- Claude API (`@anthropic-ai/sdk`): model IDs, streaming, prompt caching, structured outputs and refusal fallbacks. https://platform.claude.com/docs
