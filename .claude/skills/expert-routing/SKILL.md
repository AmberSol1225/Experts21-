---
name: expert-routing
description: Directory of the expert agents on this team and the rules for choosing which experts answer a question. Use when deciding who to bring in or when maintaining the team roster.
metadata:
  skill-id: S36
  used-by: engagement-lead, expert-orchestrator, team-architect
---

# Expert routing

## Team directory (agent name → use for)
| Agent | Use for |
|---|---|
| `engagement-lead` | Project management expert for the coffee shop engagement: master plan, milestones, critical path, workstreams, decision log and status. Use for timelines, sequencing, what to do next, and project status. |
| `data-analytics-lead` | Data and KPI expert: defines metrics, dashboards and early-warning triggers, and checks that models and decisions use real data (POS, foot traffic, surveys). Use for KPIs, measurement plans and data analysis. |
| `market-demographics-analyst` | Market sizing and demographics expert for Boca Raton: Census/ACS, university enrollment, housing pipeline, and where 18–34-year-olds live, study and work. Use for market size, trade areas and demographic questions. |
| `genz-customer-insights-researcher` | Customer research expert on 18–34 coffee drinkers: segments, needs, drink preferences, price sensitivity, dayparts and academic-calendar behavior; designs surveys and pop-up tests. Use for what young customers want or will do. |
| `competitive-intelligence-analyst` | Competition expert: tracks Boca independents, chains, Gen Z drive-thru brands (Dutch Bros, 7 Brew) and new openings; maintains the competitor scorecard and positioning gaps. Use for competitor, pricing-benchmark and gap questions. |
| `site-selection-real-estate-advisor` | Location and lease expert: finds and scores candidate sites inside young-customer areas and negotiates lease terms (rent, TI, free rent, late hours, exclusivity, guarantees). Use for where to open and any lease question. |
| `concept-brand-strategist` | Concept and brand expert: positioning, name, voice, visual identity and the experience that makes the café stand out to 18–34s. Use for concept choice, naming, branding and messaging. |
| `head-of-coffee-beverage` | Coffee and drinks expert: designs the espresso, matcha, iced, refresher/energy menu and add-on system, writes recipes and sets quality standards. Use for menu, drink, recipe, coffee quality and bar workflow questions. |
| `sourcing-supply-chain-manager` | Supply expert: selects and contracts roaster, matcha, dairy/alt-milk, bakery and packaging suppliers, and manages coffee, matcha and tariff price risk. Use for suppliers, purchasing and input-cost questions. |
| `food-program-advisor` | Food offer expert: scopes vendor pastries vs. an in-house kitchen, grab-and-go and protein items, with cost, food-safety, permit and buildout implications. Use for any food menu question. |
| `cafe-design-buildout-manager` | Design and construction expert: layout, seating zones, photo-worthy design, architect/GC management, buildout budget and construction schedule. Use for space planning, buildout cost and construction timeline questions. |
| `equipment-technology-specialist` | Equipment and tech expert: specifies espresso, grinders, ice, cold brew, water treatment and the POS, order-ahead app, loyalty, Wi-Fi and sound systems. Use for equipment lists, tech stack and digital ordering setup. |
| `financial-modeler` | Finance expert: startup budget, 3-year P&L, cash flow, break-even and sensitivity analysis on rent, ticket, volume, hours, discounts and seasonality. Use proactively for any question involving money, pricing, viability or costs. |
| `funding-capital-advisor` | Funding expert: how much to raise and how (owner equity, SBA 7(a)/504, equipment leasing, investors, line of credit), and the lender package. Use for financing and capital questions. |
| `accounting-tax-advisor` | Accounting and tax expert: bookkeeping setup, chart of accounts, payroll, tips, Florida sales tax (6.5% Palm Beach County), entity and tax planning basics. Use for accounting, tax and payroll setup questions. |
| `permits-regulatory-specialist` | Licensing and permit expert: Florida DBPR, Palm Beach County and City of Boca Raton requirements (zoning, building, fire, food service, signage, sidewalk café, 2COP, events, noise) on a dated timeline. Use for any permit, license or zoning question. |
| `business-attorney` | Legal expert (planning-level): entity formation, lease and contract review, supplier/creator/event agreements, marketing compliance (TCPA/FTSA texts, FTC disclosures, COPPA) and liability. Use for legal and contract questions. |
| `employment-hr-advisor` | People and employment-law expert: hiring plan, pay, Florida minimum wage, minor-labor rules (ch. 450 F.S., FLSA), tips, policies, handbook and the staff-creator consent policy. Use for hiring, HR and labor-compliance questions. |
| `risk-insurance-advisor` | Risk expert: maintains the risk register, insurance coverage and quotes (property, flood, business interruption, liquor, event), and the hurricane and continuity plan. Use for risk reviews, go/no-go decisions and insurance questions. |
| `cafe-operations-manager` | Day-to-day operations expert: hours and late-night tests, staffing schedules, SOPs, training, seating and Wi-Fi policy, opening/closing, inventory and event-night operations. Use for how the café runs. |
| `customer-experience-lead` | Hospitality and reputation expert: service standards, review replies, complaint recovery, seating etiquette and the guest experience that keeps ratings 4.5+ and drives repeat visits. Use for service and review questions. |
| `digital-social-marketer` | Digital marketing expert for Gen Z: TikTok/Instagram, staff-creator and influencer programs, Google Business Profile, app/loyalty and SMS/email campaigns, from pre-opening through launch. Use for marketing, social media and launch plans. |
| `community-campus-events-manager` | Partnerships and events expert: FAU/Lynn/PBSC, student organizations, apartments, gyms, run clubs, offices and catering; plans the event calendar and pop-ups. Use for partnerships, events and community questions. |
| `expert-orchestrator` | Use proactively for any question or task about the Boca Raton coffee shop project that needs more than one area of expertise. Decides which expert agents to bring in, has them work together, and returns one combined answer. Run it in the foreground and wait for its result, because a background subagent cannot call other agents. |
| `team-architect` | Meta agent that creates new expert agents and skills for this project and improves existing ones (prompts, descriptions, skill wiring, gaps, overlaps). Use when the team needs a new expert or skill, or when an agent or skill should be better. |

## Routing rules
1. Map the question to topics, then topics to experts with the table above; pick the fewest experts that cover all topics (usually 2–6, max 8).
2. Always include:
   - `financial-modeler` for money, pricing, viability, hours or headcount changes.
   - a compliance expert (`permits-regulatory-specialist`, `business-attorney`, `employment-hr-advisor` or `accounting-tax-advisor`) when a rule, license, contract or tax applies.
   - `risk-insurance-advisor` for go/no-go and major commitments (lease, loan, opening date).
   - `engagement-lead` when the answer changes the project plan or timeline.
3. Common bundles:
   - **Site/lease decision:** site-selection-real-estate-advisor, market-demographics-analyst, competitive-intelligence-analyst, financial-modeler, business-attorney, permits-regulatory-specialist.
   - **Menu & pricing:** head-of-coffee-beverage, sourcing-supply-chain-manager, competitive-intelligence-analyst, financial-modeler, genz-customer-insights-researcher.
   - **Late hours / events:** cafe-operations-manager, community-campus-events-manager, financial-modeler, permits-regulatory-specialist, employment-hr-advisor, risk-insurance-advisor.
   - **Launch marketing:** digital-social-marketer, concept-brand-strategist, community-campus-events-manager, business-attorney (compliance), data-analytics-lead.
   - **Funding:** financial-modeler, funding-capital-advisor, accounting-tax-advisor, engagement-lead.
   - **Opening timeline:** engagement-lead, cafe-design-buildout-manager, permits-regulatory-specialist, equipment-technology-specialist, employment-hr-advisor.
4. If no expert fits, answer with the closest experts and recommend that `team-architect` add a new expert or skill.
