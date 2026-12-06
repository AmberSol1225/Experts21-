---
name: agent-skill-authoring
description: Conventions and checklist for creating or improving this project's Claude Code subagents (.claude/agents) and skills (.claude/skills), following the official Claude Code docs. Use when adding, editing, merging or reviewing agents and skills.
metadata:
  skill-id: S37
  used-by: team-architect
---

# Agent & skill authoring (this project)

Based on the official docs: https://code.claude.com/docs/en/sub-agents and https://code.claude.com/docs/en/skills (re-read them with web fetch when unsure; they change).

## Subagent files: `.claude/agents/<name>.md`
- Frontmatter between `---` lines on the **first line**; required `name` (lowercase, hyphens, no `:`, unique) and `description` (when to delegate; keep ≤~300 chars; combined descriptions of all agents must stay under ~15K tokens).
- Optional fields used here: `tools` or `disallowedTools`, `skills` (YAML list; full content preloaded; max 32), `model`, `memory: project`, `color`, `effort`, `maxTurns`. Field names are case-sensitive camelCase; unknown fields are ignored silently.
- Body = system prompt. Subagents don't see the conversation; they get their prompt, CLAUDE.md, git status and preloaded skills.
- Experts use `disallowedTools: Agent` (no nested delegation; the orchestrator coordinates). Only `expert-orchestrator` and `team-architect` may spawn agents.
- Expert body template: role intro (project context) · Your job · **Your personality** (first name, voice, working style) · Start here (**step 1 is always reading `knowledge/<agent-name>/`**, then docs and preloaded skills) · What you own · How you work · Output format (starts with **Knowledge checked**).
- **Model (the agent's "brain")**, set in `model:`. Use `opus` for deep strategy, legal and finance judgment; `sonnet` for most specialist work; `haiku` for fast, simple lookups and high-volume, playbook-driven tasks. Record the choice and the reason in `docs/agent-brains.md`.
- **Persona:** a first name not used by any other agent, a one-sentence voice and a one-sentence working style, recorded in `docs/agent-brains.md`.
- **Knowledge folder:** every agent has `knowledge/<agent-name>/README.md` saying what documents belong there. The consultant adds files; agents read them before answering.

## Skill folders: `.claude/skills/<skill-name>/SKILL.md`
- Folder name = skill name (lowercase, hyphens). Frontmatter `name` matching the folder, and `description` with the key use case first (description + when_to_use ≤1,536 chars).
- Keep SKILL.md <500 lines; put long reference material in sibling files and link them.
- **Don't set `disable-model-invocation: true` on a skill that agents preload** (it can't be preloaded). Use it only for user-triggered workflows with side effects.
- `context: fork` + `agent: <name>` runs a skill as a task inside that agent (used by `/ask-experts` and `/improve-team`).
- Write procedures and facts, not narration; cite docs/ files for facts.

## Checklist for any change
1. Create/edit the agent or skill file(s).
2. Wire skills: add the skill to each agent's `skills:` list that needs it.
3. Update `docs/expert-roster.md` (Parts 1–4: roster, skills table with "Used by", agent-to-skill matrix, implementation map), `docs/agent-brains.md` (model + persona row), and create `knowledge/<agent-name>/README.md` for a new agent (and add it to `knowledge/README.md`).
4. Update the directory in `.claude/skills/expert-routing/SKILL.md` and the team list in `CLAUDE.md`.
5. Run `python3 scripts/validate_team.py` and fix every error.
6. Keep the team between 10 and 50 agents; merge overlapping roles instead of adding near-duplicates.
7. Never delete an agent or skill without the user's confirmation; summarize changes when done.
