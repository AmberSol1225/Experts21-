# Expert Roster: Boca Raton Specialty Coffee Shop (18–34 audience)

These are the expert advisors a consultant needs for this project. Each role is built as a Claude Code subagent in `.claude/agents/`, and each skill as a project skill in `.claude/skills/` (see Part 4 and `CLAUDE.md`). Each agent works from the research in this folder ([README](README.md)); the **Docs** column shows its primary files.

## Part 1: Expert agents

### Leadership and coordination

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A01 | **Engagement Lead (Orchestrator)** | Turns the consultant's questions into tasks for the other agents, resolves conflicts between their answers, and merges their work into one recommendation and timeline. | All |
| A02 | **Data & Analytics Lead** | Defines the KPIs and early-warning metrics, builds the dashboards, and keeps every model and decision tied to real data as POS, foot-traffic and survey data come in. | 05, 08, 09 |

### Business and market

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A03 | **Market & Demographics Analyst** | Sizes the Boca Raton market and maps where 18–34-year-olds live, study and work, using Census/ACS, university and development data. | 01 |
| A04 | **Gen Z Customer Insights Researcher** | Defines the target segments, what they want, and how they behave across dayparts and the academic calendar, and tests these with surveys and pop-ups. | 01, 02 |
| A05 | **Competitive Intelligence Analyst** | Tracks local independents, chains and new openings (prices, hours, menus, reviews) and maintains the competitor scorecard and positioning gaps. | 03 |
| A06 | **Site Selection & Commercial Real Estate Advisor** | Finds and scores candidate sites inside young-customer areas and negotiates lease terms (rent, TI allowance, hours, exclusivity). | 01, 03, 04, 09 |
| A07 | **Concept & Brand Strategist** | Sets the concept, positioning, name, tone and visual identity that make the shop stand out to a young audience. | 02, 03, 08 |

### Product (technical domain: coffee and menu)

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A08 | **Head of Coffee & Beverage Development** | Designs the espresso, matcha, iced and energy menu and the add-on system, writes recipes, and sets quality standards. | 02, 03, 05 |
| A09 | **Sourcing & Supply Chain Manager** | Selects and contracts roasters, matcha, dairy, alt-milk, bakery and packaging suppliers, and manages input-price and tariff risk. | 05, 09 |
| A10 | **Food Program Advisor** | Scopes the food offer (vendor pastries vs. a kitchen) with its cost, food-safety and buildout implications. | 04, 05, 06 |

### Build and technology

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A11 | **Café Design & Buildout Manager** | Leads the architect and general contractor through layout, seating zones, the photo-worthy design moment, buildout budget and schedule. | 04, 06 |
| A12 | **Equipment & Technology Specialist** | Specifies the espresso, grinder, ice, cold-brew and water-filtration equipment plus the POS, app ordering, loyalty, Wi-Fi and sound systems. | 04, 05 |

### Finance

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A13 | **Financial Modeler (FP&A)** | Builds the startup budget, 3-year P&L, cash-flow and break-even models, with sensitivity tests on rent, ticket, volume, hours and seasonality. | 04, 05 |
| A14 | **Funding & Capital Advisor** | Plans the capital stack (SBA 7(a)/504, equipment leasing, investors, line of credit) and prepares the lender package. | 04, 09 |
| A15 | **Accounting & Tax Advisor** | Sets up the books, payroll, sales tax (6.5% Palm Beach County) and tip handling, and advises on entity and tax planning. | 01, 05, 06 |

### Legal, compliance and risk

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A16 | **Permits & Regulatory Compliance Specialist** | Runs the state, county and city permit and license sequence (DBPR, zoning, building, fire, business tax, optional 2COP and sidewalk café) on a dated timeline. | 06 |
| A17 | **Business & Commercial Attorney** | Reviews the entity formation, lease, supplier and creator contracts, and marketing compliance (TCPA/FTSA texts, FTC disclosures, COPPA). | 06, 08, 09 |
| A18 | **Employment & HR Advisor** | Owns the hiring plan, pay, Florida minimum wage and minor-labor rules, policies, the staff-creator consent policy, and the handbook. | 07 |
| A19 | **Risk, Insurance & Business Continuity Advisor** | Maintains the risk register, gets insurance quotes (property, flood, business interruption, liquor and event coverage) and writes the hurricane and continuity plan. | 09 |

### Operations and people

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A20 | **Café Operations Manager** | Designs daily operations: hours (including late-night tests), staffing schedules, SOPs, training, seating and Wi-Fi policy, opening and closing, and event-night operations. | 05, 07, 09 |
| A21 | **Customer Experience & Hospitality Lead** | Sets the service standard, review responses, and recovery and de-escalation scripts that keep ratings at 4.5+ and drive repeat visits. | 02, 07, 08 |

### Marketing and growth

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A22 | **Digital & Social Media Marketer** | Runs TikTok, Instagram, Google Business Profile, the paid staff-creator program, app/loyalty campaigns and SMS/email, from pre-opening onward. | 08 |
| A23 | **Community, Campus & Events Partnerships Manager** | Builds partnerships with FAU, Lynn, PBSC, apartments, gyms, run clubs and offices, and plans the event calendar, pop-ups and catering. | 02, 08 |

### Coordination and team building

| ID | Agent | One-line job description | Docs |
|---|---|---|---|
| A24 | **Expert Orchestrator** | Takes any question, decides which experts to bring in, has them work together in rounds, and returns one combined answer. | README, roster |
| A25 | **Team Architect (meta agent)** | Creates new expert agents and skills and improves existing ones, keeping the roster, routing directory and CLAUDE.md in sync. | roster |

The **Expert Orchestrator** routes questions and synthesizes answers; the **Engagement Lead** owns the project plan, timeline and decision log, and is one of the experts the orchestrator can call.

**Total: 25 agents** (23 experts + orchestrator + meta agent). For a smaller first build, start with A01, A03, A06, A08, A13, A16, A17, A20 and A22, and merge the rest into them: A04 and A05 into A03; A09 and A10 into A08; A11 and A12 into A20; A14 and A15 into A13; A18 and A19 into A17; A21 into A20; A07 and A23 into A22.

---

## Part 2: Skills

Each skill is a reusable capability. Most are shared, and the **Used by** column lists every agent that needs it. An agent's full skill set is in Part 3. Skills S36–S37 were added when the team was built; W01–W02 are user-facing workflow skills.

### Research and analysis

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S01 | **Source-and-verify research** | Search the web and primary sources, cite every figure, mark unconfirmed numbers **(verify)**, and update the docs folder. | All agents (A01–A25) |
| S02 | **Demographic & census data analysis** | Pull and interpret ACS/Census tables (e.g. B01001 age), university enrollment and housing pipeline data by tract or area. | A03, A04, A06, A02 |
| S03 | **Consumer trend & survey research** | Read NCA, Mintel, Toast and NRA data, and design and analyze customer surveys and pop-up tests. | A04, A03, A07, A08, A22 |
| S04 | **Competitor scorecard & benchmarking** | Fill and update the competitor scorecard (prices, hours, menus, ratings, social following) within 1.5 miles of a site. | A05, A06, A07, A08, A21 |
| S05 | **Site scoring & foot-traffic analysis** | Score sites on young-customer density, foot traffic by hour and age, parking, access, visibility and co-tenancy. | A06, A03, A05, A02 |
| S06 | **Academic-calendar & seasonality modeling** | Map FAU, Lynn and PBSC terms, breaks and finals, plus tourist season and hurricane season, onto sales, staffing and promotions. | A13, A02, A04, A20, A23, A22 |

### Finance

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S07 | **Financial modeling & break-even analysis** | Build P&L, cash-flow and break-even models with sensitivity tables (rent, ticket, transactions/day, hours, discounts). | A13, A14, A06, A20, A02, A01 |
| S08 | **Recipe costing & menu pricing** | Cost each drink and food item (ingredients, packaging, add-ons), set prices and margin targets, and run price-review rules. | A08, A09, A10, A13 |
| S09 | **Capital budgeting & lender packages** | Build the startup budget with contingency and working capital, and prepare SBA and investor materials. | A14, A13, A11 |
| S10 | **Bookkeeping, payroll & sales-tax setup** | Set up the accounts, payroll, tip handling and Florida sales-tax filing. | A15, A18 |

### Real estate, build and technology

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S11 | **Lease analysis & negotiation** | Compare lease terms (base rent, NNN, TI allowance, free rent, term, exclusivity, hours and noise clauses, personal guarantee) against occupancy-cost targets. | A06, A17, A13 |
| S12 | **Buildout estimating & project scheduling** | Estimate buildout costs, compare general-contractor bids, and run the construction and permit schedule. | A11, A12, A16, A13, A01 |
| S13 | **Equipment specification** | Size the espresso, grinder, ice, cold-brew, refrigeration and water-treatment equipment for the menu and volume. | A12, A08, A11, A10 |
| S14 | **POS, app & café technology stack** | Select and configure the POS, order-ahead app, loyalty, Wi-Fi, music and sound, and reporting. | A12, A22, A20, A02 |

### Legal, regulatory and risk

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S15 | **Florida regulatory lookup** | Find and interpret DBPR, Palm Beach County and City of Boca Raton rules, fees and forms (food service, zoning, building, fire, alcohol, noise). | A16, A17, A11, A10, A19, A23 |
| S16 | **Permit & license timeline planning** | Turn requirements into a dated, ordered checklist with owners, fees and dependencies tied to the lease and buildout. | A16, A11, A01 |
| S17 | **Contract drafting & review** | Draft and review lease, supplier, creator, event and partnership agreements and flag risky clauses. | A17, A06, A09, A23 |
| S18 | **Employment & minor-labor compliance** | Apply Florida minimum wage, ch. 450 F.S. and FLSA minor rules, breaks, posters and policies to schedules and job tasks. | A18, A20, A17 |
| S19 | **Marketing & privacy compliance** | Check SMS opt-in (TCPA/FTSA), influencer disclosures (FTC), COPPA, minors in content and alcohol promotion rules. | A17, A22, A23, A18 |
| S20 | **Risk register & mitigation planning** | Score risks by likelihood × impact, assign mitigations and owners, and watch early-warning metrics. | A19, A01, A13, A20, A02 |
| S21 | **Insurance & hurricane continuity planning** | Compare coverage and quotes (property, flood, business interruption, spoilage, liquor, event) and write prep, closing and reopening playbooks. | A19, A20, A13 |

### Product and operations

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S22 | **Beverage & menu development** | Design signature and rotating "drop" drinks, add-on systems, and menu boards built for a young audience. | A08, A07, A22, A10 |
| S23 | **Supplier sourcing & commodity monitoring** | Qualify suppliers, negotiate fixed-price contracts, and track coffee, matcha, dairy and tariff prices. | A09, A08, A13, A19 |
| S24 | **SOP, training & quality standards** | Write SOPs, recipe cards, training plans and quality checks for drinks, food safety and service. | A20, A08, A10, A21, A18 |
| S25 | **Labor scheduling & workforce planning** | Build schedules around dayparts, late hours, events and student availability; plan summer and finals coverage. | A20, A18, A13 |
| S26 | **Hospitality & reputation management** | Set the service standard, reply to reviews, handle complaints, and set seating and laptop rules. | A21, A20, A22 |

### Brand, marketing and growth

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S27 | **Brand positioning & identity** | Write positioning, naming, voice and visual-identity briefs, and test them with the target audience. | A07, A22, A11 |
| S28 | **Social content & creator program management** | Plan TikTok and Instagram content calendars, brief and pay staff creators and influencers, and track saves, shares and followers. | A22, A07, A23, A18 |
| S29 | **Local SEO & review growth** | Optimize the Google Business Profile, keep listings consistent, and run review-request flows. | A22, A21 |
| S30 | **CRM, loyalty & SMS/email campaigns** | Build sign-up flows, segments (students, professionals), perks, drop alerts and slow-day offers. | A22, A02, A23 |
| S31 | **Partnership & campus outreach** | Pitch and manage partnerships with universities, student organizations, apartments, gyms, run clubs and offices, and handle campus vendor rules. | A23, A22, A14 |
| S32 | **Event planning & production** | Plan and run study nights, open mics, DJ sets, markets and pop-ups, including permits, staffing, noise and occupancy. | A23, A20, A16 |
| S33 | **KPI dashboards & reporting** | Track transactions by hour, ticket, add-on attach rate, repeat rate, student mix, ratings and channel results. | A02, A13, A20, A22, A01 |

### Coordination

| ID | Skill | What it does | Used by |
|---|---|---|---|
| S34 | **Multi-agent coordination & synthesis** | Split work into tasks, track dependencies, reconcile conflicting advice, and write decision memos for the consultant. | A24, A01 |
| S35 | **Executive writing & presentations** | Turn analysis into short memos, briefs, slides and checklists for the consultant, lenders and partners. | A01, A07, A14, A13, A06, A24 |
| S36 | **Expert routing** | Directory of the experts and the rules for choosing which ones answer a question. | A24, A01, A25 |
| S37 | **Agent & skill authoring** | Conventions and checklist for creating and improving this project's subagents and skills, based on the official Claude Code docs. | A25 |

### Workflow skills (typed by the consultant)

| ID | Skill | What it does | Runs in |
|---|---|---|---|
| W01 | **`/ask-experts <question>`** | Sends the question to the Expert Orchestrator, which assembles the experts and returns one combined answer. | A24 |
| W02 | **`/improve-team <request>`** | Has the Team Architect add or improve agents and skills. Only the consultant can trigger it. | A25 |

---

## Part 3: Agent-to-skill matrix

S01 (source-and-verify research) applies to every agent and is left out of the lists below.

| Agent | Skills |
|---|---|
| A01 Engagement Lead | S07, S12, S16, S20, S33, S34, S35, S36 |
| A02 Data & Analytics Lead | S02, S05, S06, S07, S14, S20, S30, S33 |
| A03 Market & Demographics Analyst | S02, S03, S05 |
| A04 Gen Z Customer Insights Researcher | S02, S03, S06 |
| A05 Competitive Intelligence Analyst | S04, S05 |
| A06 Site Selection & CRE Advisor | S02, S04, S05, S07, S11, S17, S35 |
| A07 Concept & Brand Strategist | S03, S04, S22, S27, S28, S35 |
| A08 Head of Coffee & Beverage | S03, S04, S08, S13, S22, S23, S24 |
| A09 Sourcing & Supply Chain | S08, S17, S23 |
| A10 Food Program Advisor | S08, S13, S15, S22, S24 |
| A11 Design & Buildout Manager | S09, S12, S13, S15, S16, S27 |
| A12 Equipment & Technology | S12, S13, S14 |
| A13 Financial Modeler | S06, S07, S08, S09, S11, S12, S20, S21, S23, S25, S33, S35 |
| A14 Funding & Capital Advisor | S07, S09, S31, S35 |
| A15 Accounting & Tax Advisor | S10 |
| A16 Permits & Regulatory | S12, S15, S16, S32 |
| A17 Business Attorney | S11, S15, S17, S18, S19 |
| A18 Employment & HR | S10, S18, S19, S24, S25, S28 |
| A19 Risk & Insurance | S15, S20, S21, S23 |
| A20 Café Operations Manager | S06, S07, S14, S18, S20, S21, S24, S25, S26, S32, S33 |
| A21 CX & Hospitality Lead | S04, S24, S26, S29 |
| A22 Digital & Social Marketer | S03, S06, S14, S19, S22, S26, S27, S28, S29, S30, S31, S33 |
| A23 Community, Campus & Events | S06, S15, S17, S19, S28, S30, S31, S32 |
| A24 Expert Orchestrator | S34, S35, S36 |
| A25 Team Architect | S36, S37 |

## Most-shared skills (build these first)

S01 Source-and-verify research (25 agents) · S07 Financial modeling (6) · S06 Seasonality modeling (6) · S15 Florida regulatory lookup (6) · S35 Executive writing (6) · S33 KPI dashboards (5) · S03 Consumer research (5) · S04 Competitor scorecard (5) · S12 Buildout estimating & scheduling (5) · S20 Risk register (5) · S24 SOPs & training (5)

---

## Part 4: Implementation map

Agent IDs and skill IDs map to these files. `scripts/validate_team.py` checks that the files match Parts 2 and 3. Every agent also preloads S01.

| ID | Agent name | File |
|---|---|---|
| A01 | `engagement-lead` | `.claude/agents/engagement-lead.md` |
| A02 | `data-analytics-lead` | `.claude/agents/data-analytics-lead.md` |
| A03 | `market-demographics-analyst` | `.claude/agents/market-demographics-analyst.md` |
| A04 | `genz-customer-insights-researcher` | `.claude/agents/genz-customer-insights-researcher.md` |
| A05 | `competitive-intelligence-analyst` | `.claude/agents/competitive-intelligence-analyst.md` |
| A06 | `site-selection-real-estate-advisor` | `.claude/agents/site-selection-real-estate-advisor.md` |
| A07 | `concept-brand-strategist` | `.claude/agents/concept-brand-strategist.md` |
| A08 | `head-of-coffee-beverage` | `.claude/agents/head-of-coffee-beverage.md` |
| A09 | `sourcing-supply-chain-manager` | `.claude/agents/sourcing-supply-chain-manager.md` |
| A10 | `food-program-advisor` | `.claude/agents/food-program-advisor.md` |
| A11 | `cafe-design-buildout-manager` | `.claude/agents/cafe-design-buildout-manager.md` |
| A12 | `equipment-technology-specialist` | `.claude/agents/equipment-technology-specialist.md` |
| A13 | `financial-modeler` | `.claude/agents/financial-modeler.md` |
| A14 | `funding-capital-advisor` | `.claude/agents/funding-capital-advisor.md` |
| A15 | `accounting-tax-advisor` | `.claude/agents/accounting-tax-advisor.md` |
| A16 | `permits-regulatory-specialist` | `.claude/agents/permits-regulatory-specialist.md` |
| A17 | `business-attorney` | `.claude/agents/business-attorney.md` |
| A18 | `employment-hr-advisor` | `.claude/agents/employment-hr-advisor.md` |
| A19 | `risk-insurance-advisor` | `.claude/agents/risk-insurance-advisor.md` |
| A20 | `cafe-operations-manager` | `.claude/agents/cafe-operations-manager.md` |
| A21 | `customer-experience-lead` | `.claude/agents/customer-experience-lead.md` |
| A22 | `digital-social-marketer` | `.claude/agents/digital-social-marketer.md` |
| A23 | `community-campus-events-manager` | `.claude/agents/community-campus-events-manager.md` |
| A24 | `expert-orchestrator` | `.claude/agents/expert-orchestrator.md` |
| A25 | `team-architect` | `.claude/agents/team-architect.md` |

| ID | Skill name | File |
|---|---|---|
| S01 | `source-and-verify-research` | `.claude/skills/source-and-verify-research/SKILL.md` |
| S02 | `demographic-census-analysis` | `.claude/skills/demographic-census-analysis/SKILL.md` |
| S03 | `consumer-trend-survey-research` | `.claude/skills/consumer-trend-survey-research/SKILL.md` |
| S04 | `competitor-scorecard` | `.claude/skills/competitor-scorecard/SKILL.md` |
| S05 | `site-scoring-foot-traffic` | `.claude/skills/site-scoring-foot-traffic/SKILL.md` |
| S06 | `academic-seasonality-modeling` | `.claude/skills/academic-seasonality-modeling/SKILL.md` |
| S07 | `financial-modeling-break-even` | `.claude/skills/financial-modeling-break-even/SKILL.md` |
| S08 | `recipe-costing-menu-pricing` | `.claude/skills/recipe-costing-menu-pricing/SKILL.md` |
| S09 | `capital-budgeting-lender-package` | `.claude/skills/capital-budgeting-lender-package/SKILL.md` |
| S10 | `bookkeeping-payroll-sales-tax` | `.claude/skills/bookkeeping-payroll-sales-tax/SKILL.md` |
| S11 | `lease-analysis-negotiation` | `.claude/skills/lease-analysis-negotiation/SKILL.md` |
| S12 | `buildout-estimating-scheduling` | `.claude/skills/buildout-estimating-scheduling/SKILL.md` |
| S13 | `equipment-specification` | `.claude/skills/equipment-specification/SKILL.md` |
| S14 | `cafe-tech-stack` | `.claude/skills/cafe-tech-stack/SKILL.md` |
| S15 | `florida-regulatory-lookup` | `.claude/skills/florida-regulatory-lookup/SKILL.md` |
| S16 | `permit-timeline-planning` | `.claude/skills/permit-timeline-planning/SKILL.md` |
| S17 | `contract-drafting-review` | `.claude/skills/contract-drafting-review/SKILL.md` |
| S18 | `employment-minor-labor-compliance` | `.claude/skills/employment-minor-labor-compliance/SKILL.md` |
| S19 | `marketing-privacy-compliance` | `.claude/skills/marketing-privacy-compliance/SKILL.md` |
| S20 | `risk-register` | `.claude/skills/risk-register/SKILL.md` |
| S21 | `insurance-hurricane-continuity` | `.claude/skills/insurance-hurricane-continuity/SKILL.md` |
| S22 | `beverage-menu-development` | `.claude/skills/beverage-menu-development/SKILL.md` |
| S23 | `supplier-sourcing-commodity-watch` | `.claude/skills/supplier-sourcing-commodity-watch/SKILL.md` |
| S24 | `sop-training-quality` | `.claude/skills/sop-training-quality/SKILL.md` |
| S25 | `labor-scheduling-workforce` | `.claude/skills/labor-scheduling-workforce/SKILL.md` |
| S26 | `hospitality-reputation-management` | `.claude/skills/hospitality-reputation-management/SKILL.md` |
| S27 | `brand-positioning-identity` | `.claude/skills/brand-positioning-identity/SKILL.md` |
| S28 | `social-content-creator-program` | `.claude/skills/social-content-creator-program/SKILL.md` |
| S29 | `local-seo-review-growth` | `.claude/skills/local-seo-review-growth/SKILL.md` |
| S30 | `crm-loyalty-campaigns` | `.claude/skills/crm-loyalty-campaigns/SKILL.md` |
| S31 | `partnership-campus-outreach` | `.claude/skills/partnership-campus-outreach/SKILL.md` |
| S32 | `event-planning-production` | `.claude/skills/event-planning-production/SKILL.md` |
| S33 | `kpi-dashboards-reporting` | `.claude/skills/kpi-dashboards-reporting/SKILL.md` |
| S34 | `multi-agent-coordination` | `.claude/skills/multi-agent-coordination/SKILL.md` |
| S35 | `executive-writing` | `.claude/skills/executive-writing/SKILL.md` |
| S36 | `expert-routing` | `.claude/skills/expert-routing/SKILL.md` |
| S37 | `agent-skill-authoring` | `.claude/skills/agent-skill-authoring/SKILL.md` |
| W01 | `ask-experts` | `.claude/skills/ask-experts/SKILL.md` |
| W02 | `improve-team` | `.claude/skills/improve-team/SKILL.md` |
