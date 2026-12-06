#!/usr/bin/env python3
"""Validate the expert team: .claude/agents, .claude/skills, docs/expert-roster.md and CLAUDE.md.

Run from anywhere:  python3 scripts/validate_team.py
Exits 1 if any ERROR is found. Requires PyYAML.
"""
import os
import re
import sys

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is required: pip install pyyaml")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AGENTS_DIR = os.path.join(ROOT, ".claude", "agents")
SKILLS_DIR = os.path.join(ROOT, ".claude", "skills")
ROSTER = os.path.join(ROOT, "docs", "expert-roster.md")
CLAUDE_MD = os.path.join(ROOT, "CLAUDE.md")
BRAINS = os.path.join(ROOT, "docs", "agent-brains.md")
KNOWLEDGE = os.path.join(ROOT, "knowledge")
MODELS = {"opus", "sonnet", "haiku", "fable", "inherit"}
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
COORDINATORS = {"expert-orchestrator", "team-architect"}  # only these may spawn agents
KNOWN_AGENT_FIELDS = {"name", "description", "tools", "disallowedTools", "model", "permissionMode",
                      "mcpServers", "hooks", "maxTurns", "autoCompactWindow", "skills", "initialPrompt",
                      "memory", "effort", "background", "omitClaudeMd", "isolation", "color", "experimental"}
KNOWN_SKILL_FIELDS = {"name", "description", "when_to_use", "argument-hint", "arguments",
                      "disable-model-invocation", "user-invocable", "allowed-tools", "disallowed-tools",
                      "model", "effort", "context", "agent", "background", "hooks", "paths", "shell",
                      "metadata", "license", "compatibility"}

errors, warnings = [], []
err = errors.append
warn = warnings.append


def frontmatter(path):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        err(f"{rel(path)}: frontmatter must start on the first line with ---")
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        err(f"{rel(path)}: frontmatter has no closing ---")
        return None, text
    try:
        meta = yaml.safe_load(text[4:end]) or {}
    except yaml.YAMLError as e:
        err(f"{rel(path)}: YAML does not parse: {e}")
        return None, text
    return meta, text[end + 4:]


def rel(path):
    return os.path.relpath(path, ROOT)


def as_list(value):
    if value is None:
        return []
    if isinstance(value, list):
        return [str(v).strip() for v in value]
    return [v.strip() for v in str(value).replace(",", " ").split() if v.strip()]


# ---------- skills ----------
skills = {}
if not os.path.isdir(SKILLS_DIR):
    err(".claude/skills/ is missing")
else:
    for folder in sorted(os.listdir(SKILLS_DIR)):
        path = os.path.join(SKILLS_DIR, folder, "SKILL.md")
        if not os.path.isdir(os.path.join(SKILLS_DIR, folder)):
            continue
        if not os.path.isfile(path):
            err(f".claude/skills/{folder}: missing SKILL.md")
            continue
        meta, body = frontmatter(path)
        if meta is None:
            continue
        if not NAME_RE.match(folder):
            err(f"{rel(path)}: folder name must be lowercase words joined by hyphens")
        if meta.get("name") != folder:
            err(f"{rel(path)}: name '{meta.get('name')}' must match folder '{folder}'")
        desc = str(meta.get("description") or "")
        if not desc:
            err(f"{rel(path)}: description is required")
        if len(desc) + len(str(meta.get("when_to_use") or "")) > 1536:
            err(f"{rel(path)}: description + when_to_use is over 1,536 characters")
        for key in meta:
            if key not in KNOWN_SKILL_FIELDS:
                warn(f"{rel(path)}: unknown frontmatter field '{key}' (Claude Code ignores it)")
        if body.count("\n") > 500:
            warn(f"{rel(path)}: over 500 lines; move reference material to supporting files")
        skills[folder] = meta

# ---------- agents ----------
agents = {}
models = {}
if not os.path.isdir(AGENTS_DIR):
    err(".claude/agents/ is missing")
else:
    for fname in sorted(os.listdir(AGENTS_DIR)):
        if not fname.endswith(".md"):
            continue
        path = os.path.join(AGENTS_DIR, fname)
        meta, body = frontmatter(path)
        if meta is None:
            continue
        name = meta.get("name")
        if not name:
            err(f"{rel(path)}: name is required")
            continue
        if not NAME_RE.match(str(name)):
            err(f"{rel(path)}: name '{name}' must be lowercase words joined by hyphens")
        if name in agents:
            err(f"{rel(path)}: duplicate agent name '{name}'")
        if fname != f"{name}.md":
            warn(f"{rel(path)}: file name differs from agent name '{name}'")
        desc = str(meta.get("description") or "")
        if not desc:
            err(f"{rel(path)}: description is required")
        elif len(desc) > 400:
            warn(f"{rel(path)}: description is {len(desc)} chars; keep it short for routing")
        for key in meta:
            if key not in KNOWN_AGENT_FIELDS:
                warn(f"{rel(path)}: unknown frontmatter field '{key}' (Claude Code ignores it)")
        agent_skills = as_list(meta.get("skills"))
        if len(set(agent_skills)) > 32:
            err(f"{rel(path)}: more than 32 preloaded skills")
        for s in agent_skills:
            if s not in skills:
                err(f"{rel(path)}: skill '{s}' does not exist in .claude/skills/")
            elif skills[s].get("disable-model-invocation") in (True, "true"):
                err(f"{rel(path)}: skill '{s}' sets disable-model-invocation and can't be preloaded")
        if "source-and-verify-research" not in agent_skills:
            err(f"{rel(path)}: every agent must preload source-and-verify-research")
        tools = as_list(meta.get("tools"))
        disallowed = as_list(meta.get("disallowedTools"))
        can_spawn = ("Agent" in tools or "Task" in tools) or (not tools and "Agent" not in disallowed)
        if name in COORDINATORS and not can_spawn:
            err(f"{rel(path)}: {name} must be able to use the Agent tool")
        if name not in COORDINATORS and can_spawn:
            err(f"{rel(path)}: expert agents must not use the Agent tool (add disallowedTools: Agent)")
        if not body.strip():
            err(f"{rel(path)}: empty system prompt")
        model = str(meta.get("model") or "")
        if not model:
            err(f"{rel(path)}: model is required (opus, sonnet or haiku; see docs/agent-brains.md)")
        elif model not in MODELS and not model.startswith("claude-"):
            err(f"{rel(path)}: unknown model '{model}'")
        if not os.path.isfile(os.path.join(KNOWLEDGE, str(name), "README.md")):
            err(f"knowledge/{name}/README.md is missing")
        if f"knowledge/{name}/" not in body:
            err(f"{rel(path)}: system prompt must tell the agent to read knowledge/{name}/ first")
        if "Your personality" not in body:
            err(f"{rel(path)}: system prompt needs a 'Your personality' section")
        models[name] = model
        agents[name] = agent_skills

n = len(agents)
if not 10 <= n <= 50:
    err(f"team has {n} agents; keep it between 10 and 50")
for required in COORDINATORS:
    if required not in agents:
        err(f"required agent '{required}' is missing")

# skills used / forked skills point to real agents
used = {s for lst in agents.values() for s in lst}
for s, meta in skills.items():
    if meta.get("context") == "fork":
        if meta.get("agent") not in agents and meta.get("agent") not in ("Explore", "Plan", "general-purpose"):
            err(f".claude/skills/{s}: agent '{meta.get('agent')}' does not exist")
    elif s not in used:
        warn(f".claude/skills/{s}: not preloaded by any agent")
    md = meta.get("metadata") or {}
    if isinstance(md, dict) and "used-by" in md:
        listed = {x.strip() for x in str(md["used-by"]).split(",") if x.strip()}
        actual = {a for a, lst in agents.items() if s in lst}
        if listed != actual:
            err(f".claude/skills/{s}: metadata used-by {sorted(listed)} != agents preloading it {sorted(actual)}")

# ---------- routing directory and CLAUDE.md ----------
routing = os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md")
if os.path.isfile(routing):
    text = open(routing, encoding="utf-8").read()
    for a in agents:
        if f"`{a}`" not in text:
            err(f".claude/skills/expert-routing/SKILL.md: agent '{a}' missing from the directory")
if os.path.isfile(CLAUDE_MD):
    text = open(CLAUDE_MD, encoding="utf-8").read()
    for a in agents:
        if a not in text:
            err(f"CLAUDE.md: agent '{a}' is not listed")
else:
    err("CLAUDE.md is missing")

# ---------- brains and personas ----------
if os.path.isfile(BRAINS):
    first_names = {}
    for line in open(BRAINS, encoding="utf-8"):
        m = re.match(r"^\| \*\*([^*]+)\*\* \| `([a-z0-9-]+)` \| \*\*([a-z0-9-]+)\*\* \|", line)
        if m:
            first, agent, model = m.groups()
            if first in first_names:
                err(f"docs/agent-brains.md: first name '{first}' used by both {first_names[first]} and {agent}")
            first_names[first] = agent
            if agent not in agents:
                err(f"docs/agent-brains.md: '{agent}' has no agent file")
            elif models.get(agent) != model:
                err(f"docs/agent-brains.md: {agent} listed as {model} but its file says {models.get(agent)}")
    for a in agents:
        if a not in first_names.values():
            err(f"docs/agent-brains.md: agent '{a}' has no row")
else:
    err("docs/agent-brains.md is missing")
if os.path.isdir(KNOWLEDGE):
    for d in sorted(os.listdir(KNOWLEDGE)):
        if os.path.isdir(os.path.join(KNOWLEDGE, d)) and d not in agents:
            warn(f"knowledge/{d}/ has no matching agent")

# ---------- roster consistency ----------
if os.path.isfile(ROSTER):
    roster = open(ROSTER, encoding="utf-8").read()
    try:
        part2 = roster.split("## Part 2")[1].split("## Part 3")[0]
        part3 = roster.split("## Part 3")[1].split("## Part 4")[0]
        part4 = roster.split("## Part 4")[1]
    except IndexError:
        err("docs/expert-roster.md: Parts 2, 3 and 4 are required")
    else:
        id_agent = dict(re.findall(r"^\| (A\d\d) \| `([a-z0-9-]+)` \|", part4, re.M))
        id_skill = dict(re.findall(r"^\| ([SW]\d\d) \| `([a-z0-9-]+)` \|", part4, re.M))
        for aid, a in id_agent.items():
            if a not in agents:
                err(f"roster Part 4: {aid} '{a}' has no agent file")
        for a in agents:
            if a not in id_agent.values():
                err(f"roster Part 4: agent '{a}' is not listed")
        for sid, s in id_skill.items():
            if s not in skills:
                err(f"roster Part 4: {sid} '{s}' has no skill folder")
        for s in skills:
            if s not in id_skill.values():
                err(f"roster Part 4: skill '{s}' is not listed")
        # Part 3 matrix vs agent files (S01 is implicit)
        matrix = {}
        for line in part3.splitlines():
            m = re.match(r"\| (A\d\d) ", line)
            if m:
                matrix[m.group(1)] = set(re.findall(r"S\d\d", line)) | {"S01"}
        for aid, a in id_agent.items():
            want = {id_skill.get(x) for x in matrix.get(aid, set())}
            have = set(agents.get(a, []))
            if want != have:
                err(f"roster Part 3 vs {a}.md: roster-only {sorted(want - have)}, file-only {sorted(have - want)}")
        # Part 2 "Used by" vs Part 3 matrix
        for line in part2.splitlines():
            m = re.match(r"\| (S\d\d) \|", line)
            if not m or "All agents" in line:
                continue
            listed = set(re.findall(r"A\d\d", line.split("|")[-2]))
            actual = {aid for aid, sk in matrix.items() if m.group(1) in sk}
            if listed != actual:
                err(f"roster Part 2 {m.group(1)} Used by {sorted(listed)} != Part 3 {sorted(actual)}")
else:
    err("docs/expert-roster.md is missing")

# ---------- report ----------
for w in warnings:
    print("WARNING:", w)
for e in errors:
    print("ERROR:", e)
print(f"\n{len(agents)} agents, {len(skills)} skills, {len(errors)} errors, {len(warnings)} warnings")
sys.exit(1 if errors else 0)
