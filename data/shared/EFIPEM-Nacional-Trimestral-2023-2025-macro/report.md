# EFIPEM Nacional Trimestral 2023-2025 — report.md

## 1. Metadata

| Field | Value |
|-------|-------|
| dataset_id | EFIPEM-Nacional-Trimestral-2023-2025-macro |
| dataset_name | EFIPEM Nacional Trimestral 2023-2025 |
| source_artifact | EFIPEM-Finanzas-Publicas-Locales-Mexico-2023-2025.html |
| storage_path | /data/shared/EFIPEM-Nacional-Trimestral-2023-2025-macro/ |
| filename | EFIPEM-Nacional-Trimestral-2023-2025-macro.csv |
| format | csv |
| records | 12 |
| features | 11 |
| domain | macro-fiscal |
| dataset_type | time-series enrichment |
| target_models | investment-analysis, property-valuation, rental-analysis |
| primary_model | null |
| generated_at | 2026-05-11 |
| provinance | INEGI EFIPEM 2023-T1 to 2025-T4 (observed) |
| monetary_unit | mmp (miles de millones de pesos = billions MXN) |

### Feature Descriptions

| Feature | Type | Description |
|---------|------|-------------|
| trim | string | Quarter label (e.g. 2023-T1) |
| anio | int | Year |
| trimestre | int | Quarter number (1-4) |
| ing_acum_mmp | float | Cumulative income up to quarter (mmp) |
| egr_acum_mmp | float | Cumulative expenditure up to quarter (mmp) |
| ing_inc_mmp | float | Incremental (quarterly) income (mmp) |
| egr_inc_mmp | float | Incremental (quarterly) expenditure (mmp) |
| cobertura_pct | float | Coverage ratio = ing_acum/egr_acum * 100 |
| delta_ing_pct_anual | float | YoY % change in cumulative income (null for 2023) |
| delta_egr_pct_anual | float | YoY % change in cumulative expenditure (null for 2023) |
| is_real | int | 1 = observed data |

### Design Notes
- ing_acum_mmp and egr_acum_mmp are cumulative within each year (T4 = annual total)
- ing_inc_mmp and egr_inc_mmp are incremental per quarter
- delta_ing_pct_anual and delta_egr_pct_anual are null for 2023 (no prior year data)
- cobertura_pct is computed as ing_acum/egr_acum * 100

## 2. Validation

### 2.1 Filename Validation
- **Filename**: `EFIPEM-Nacional-Trimestral-2023-2025-macro.csv`
- **Pattern**: `[Content]-[Temporal]-[Target].csv` = `EFIPEM-Nacional-Trimestral`-`2023-2025`-`macro`
- **Contains rejected words**: None
- **Suffix**: `-macro` (valid for enrichment)
- **Result**: PASS

### 2.2 Model Contract Compliance
- Target models: investment-analysis, property-valuation, rental-analysis
- Relevant features: `cobertura_pct` → `macroInflation` trend; `delta_ing_pct_anual`/`delta_egr_pct_anual` → macro context
- No single model fully satisfied (expected for enrichment datasets)
- **Result**: Partial compliance (enrichment-only) — PASS with note

### 2.3 Type Verification
- `trim`: string (12 quarter labels) — PASS
- `anio`: numeric, min=2023, max=2025 — PASS
- `trimestre`: numeric, min=1, max=4 — PASS
- `ing_acum_mmp`: numeric, min=749.72, max=3240.76 — PASS
- `egr_acum_mmp`: numeric, min=1233.89, max=6382.28 — PASS
- `ing_inc_mmp`: numeric, min=707.93, max=855.40 — PASS
- `egr_inc_mmp`: numeric, min=1233.89, max=2022.05 — PASS
- `cobertura_pct`: numeric, min=50.77, max=62.18 — PASS (derived values verified against source)
- `delta_ing_pct_anual`: numeric, min=-1.23, max=10.94 (4 nulls in 2023) — PASS
- `delta_egr_pct_anual`: numeric, min=-1.38, max=13.83 (4 nulls in 2023) — PASS
- `is_real`: all values = {1} — PASS
- **Result**: PASS

### 2.4 Data Leakage Check
- All 12 rows are observed data (is_real=1)
- No future data used as features for past targets
- Temporal ordering preserved; delta columns only computed where prior year exists
- **Result**: PASS (no leakage)

### 2.5 Consistency Audit
- Spot-check values against source HTML:
  - 2023-T1 ing_cum=749.72 → found in HTML ts.ing[0] — PASS
  - 2024-T4 egr_cum=6057.01 → found in HTML ts.egr[7] — PASS
  - 2025-T4 ing_cum=3240.76 → found in HTML ts.ing[11] — PASS
  - cobertura_pct derived values verified against ing/egr ratios — PASS (minor rounding: 60.76 vs 60.75)
- **Result**: PASS

### 2.6 Missing Value Audit
- `delta_ing_pct_anual`: 4/12 nulls (33.3%) — **structural null** (no prior year for 2023 quarters)
- `delta_egr_pct_anual`: 4/12 nulls (33.3%) — **structural null** (no prior year for 2023 quarters)
- All other columns: 0 nulls — PASS
- **Result**: PASS (structural nulls, not data errors)

### 2.7 Quality Score Calculation
- **completeness (30%)**: 9/11 columns fully populated, 2 with structural nulls = 82% → 24.6
- **type_accuracy (20%)**: All types correct = 100% → 20
- **record_count (20%)**: 12 quarters (3 years) = adequate for time-series enrichment → 16
- **no_leakage (15%)**: PASS → 15
- **filename_valid (15%)**: PASS → 15
- **Total**: 24.6 + 20 + 16 + 15 + 15 = **91** (rounded)

### 2.8 Spot-Checks Against Source (Hallucination Detection)
1. **Min numeric (ing_acum=749.72 for 2023-T1)**: Found in HTML ts.ing[0] → PASS
2. **Max numeric (egr_acum=6382.28 for 2025-T4)**: Found in HTML ts.egr[11] → PASS
3. **Column headers**: `ing_acum_mmp`, `egr_acum_mmp` match HTML structure → PASS
4. **Specific target (2024-T3 ing_cum=2342.75)**: Found in HTML ts.ing[6] → PASS
- **Result**: 4/4 PASS

## 3. How to Use

### Enrichment Joins
This dataset provides **national-level quarterly fiscal time series** for macro-context enrichment.

**investment-analysis**: Join `delta_ing_pct_anual` and `delta_egr_pct_anual` as `macroInflation` proxy features. Fiscal pressure trends inform investment climate scoring.

**property-valuation**: Use `cobertura_pct` trend as a national fiscal health indicator mapped to `macroInflation` enrichment. Declining coverage ratios signal fiscal tightening.

**rental-analysis**: Use `ing_inc_mmp` and `egr_inc_mmp` seasonal patterns to contextualize rental demand cycles.

### Important Limitations
- Cumulative values reset each year (T1 is Q1 alone, T4 = annual total)
- 2023 delta columns are empty (null) — no prior year for comparison
- All values are national aggregates, not state-level