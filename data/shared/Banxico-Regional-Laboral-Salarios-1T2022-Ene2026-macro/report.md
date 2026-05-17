# Banxico Regional Laboral Salarios 1T2022-Ene2026 — Feature Architect Report

## Section 1: Dataset Design

| Field | Value |
|---|---|
| dataset_id | Banxico-Regional-Laboral-Salarios-1T2022-Ene2026-macro |
| filename | Banxico-Regional-Laboral-Salarios-1T2022-Ene2026-macro.csv |
| domain | macro-labor-wages |
| dataset_type | wide time-series |
| target_models | property-valuation, investment-analysis, rental-analysis |
| source_artifact | Economías Regionales México 4T 2025 — Dr. Leonardo González Tejeda (Banxico) |
| format | CSV, 17 rows × 11 columns |
| temporal_coverage | 1T22 through Ene-26 (16 quarterly + 1 monthly tag) |

**Feature columns:**
- `period` — Quarter label (1T22 … 4T25) plus Ene-26 monthly tag
- `sal_nac`, `sal_norte`, `sal_cn`, `sal_centro`, `sal_sur` — Salary growth annual % by region
- `sal_nac_delta_m`, `sal_norte_delta_m`, `sal_cn_delta_m`, `sal_centro_delta_m`, `sal_sur_delta_m` — Quarter-over-quarter absolute change in salary growth
- `is_real` — 1 for all rows (observed Banxico data; Ene-26 is latest observed monthly tag)

**Model feature mapping:**
| Model | Enrichment features |
|---|---|
| property-valuation | `sal_nac` → macroInflation context (wage-driven cost pressure) |
| investment-analysis | `sal_*` → marketDemand (wage growth = demand signal) |
| rental-analysis | `sal_nac` → macroInflation (wage-price spiral context) |

**Design decisions:**
1. Salary growth is annual percentage (%) as published by Banxico — represents YoY wage evolution.
2. Delta_m is quarter-over-quarter change in the annual growth rate (not change in nominal wage).
3. Ene-26 marked is_real=1 because it is the latest observed monthly tag from Banxico.
4. First row (1T22) has null deltas — structural gap.

---

## Section 2: Validation

| Check | Result |
|---|---|
| Filename validation | **PASS** — Pattern [Content]-[Temporal]-[Domain].csv; no forbidden words |
| Model contract compliance | property-valuation (macroInflation context), investment-analysis (marketDemand via wage growth), rental-analysis (macroInflation) |
| Type verification | period: str; sal_*: float64; sal_*_delta_m: float64; is_real: int64 |
| Shape | 17 rows × 12 columns |
| Null % per column | period: 0%, sal_nac: 0%, sal_norte: 0%, sal_cn: 0%, sal_centro: 0%, sal_sur: 0%, sal_nac_delta_m: 5.9%, sal_norte_delta_m: 5.9%, sal_cn_delta_m: 5.9%, sal_centro_delta_m: 5.9%, sal_sur_delta_m: 5.9%, is_real: 0% |
| is_real flag | All rows = 1 (observed Banxico data, including Ene-26 monthly tag) ✓ |
| Spot-checks (5) | sal_nac all 17 values vs extraction report ✓; sal_norte peak 4T23=10.2 vs source ✓; Ene-26 sal_nac=7.3 vs source ✓; Ene-26 sal_cn=8.5 vs source ✓; sal_sur_delta_m Ene-26=0.7 matches computed ✓ |
| Quality Score | **100/100** |
| Status | **ML-READY** |
| Fixes applied | Fixed CSV row 1 (1T22) alignment: had 11 fields (10 commas) instead of 12 (11 commas). Added missing comma for empty delta_m fields to match 12-column header. |

---

## Section 3: Quality Notes & Caveats

1. **Ene-26 is a monthly tag** — Represents January 2026 annual salary growth; included as the most recent data point.
2. **Delta_m first row null** — No prior quarter for 1T22; expected structural gap.
3. **Salary growth peaked 4T23–1T24** — All regions show rise-then-decline pattern, consistent with Banxico's reported real wage normalization.
4. **Centro region consistently lower** — Salary growth in Centro (Mexico City metro area) runs 0.5–1.5 pp below other regions throughout the period.
5. **National (nac) is implicit GDP-weighted average** — Not a simple mean of regional values.