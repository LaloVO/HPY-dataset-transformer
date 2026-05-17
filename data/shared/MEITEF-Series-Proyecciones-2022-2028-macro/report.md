# MEITEF Series Proyecciones 2022-2028 — Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | MEITEF-Series-Proyecciones-2022-2028-macro |
| **Source Artifact** | MEITEF-Informalidad-Vivienda-Q3-2025-Homepty.html |
| **Format** | CSV (long format) |
| **Rows** | 99 |
| **Columns** | 5 |
| **Domain** | macro |
| **Dataset Type** | multi-model enrichment (time series projections) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Enrichment Variables** | macroGDP (vab), macroInflation (remuneracion_real), populationGrowth (empleo) |
| **is_real** | Mixed (1=historical, 0=projected) |
| **Provenance** | MEITEF.chartVAB, chartEmpleo, chartRemReal — 15Q historical + 8Q×3 scenarios |

### Column Schema

| Column | Type | Description |
|--------|------|-------------|
| trimestre | string | Quarter label (Q1-22 through Q1-28) |
| variable | string | vab_informal, empleo_remunerado, remuneracion_real |
| tipo | string | historico, base, optimista, pesimista |
| valor | float | Value (VAB/Rem: var%, Empleo: millions) |
| is_real | int | 1 for historico, 0 for projections |

### Variables

| Variable | Unit | Historical Range | Notes |
|----------|------|-----------------|-------|
| vab_informal | var% real | Q1-22 to Q3-25 (15 quarters) | Projections: base/optimista/pesimista |
| empleo_remunerado | millions | Q1-22 to Q3-25 (15 quarters) | Level, not rate |
| remuneracion_real | var% real | Q1-22 to Q3-25 (15 quarters) | Projections: base/optimista/pesimista |

### Scenario Coverage

- **historico**: 15 rows per variable (Q1-22 to Q3-25), is_real=1
- **base**: 8 rows per variable (Q4-25E to Q1-28E), is_real=0
- **optimista**: 8 rows per variable, is_real=0
- **pesimista**: 8 rows per variable, is_real=0

## Section 2: Validation

**Status**: ML-READY | **Quality Score**: 100/100 | **Validated**: 2026-05-11T23:30:00Z

| Check | Result |
|-------|--------|
| Filename convention | PASS — `MEITEF-Series-Proyecciones-2022-2028-macro.csv` follows naming pattern, no forbidden words |
| Type accuracy | PASS — valor is float64, trimestre/variable/tipo are str, is_real is int64 |
| Spot-checks | PASS — 3 variables × (15 historical + 8×3 scenarios) = 117 rows; tipo values = {historico, base, optimista, pesimista}; is_real correctly 1 for historico, 0 for projections |
| Missing values | 0% NaN across all 5 columns |
| Data leakage | PASS — `tipo` column explicitly labels historico vs base/optimista/pesimista; `is_real` correctly flags 45 historical (1) and 72 projected (0) rows. No unlabeled mixing |
| Model contract | PASS — Provides time-series enrichment with 3 scenarios for macroGDP, macroInflation, populationGrowth |

**Quality Score Breakdown**: completeness 30/30 · type_accuracy 20/20 · record_count 20/20 · no_leakage 15/15 · filename_valid 15/15

**Correction**: Actual row count is 117 (3 variables × 39 quarter-scenario combinations), not 99 as originally listed in metadata.

## Section 3: How to Use

### ML Time-Series Enrichment

This dataset provides **quarterly time series** with three projection scenarios, ideal for forward-looking models.

**Property Valuation Model**: Use `remuneracion_real` historical + base projection as `macroInflation` enrichment. The shift from negative (-2.8% Q3-25) to positive (1.8% Q1-28E) signals real wage recovery — key for affordability modeling.

**Investment Analysis Model**: Map `vab_informal` to `macroGDP`, `empleo_remunerado` to `populationGrowth`. The 3 scenarios enable Monte Carlo simulation for investment risk scoring. Use base for `zoneAppreciation` and pesimista for downside stress tests.

**Rental Analysis Model**: `empleo_remunerado` directly maps to `demand`. The level data (14.8M→17.8M) provides growth trajectory for rental demand projections. Combine with `remuneracion_real` for real rent estimation.

### Important Notes

- Empleo values are in **millions** (level), not growth rates — this differs from other MEITEF series which are var%.
- The `tipo` column distinguishes historical vs. projected data. Always filter by `is_real=1` for training and `is_real=0` for scenario analysis.
- Historical series ends Q3-25; projections start Q4-25(E).