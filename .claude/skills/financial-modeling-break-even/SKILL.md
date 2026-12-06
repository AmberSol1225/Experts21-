---
name: financial-modeling-break-even
description: Build café P&L, cash-flow and break-even models with sensitivity tables on rent, ticket, transactions/day, hours and discounts. Use for any question about profitability, viability or what volume is needed.
metadata:
  skill-id: S07
  used-by: engagement-lead, data-analytics-lead, site-selection-real-estate-advisor, financial-modeler, funding-capital-advisor, cafe-operations-manager
---

# Financial modeling & break-even analysis

## Base model (docs/05, Dec 2026)
- Fixed costs ≈ **$38,150/month** (rent/CAM, base labor/management, insurance, utilities, debt service on ~$250K at ~10% over 7 years, software, base marketing $1,000).
- Contribution margin ≈ **67%** of sales (COGS ~28–33% incl. packaging; card fees ~3%).
- Break-even ≈ $38,150 ÷ 0.67 ≈ **$56,900/month** ≈ $1,870/day.
- Transactions/day = monthly revenue ÷ 30.4 ÷ ticket → **~220/day at $8.50; ~242/day at $7.75** (young-skew base).
- Late hours (5–10 pm daily) add ~$6,560/month → need ~42 extra transactions/day at $7.75.
- 10% student discount cuts contribution per transaction from 67% to 57% of full price → needs ~18% more student transactions to pay back.
- Each 10 transactions/day ≈ $1,730/month contribution at $8.50. Each $10/sq ft/yr on 1,500 sq ft = $1,250/month ≈ 7 tx/day of break-even.

## Procedure
1. State assumptions in a table (from docs/README.md unless told otherwise).
2. Build monthly revenue = tx/day × ticket × days, with the seasonality index (academic-seasonality-modeling).
3. Costs: COGS %, labor (schedule-based), occupancy, other fixed, debt service. Income before tax.
4. Run sensitivity: rent ±$10/sq ft, ticket $7.25–$9.00, tx/day ±20%, late hours on/off, discount on/off. Show a 2-way table (tx/day × ticket).
5. Cash flow: opening cash, ramp (months 1–6 at 60–90% of steady state), first summer, ending cash; runway in months.
6. Show formulas or a script (Python/CSV) so numbers can be re-run. Round sensibly; label placeholders **(verify)**.

## Output
Assumptions · results (monthly P&L, break-even, cash low point) · sensitivity table · 3 takeaways.
