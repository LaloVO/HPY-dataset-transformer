# MEITEF Proyecciones Informalidad 2025-2028 — Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | MEITEF-Proyecciones-Informalidad-2025-2028-macro |
| **Source Artifact** | MEITEF-Informalidad-Vivienda-Q3-2025-Homepty.html |
| **Format** | CSV (long format) |
| **Rows** | 49 |
| **Columns** | 6 |
| **Domain** | macro |
| **Dataset Type** | multi-model enrichment (projection time series) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Enrichment Variables** | macroInflation (Remuneraciones), populationGrowth (Puestos), zoneAppreciation (VAB/Demanda) |
| **Periods** | Q3-25 through 2028(E) |
| **is_real** | 0 (all projected) |
| **Provenance** | MEITEF.proyecciones[] — 7 projection series × 7 periods |

### Column Schema

| Column | Type | Description |
|--------|------|-------------|
| periodo | string | Time period (Q3-25 through 2028(E)) |
| variable | string | Projection variable name |
| valor_pct | float | Var% value |
| escenario | string | Always "base" |
| ic90_pp | float | 90% confidence interval (±pp) |
| is_real | int | 0 (all projected) |

### Variables

| Variable | IC 90% (±pp) |
|----------|-------------|
| VAB Informal | 0.8 |
| VAB Sector Informal | 1.0 |
| VAB Otras Modalidades | 0.6 |
| Puestos Remunerados | 0.7 |
| Remuneraciones Nominales | 1.2 |
| Remuneraciones Reales | 1.5 |
| Demanda Vivienda Proxy | 1.8 |

## Section 2: Validation

**Status**: ML-READY | **Quality Score**: 99/100 | **Validated**: 2026-05-11T23:30:00Z

| Check | Result |
|-------|--------|
| Filename convention | PASS — `MEITEF-Proyecciones-Informalidad-2025-2028-macro.csv` follows naming pattern, no forbidden words |
| Type accuracy | PASS — valor_pct and ic90_pp are float64, scenario/string columns are str, is_real is int64 |
| Spot-checks | PASS — All projection series present with 7 variables × 7 periods, IC ranges verified |
| Missing values | 0% NaN across all 6 columns |
| Data leakage | PASS — All 49 rows is_real=0 (projection-only dataset, no mixing with historical data) |
| Model contract | PASS — Provides forward-looking enrichment for macroGDP, macroInflation, populationGrowth proxies |

**Quality Score Breakdown**: completeness 30/30 · type_accuracy 20/20 · record_count 19/20 · no_leakage 15/15 · filename_valid 15/15

**Note**: record_count scored 19/20 because 49 records is adequate but projection-only data limits standalone ML utility; recommended as enrichment supplement to DS1 and DS4.

## Section 3: How to Use

### ML Enrichment Join

This dataset provides **projected macro trends** for forward-looking models. Use as time-series enrichment for forecasting horizons.

**Property Valuation Model**: Map `Remuneraciones Nominales` to `macroInflation` input and `Demanda Vivienda Proxy` to `zoneAppreciation` for Q4-2025 onward forward projections.

**Investment Analysis Model**: Use `VAB Informal` projections as `macroGDP` proxy, combined with `Remuneraciones Reales` as real purchasing power trend.

**Rental Analysis Model**: `Puestos Remunerados` projections map directly to `demand` feature for quarterly forecasts. `Demanda Vivienda Proxy` explicitly models informal housing demand.

### Important Notes

- All values are projections (is_real=0); IC 90% ranges from ±0.6pp to ±1.8pp.
- "Demanda Vivienda Proxy" is an estimated proxy, not a directly observed indicator.
- Remuneraciones Nominales show declining trend (6.9%→4.8%), consistent with inflation normalization.