# Ask Nathan from the command line (Claude Agent SDK)

`ask-nathan.mjs` is a small Node.js script built on the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview). It loads **Nathan**, the business-attorney agent, from `.claude/agents/business-attorney.md` together with his knowledge folder `knowledge/business-attorney/`. It then asks him the question you pass on the command line and prints his answer.

## What it does

1. **Reads Nathan's agent file.** It parses the YAML frontmatter (`name`, `description`, `model: opus`, `skills`, `disallowedTools`) and uses the markdown body as his system prompt.
2. **Loads his knowledge folder.** It reads every file in `knowledge/business-attorney/` and appends it to his prompt, so he always starts from your documents.
   - Text files up to 200 KB are inlined.
   - Larger or binary files (such as PDFs) are listed by path, and Nathan opens them with the Read tool.
3. **Runs Nathan as the main agent.** It uses the SDK's [`agents`](https://code.claude.com/docs/en/agent-sdk/subagents) option to define him and `agent: "business-attorney"` to make him the main agent. Other settings:
   - `cwd` is the repository root.
   - `settingSources: ["project"]`, so `CLAUDE.md` and his six preloaded skills from `.claude/skills/` load.
   - Read-only tools only (Read, Grep, Glob, Skill, WebSearch, WebFetch). He can read `docs/` but can't edit files or run commands.
4. **Prints the answer.** The final answer goes to stdout. Progress lines (which files he opened, time and cost) go to stderr.

## Requirements

- Node.js 18 or later (`node --version`).
- An Anthropic API key from the [Claude Console](https://platform.claude.com/), under Settings → API Keys.
- This repository, cloned. Run the commands from the repository root.

## 1. Install

```bash
cd sdk
```

```bash
npm install
```

This installs `@anthropic-ai/claude-agent-sdk` (it bundles the Claude Code runtime, about 480 MB) and `yaml`.

## 2. Set ANTHROPIC_API_KEY

macOS / Linux (bash or zsh):

```bash
export ANTHROPIC_API_KEY="sk-ant-...your key..."
```

Windows PowerShell:

```powershell
$env:ANTHROPIC_API_KEY = "sk-ant-...your key..."
```

This sets the key for the current terminal only. Don't commit it or paste it into a file in this repository.

## 3. Run it

Check that Nathan loads correctly. This makes no API call and costs nothing:

```bash
node ask-nathan.mjs --check
```

Ask a question (keep it in quotes):

```bash
node ask-nathan.mjs "Should we sign the Glades Commons LOI in my knowledge folder as written? What are the top three things to negotiate?"
```

Print only the answer, without progress lines, and save it to a file:

```bash
node ask-nathan.mjs --quiet "Which clauses in the LOI become binding when I sign it?" > nathan-answer.md
```

The same commands are available as npm scripts: `npm run check` and `npm run ask -- "your question"`.

## What to expect

- **`--check`** prints his name and persona, model, tools, skills, knowledge files and prompt size. It then starts the SDK runtime and confirms it registered `business-attorney`, ending with `CHECK PASSED: Nathan loads correctly.`
- **A question** takes about 30–90 seconds. Nathan uses Opus, and one lease question cost about $0.25 in testing.
  - His answer follows his usual format: **Knowledge checked**, **Bottom line**, analysis table, numbers, risks, what licensed counsel must review, hand-offs and sources.
  - It's signed "Nathan (Business & Commercial Attorney)".
- **New documents:** add them to `knowledge/business-attorney/` and run the script again. It reads the folder on every run.

## Troubleshooting

| Message | Fix |
|---|---|
| `ANTHROPIC_API_KEY is not set` | Repeat step 2 in the same terminal you run the script from. |
| `Cannot find package '@anthropic-ai/claude-agent-sdk'` | Run `npm install` inside `sdk/`. |
| `Nathan stopped early: error_max_turns` | The question needed more than 30 steps. Narrow it, or raise `maxTurns` in `ask-nathan.mjs`. |
| `401` / authentication error | The key is wrong or revoked. Create a new one in the Console. |

Nathan's output is planning-level guidance, not legal advice. A Florida-licensed attorney must review any lease or contract before you sign it.

## Sources

- Claude Agent SDK overview: https://code.claude.com/docs/en/agent-sdk/overview
- Subagents in the SDK (`agents` option, `AgentDefinition` fields): https://code.claude.com/docs/en/agent-sdk/subagents
- Option and method names (`agent`, `agents`, `settingSources`, `supportedAgents()`) were checked against the type definitions in `@anthropic-ai/claude-agent-sdk` 0.3.337.
