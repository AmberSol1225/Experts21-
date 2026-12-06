---
name: ask-experts
description: Ask the expert team a question about the Boca Raton coffee shop project. Runs the expert-orchestrator, which brings in the right experts, has them work together and returns one combined answer.
argument-hint: '[question]'
context: fork
agent: expert-orchestrator
background: false
---

Answer this question for the consultant using the expert team:

$ARGUMENTS

Follow your process: frame the question, choose the fewest experts that cover it (expert-routing), brief them and run independent experts in parallel, run a second round for dependencies or conflicts, then return one integrated answer with bottom line, recommendation, key numbers, trade-offs, risks, next steps, contributors and sources. If the question asks for a deliverable, save it under docs/deliverables/.
