# How to Talk to Your Experts

A practical guide to asking questions of the expert team in this project. Run these in Claude Code from the repository root. The team is described in [`CLAUDE.md`](../CLAUDE.md) and [expert-roster.md](expert-roster.md).

## Three ways to ask

| Goal | Fastest way | Also works |
|---|---|---|
| **Several experts, one combined answer** (orchestrated) | `/ask-experts <question>` | `claude --agent expert-orchestrator`, then ask normally |
| **One specific expert** | `@financial-modeler <question>` | "Have the financial-modeler …" or `claude --agent financial-modeler` |
| **The whole team** | `/ask-experts` with an explicit "consult every expert" brief (see below) | `claude --agent expert-orchestrator` with the same brief |

> **Why `/ask-experts`?** The orchestrator must run in the foreground to call other agents, because a background subagent loses the Agent tool. `/ask-experts` and `claude --agent expert-orchestrator` take care of this. If you write "use the expert-orchestrator …" in a normal session instead, add "and wait for its answer".

---

## Example prompts that bring several experts together

Each example lists the experts the orchestrator is likely to bring in, based on the routing rules in `.claude/skills/expert-routing/SKILL.md`. The orchestrator makes the final choice.

### 1. Site and lease decision

```text
/ask-experts We're choosing between two spaces: (A) a 1,300 sq ft second-generation café on Glades Rd about half a mile from FAU, asking $48/sq ft NNN with $15/sq ft CAM, and (B) a 1,450 sq ft raw shell in downtown Boca near Mizner Park, asking $68/sq ft NNN with 4 months free rent and a $40/sq ft TI allowance. Which should we pursue, what transactions per day does each need to break even, and what lease terms should we ask for? Save the answer as a decision memo.
```

**Likely experts:** site-selection-real-estate-advisor, market-demographics-analyst, competitive-intelligence-analyst, financial-modeler, business-attorney, permits-regulatory-specialist, risk-insurance-advisor.
**What you get:** a recommendation (A or B), a break-even comparison, lease asks ranked by dollar impact, zoning and late-hours checks, the main risks, and a memo saved in `docs/deliverables/`.

### 2. Menu, pricing and margin

```text
/ask-experts Design our opening drink menu for an 18–34 crowd: espresso, matcha, cold brew, and a refresher/energy line, with an add-on system. Price every drink, keep blended COGS under 30%, and tell us how the menu changes our average ticket and break-even versus the $7.75 assumption. Matcha costs have roughly doubled, so build in protection.
```

**Likely experts:** head-of-coffee-beverage, sourcing-supply-chain-manager, competitive-intelligence-analyst, genz-customer-insights-researcher, financial-modeler, equipment-technology-specialist.
**What you get:** a menu with prices and COGS, add-on prices, matcha supplier and price-review rules, equipment implications (ice capacity), and the updated ticket and break-even.

### 3. Late hours and events program

```text
/ask-experts Should we open until 10 pm on Sunday–Thursday during the semester and run two events a month (a finals study night and a DJ "coffee rave")? Give us the cost, the sales needed to justify it, staffing (including whether 16–17-year-olds can work those shifts), the permits, noise and lease issues, and a pilot plan with go/no-go thresholds.
```

**Likely experts:** cafe-operations-manager, community-campus-events-manager, financial-modeler, employment-hr-advisor, permits-regulatory-specialist, risk-insurance-advisor.
**What you get:** pilot design, cost (~$4,700/month for Sun–Thu, per the earlier test run), break-even per night (~42 transactions at $7.75), staffing rules for minors, compliance checklist, and a decision rule.

### 4. Pre-opening launch plan

```text
/ask-experts We plan to open in late August, right as FAU and Lynn students move in. Build our 12-week pre-opening and launch plan: brand and social content, creator program, campus partnerships, grand-opening events, loyalty/SMS sign-ups (stay compliant with Florida texting rules), budget, and the KPIs we'll track in the first 90 days. Tie it to the project timeline.
```

**Likely experts:** digital-social-marketer, concept-brand-strategist, community-campus-events-manager, business-attorney (marketing compliance), data-analytics-lead, engagement-lead, financial-modeler.
**What you get:** a week-by-week launch calendar, channel budget, partner list, compliance checklist for SMS and creators, KPI targets, and dependencies on the build and permit timeline.

**Tips for multi-expert prompts**
- **Give facts the experts can't guess:** addresses, rents, dates, budgets, constraints. Agents start fresh and don't see your earlier chat.
- **Say what you want back:** a decision, a plan, a memo, a table. Add "save it" if you want a file in `docs/deliverables/`.
- **Ask follow-ups in the same session** (for example, "redo the break-even with a $8.25 ticket"). The orchestrator can return to the experts it used.
- **Ask for depth or brevity explicitly:** "use at most 3 experts, keep it short" or "go deep, two rounds of review".

---

## Asking one specific expert

Use this when you know exactly whose job the question is. You get a faster, focused answer, and no orchestration.

**@-mention** (type `@` and pick the agent from the list):

```text
@financial-modeler Build a 36-month cash-flow model with a $7.75 ticket, ramp from 140 to 260 transactions/day over 6 months, the summer dip from docs/02, and $398K raised. When does cash hit its low point and how big a line of credit do we need?
```

**Natural language** (Claude decides to delegate):

```text
Have the permits-regulatory-specialist list every license and permit we need, in order, with fees and timing, assuming a seated café with vendor pastries and no alcohol.
```

**Run the whole session as that expert** (useful for a long working session on one topic):

```bash
claude --agent site-selection-real-estate-advisor
```

More one-expert examples:

```text
@employment-hr-advisor Can a 16-year-old close at 10 pm on a school night in Florida, and which café tasks can't they do?
@competitive-intelligence-analyst Fill the competitor scorecard for everything within 1.5 miles of FAU's main campus.
@digital-social-marketer Write our first 30 days of TikTok content ideas for the buildout period.
@business-attorney Review this lease clause for risks: <paste clause>
```

Experts stay in their lane. If your question needs someone else, the answer ends with **Hand-offs** naming the other experts to ask. You can then take those to `/ask-experts`.

---

## Asking the whole team

By default the orchestrator uses the **fewest experts that cover the question** (usually 2–6, at most 8). To get every expert's view, for example for a go/no-go review or before signing a lease or loan, say so explicitly:

```text
/ask-experts Full-team readiness review: consult every expert on the team, going beyond the usual limit of 8, and run them in parallel by area. Each expert should answer from their own area: "Is this project ready to commit to a lease and an SBA loan in the next 60 days? What is your biggest open issue, what would make you say no, and what must happen first?" Then give me one combined go / no-go / not-yet recommendation, a ranked list of blocking issues with owners, and a 60-day action plan. Save it as a deliverable.
```

Or run the session as the orchestrator and work through the review together:

```bash
claude --agent expert-orchestrator
```

```text
Run a full-team review of our current plan: every expert, one round in parallel, then reconcile conflicts and give me one recommendation.
```

**Good to know**
- A whole-team round is the slowest and costliest way to ask, because each of the 23 experts runs separately. Use it at milestones, not for everyday questions.
- If you'd rather keep it lighter, ask for a review **by area** (e.g. "finance, legal and operations experts only").
- The orchestrator reconciles disagreements and reports any remaining dissent, so a whole-team answer is still **one** answer.

---

## Give your experts your documents

Each agent reads its own folder, `knowledge/<agent-name>/`, before answering. Drop in your quotes, leases, data exports and meeting notes, then ask the question. For example, save a landlord's LOI as `knowledge/site-selection-real-estate-advisor/2027-01-15-loi-glades-rd.pdf` and the same file to `knowledge/business-attorney/`, then:

```text
/ask-experts Review the Glades Rd LOI in the knowledge folders. Should we sign it, and what should we counter?
```

Every expert's answer starts with **Knowledge checked**, which lists the files it read. Agents introduce themselves by first name (Theo the orchestrator, Eleanor the financial modeler, Nathan the attorney, and so on). See [agent-brains.md](agent-brains.md) for every name, voice and model.

---

## Changing the team

To add an expert, sharpen one, or create a new skill:

```text
/improve-team Add a "roasting program advisor" expert for when we consider roasting in-house: equipment, air permits, wholesale revenue. Reuse existing skills where possible.
```

The `team-architect` makes the change, updates the roster, the routing directory and `CLAUDE.md`, and runs `python3 scripts/validate_team.py`. Only you can trigger `/improve-team`.
