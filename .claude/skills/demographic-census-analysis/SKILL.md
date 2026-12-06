---
name: demographic-census-analysis
description: Pull and interpret Census/ACS, university enrollment and housing-pipeline data for Boca Raton by city, tract or trade area, focused on 18–34-year-olds. Use for market sizing and finding where young customers are.
metadata:
  skill-id: S02
  used-by: data-analytics-lead, market-demographics-analyst, genz-customer-insights-researcher, site-selection-real-estate-advisor
---

# Demographic & census data analysis

## Procedure
1. **Define the geography:** city, a census-tract set, or a drive/walk radius (1, 3, 5 min drive; 0.5 mi walk) around a candidate site.
2. **Pull ACS 5-year tables** from data.census.gov (or the Census API):
   - B01001 sex by age → 18–24 and 25–34 counts and shares
   - B19013 median household income; B19037 income by age of householder
   - B25003 tenure (renters skew young); B08301 commute mode; S1401 school enrollment
3. **Add non-census layers:** university enrollment (FAU ~32K at 777 Glades Rd; Lynn ~3.55K at 3601 N Military Trail; PBSC Boca campus), on-campus housing, new apartment pipeline (e.g. The Link at Boca, 340 units by Tri-Rail/Yamato, ~2028), office employment along Glades/Yamato/I-95.
4. **Compute:** 18–34 population in the trade area, share vs. city (~22% (verify)), daytime population (students + workers), renters.
5. **Name the young-customer pockets:** FAU/Glades corridor, Lynn/Military Trail, downtown/Mizner/Brightline, Midtown, Tri-Rail/Yamato.

## Output
A table per geography: total pop, 18–34 count and %, median income, renter %, students within 1 mi, daytime workers, source and vintage for each. State the margin of error for small tracts.

## Pitfalls
ACS tract data has large margins of error; dorm residents are counted in group quarters; seasonal residents (snowbirds) aren't in ACS counts.
