---
name: improve-team
description: Create a new expert agent or skill, or improve existing ones, for this project's expert team. Runs the team-architect agent.
argument-hint: '[what to add or improve]'
context: fork
agent: team-architect
background: false
disable-model-invocation: true
---

Change the expert team as requested:

$ARGUMENTS

Follow the agent-skill-authoring checklist: make the change in .claude/agents/ and/or .claude/skills/, wire skills to agents, update docs/expert-roster.md, the expert-routing directory and CLAUDE.md, run `python3 scripts/validate_team.py` until it passes, and report what changed. If the request is unclear or would delete agents or skills, describe the proposed change and stop for confirmation.
