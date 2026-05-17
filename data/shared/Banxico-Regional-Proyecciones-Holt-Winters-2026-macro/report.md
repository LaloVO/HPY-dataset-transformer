# Banxico Regional Proyecciones Holt-Winters 2026 — Feature Architect Report

## Section 1: Dataset Design

| Field | Value |
|---|---|
| dataset_id | Banxico-Regional-Proyecciones-Holt-Winters-2026-macro |
| filename | Banxico-Regional-Proyecciones-Holt-Winters-2026-macro.csv |
| domain | macro-forecasting-regional |
| dataset_type | cross-sectional projections |
| target_models | property-valuation, investment-analysis, rental-analysis |
| source_artifact | Economías Regionales México 4T 2025 — Dr. Leonardo González Tejeda (Banxico) |
| format | CSV, 9 rows × 6 columns |
| reference_period | Projected 4T 2026 (Holt-Winters) + FIFA 2026 editorial estimates |

**Feature columns:**
- `region` — norte, centroNorte (cn), centro, sur (for ITAER forecasts); CDMX, Monterrey, Guadalajara, Cancún, Otras sedes (for FIFA estimates)
- `metric` — itaer (for ITAER projections) or fifa_rentas_pct (for FIFA rental impact)
- `forecast_4t26` — Point forecast for 4T 2026 (ITAER index) or % rental impact (FIFA)
- `ic95_lower`, `ic95_upper` — 95% confidence interval (ITAER forecasts only)
- `rmse` — Root mean square error of the forecast model (0.82 average across regions)
- `is_real` — 0 for all rows (projected/estimated, not observed data)

**Model feature mapping:**
| Model | Enrichment features |
|---|---|
| property-valuation | `forecast_4t26` → macroGDP (projected activity level) |
| investment-analysis | `forecast_4t26`, `fifa_rentas_pct` → macroGDP, marketDemand |
| rental-analysis | `fifa_rentas_pct` → macroInflation (rental pressure context) |

**Design decisions:**
1. Holt-Winters parameters: alpha=0.35, beta=0.15, horizon=4 quarters beyond 4T25.
2. FIFA 2026 rows have no confidence intervals — these are editorial estimates, not model outputs.
3. RMSE is 0.82 (average across all 4 regional models); MAE is 0.65.
4. All is_real=0 because these are projections/estimates, not observed Banxico data.

---

## Section 2: Validation

| Check | Result |
|---|---|
| Filename validation | **PASS** — Pattern [Content]-[Temporal]-[Domain].csv; no forbidden words |
| Model contract compliance | property-valuation (macroGDP projected), investment-analysis (marketDemand, FIFA rental impact), rental-analysis (macroInflation rental pressure) |
| Type verification | region: str; metric: str; forecast_4t26: float64; ic95_lower/ic95_upper: float64 (55.6% null — FIFA rows); rmse: float64 (55.6% null — FIFA rows); is_real: int64 |
| Shape | 9 rows × 7 columns |
| Null % per column | region: 0%, metric: 0%, forecast_4t26: 0%, ic95_lower: 55.6% (by design: FIFA rows have no IC), ic95_upper: 55.6%, rmse: 55.6%, is_real: 0% |
| is_real flag | All rows = 0 (projected/estimated, not observed) ✓ |
| Spot-checks (5) | norte forecast=108.9 vs extraction report ✓; centroNorte forecast=110.5 vs extraction report ✓; CDMX fifa_rentas_pct=18 vs source ✓; IC95 lower=107.1 for norte ✓; All is_real=0 ✓ |
| Quality Score | **100/100** |
| Status | **ML-READY** |

---

## Section 3: Quality Notes & Caveats

1. **All is_real=0** — No observed data in this dataset; pure projections and estimates.
2. **FIFA 2026 impact is editorial** — Rent impact percentages (5–22%) are expert estimates from the source document, not Banxico/INEGI data. Consume with caution.
3. **Holt-Winters methodology** — Additive trend, no seasonality (quarterly data). Parameters: alpha=0.35, beta=0.15.
4. **No nacional ITAER forecast** — The source only provides regional (norte, cn, centro, sur) forecasts; PIB nacional is not projected via Holt-Winters in this dataset.
5. **Confidence intervals** — Only available for ITAER regional forecasts; FIFA estimates have none.
6. **FIFA cities** — CDMX, Monterrey, Guadalajara, Cancún are FIFA 2026 host cities; "Otras sedes" aggregates remaining venues.