# Experts21: expert team for a Boca Raton specialty coffee shop

This project is a team of Claude Code expert agents. The team advises a consultant planning an independent specialty coffee shop in **Boca Raton, Florida**, aimed at **18–34-year-olds** (university students first, young professionals second). The shared research lives in `docs/` (start at `docs/README.md`), and the full roster with the skills matrix is in `docs/expert-roster.md`.

## How to use the team

| You want | Do this |
|---|---|
| A combined answer from the right experts | `/ask-experts <question>`, or "use the expert-orchestrator to …" |
| One specific expert | `@` mention it, or "have the financial-modeler …" |
| The whole session to run as the orchestrator | `claude --agent expert-orchestrator` |
| A new or better agent or skill | `/improve-team <request>` (runs `team-architect`) |
| A check that the team files are consistent | `python3 scripts/validate_team.py` |
| Nathan (business-attorney) from a Node.js script, outside Claude Code | `cd sdk && node ask-nathan.mjs "<question>"` (see `sdk/README.md`) |
| Any expert, or the whole team, in a browser (deployed on Netlify) | `web/` (see `web/README.md`); `netlify.toml` at the root builds it |

Example prompts: `docs/how-to-talk-to-your-experts.md`. Each agent has a first name, a voice and a model ("brain": opus, sonnet or haiku), listed in `docs/agent-brains.md`.

**Knowledge folders:** every agent reads `knowledge/<agent-name>/` before answering. Put your own documents there (quotes, leases, data, notes); each folder's README says what belongs in it.

**Run the orchestrator in the foreground.** A background subagent loses the Agent tool, so it can't call the experts. `/ask-experts` and `claude --agent expert-orchestrator` handle this automatically. When delegating by name, wait for its result. In interactive sessions, setting `CLAUDE_CODE_FORK_SUBAGENT=0` lets Claude wait for subagents.

The orchestrator picks the fewest experts that cover the question, runs them in parallel, runs a second round when answers depend on each other or conflict, and returns one answer: bottom line, recommendation, numbers, trade-offs, risks, next steps, experts consulted and sources. Deliverables are saved to `docs/deliverables/`.

## The team (25 agents in `.claude/agents/`)

| Area | Agents |
|---|---|
| Coordination | `expert-orchestrator` (routes questions and combines answers) · `team-architect` (meta agent: creates and improves agents and skills) |
| Leadership | `engagement-lead` (project plan, timeline, decision log) · `data-analytics-lead` |
| Business & market | `market-demographics-analyst` · `genz-customer-insights-researcher` · `competitive-intelligence-analyst` · `site-selection-real-estate-advisor` · `concept-brand-strategist` |
| Product | `head-of-coffee-beverage` · `sourcing-supply-chain-manager` · `food-program-advisor` |
| Build & tech | `cafe-design-buildout-manager` · `equipment-technology-specialist` |
| Finance | `financial-modeler` · `funding-capital-advisor` · `accounting-tax-advisor` |
| Legal, compliance & risk | `permits-regulatory-specialist` · `business-attorney` · `employment-hr-advisor` · `risk-insurance-advisor` |
| Operations | `cafe-operations-manager` · `customer-experience-lead` |
| Marketing & growth | `digital-social-marketer` · `community-campus-events-manager` |

Skills live in `.claude/skills/<name>/SKILL.md` (37 shared expert skills plus the `ask-experts` and `improve-team` workflows). Each agent preloads the skills listed in its `skills:` frontmatter, and the "Used by" column in `docs/expert-roster.md` shows which agents share each skill.

## Conventions for every agent
- Read your `knowledge/<agent-name>/` folder first, then `docs/README.md`. The working assumptions in `docs/README.md` (audience 18–34, 1,200–1,500 sq ft, $7.75 young-skew ticket, base hours 7–17 with late-hour tests) apply unless a brief says otherwise.
- Cite sources for every external fact, mark unconfirmed figures **(verify)**, and never invent numbers or sources.
- Legal, tax, insurance and lending output is planning-level guidance only; a licensed professional confirms it.
- Only `expert-orchestrator` and `team-architect` spawn other agents. Experts name hand-offs instead.
- Edit `docs/` only when asked, and keep each file's Sources section.

## Changing the team
Use `team-architect` (or `/improve-team`). It follows `.claude/skills/agent-skill-authoring/SKILL.md`, gives every new agent a knowledge folder, a model and a persona, updates the roster, `docs/agent-brains.md`, the `expert-routing` directory and this file, and runs `python3 scripts/validate_team.py` until it passes. Keep the team at 10–50 agents.
