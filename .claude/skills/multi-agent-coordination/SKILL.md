---
name: multi-agent-coordination
description: Split a question into expert tasks, brief experts precisely, run them in parallel, reconcile conflicting advice and synthesize one answer. Use when coordinating several expert agents.
metadata:
  skill-id: S34
  used-by: engagement-lead, expert-orchestrator
---

# Multi-agent coordination & synthesis

## 1. Frame
Restate the question as a decision or deliverable; list constraints (budget, timeline, site, assumptions from docs/README.md) and what "done" looks like.

## 2. Select experts (expert-routing)
Pick the **fewest experts that cover every dimension** (usually 2–6). Always add `financial-modeler` when money or viability is involved, a legal/compliance expert when rules apply, and `risk-insurance-advisor` for go/no-go decisions.

## 3. Brief (one message per expert)
Include: the full question and why it matters · the specific sub-question for this expert · relevant facts/assumptions and docs files · inputs from other experts (if round 2) · output format (bottom line, analysis, numbers, risks, hand-offs, sources) · length limit (~400–700 words) · "don't edit files unless asked".

## 4. Run
Launch independent experts **in parallel** (one message, several Agent calls). Run dependent work in a second round (e.g. site options → financial-modeler; menu → recipe costing → financial model).

## 5. Reconcile
Compare outputs: agreements, conflicts, gaps, unsupported numbers. Resolve conflicts with evidence or by asking the relevant expert a targeted follow-up; if unresolved, present both views with your recommendation. Check numbers are consistent across experts.

## 6. Synthesize
One answer: **Bottom line** → recommendation and rationale → key numbers and assumptions → trade-offs/dissent → risks → next steps (owner, timing) → contributors → sources and (verify) items. Don't paste expert outputs verbatim; integrate.

## Limits
≤2 rounds unless the consultant asks for depth; ≤8 experts per question; say what wasn't covered.
