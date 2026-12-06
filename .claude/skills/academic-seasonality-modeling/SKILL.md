---
name: academic-seasonality-modeling
description: Map university terms, breaks and finals plus tourist and hurricane seasons onto monthly sales, staffing and promotions for a student-skewing café in Boca Raton. Use for forecasts, schedules and marketing calendars.
metadata:
  skill-id: S06
  used-by: data-analytics-lead, genz-customer-insights-researcher, financial-modeler, cafe-operations-manager, digital-social-marketer, community-campus-events-manager
---

# Academic-calendar & seasonality modeling

## Calendar (confirm each year from FAU, Lynn and PBSC academic calendars)
| Period | Student demand | Other effects |
|---|---|---|
| Late Aug (move-in, orientation) | Ramp up fast | Best acquisition window |
| Sep–early Dec (fall term) | Strong; peaks at midterms and finals | Hurricane season through Nov 30 |
| Mid-Dec–early Jan (winter break) | Sharp drop | Holiday visitors, snowbirds arrive |
| Jan–early May (spring term) | Strong | Peak tourist/snowbird season; spring break dip (March) |
| Mid-May–mid-Aug (summer) | **Weakest**: −25–40% of student-driven sales (placeholder, verify with POS) | Heat, hurricane season from Jun 1, snowbirds gone |

## Procedure
1. Split forecast revenue by segment (students, young professionals, remote workers, other/visitors, catering).
2. Apply monthly index per segment (start: students 1.0 in term, 0.6–0.75 summer, 0.5 winter break; professionals ~1.0 year-round with −5% in summer; visitors +10–20% Jan–Apr) **(placeholders)**.
3. Roll up monthly revenue; feed into the P&L and cash-flow model; flag months below break-even.
4. Derive staffing (labor hours) and promotion calendar from the same index.
5. Replace placeholders with POS data after 3–6 months.

## Output
Monthly index table, monthly revenue by segment, months at risk, and recommended actions (summer pass, catering push, reduced hours).
