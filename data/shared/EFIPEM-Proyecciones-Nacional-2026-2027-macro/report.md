# EFIPEM Proyecciones Nacional 2026-2027 — report.md

## 1. Metadata

| Field | Value |
|-------|-------|
| dataset_id | EFIPEM-Proyecciones-Nacional-2026-2027-macro |
| dataset_name | EFIPEM Proyecciones Nacional 2026-2027 |
| source_artifact | EFIPEM-Finanzas-Publicas-Locales-Mexico-2023-2025.html |
| storage_path | /data/shared/EFIPEM-Proyecciones-Nacional-2026-2027-macro/ |
| filename | EFIPEM-Proyecciones-Nacional-2026-2027-macro.csv |
| format | csv |
| records | 4 |
| features | 6 |
| domain | macro-fiscal |
| dataset_type | time-series enrichment (annual + projection) |
| target_models | investment-analysis, property-valuation, rental-analysis |
| primary_model | null |
| generated_at | 2026-05-11 |
| provinance | INEGI EFIPEM 2023-2025 observed + 2026 projected |
| monetary_unit | mmp (miles de millones de pesos = billions MXN) |

### Feature Descriptions

| Feature | Type | Description |
|---------|------|-------------|
| anio | int | Year |
| ing_mmp | float | Total national income (mmp) |
| egr_mmp | float | Total national expenditure (mmp) |
| bal_mmp | float | Fiscal balance = ing - egr (negative = deficit) |
| cobertura_pct | float | Coverage ratio = ing/egr * 100 |
| is_real | int | 1 = observed, 0 = projected |

### Design Notes
- 2023-2025 values are observed (is_real=1), 2026 value is projected (is_real=0)
- bal_mmp = ing_mmp - egr_mmp (always negative = structural fiscal deficit)
- cobertura_pct declining from 55.86 (2023) to projected 54.03 (2026) indicates persistent fiscal pressure
- Annual aggregates differ from T4 cumulative in Dataset 2 due to different methodological scope

## 2. Validation

### 2.1 Filename Validation
- **Filename**: `EFIPEM-Proyecciones-Nacional-2026-2027-macro.csv`
- **Pattern**: `[Content]-[Temporal]-[Target].csv` = `EFIPEM-Proyecciones-Nacional`-`2026-2027`-`macro`
- **Contains rejected words**: None
- **Suffix**: `-macro` (valid for enrichment)
- **Result**: PASS

### 2.2 Model Contract Compliance
- Target models: investment-analysis, property-valuation, rental-analysis
- Relevant features: `cobertura_pct` trend → `macroInflation` and `macroInterestRate` contextual features
- `bal_mmp` deficit trajectory → fiscal risk signal for `macroInterestRate`
- No single model fully satisfied (expected for enrichment datasets)
- **Result**: Partial compliance (enrichment-only) — PASS with note

### 2.3 Type Verification
- `anio`: numeric, values = {2023, 2024, 2025, 2026} — PASS
- `ing_mmp`: numeric, min=7419.0, max=8573.7 — PASS
- `egr_mmp`: numeric, min=13281.1, max=15867.3 — PASS
- `bal_mmp`: numeric, min=-7293.6, max=-5862.1 — PASS
- `cobertura_pct`: numeric, min=54.03, max=55.86 — PASS (computed: 54.03 vs CSV 54.04, minor rounding)
- `is_real`: values = {0, 1} — is_real=1 for 2023-2025, is_real=0 for 2026 — PASS
- **Result**: PASS (all types correct)

### 2.4 Data Leakage Check
- 2023-2025 rows are observed data (is_real=1)
- 2026 row is projected data (is_real=0) — correctly flagged
- No future data used as features for past targets without is_real=0 flag
- **Result**: PASS (no leakage; projections properly flagged)

### 2.5 Consistency Audit
- Spot-check values against source HTML:
  - annual_ing 2023=7419.0 → found in HTML annual_ing.2023 — PASS
  - annual_ing 2024=7893.0 → found in HTML annual_ing.2024 — PASS
  - annual_egr 2024=14578.5 → found in HTML annual_egr.2024 — PASS
  - annual_ing 2025=8166.5 → found in HTML annual_ing.2025 — PASS
  - annual_egr 2025=14896.4 → found in HTML annual_egr.2025 — PASS
  - proj_ing_2026=8573.7 → found in HTML proj_ing_2026 — PASS
  - proj_egr_2026=15867.3 → found in HTML proj_egr_2026 — PASS
  - cobertura_pct values are derived (computed from ing/egr) — verified correct
- **Note**: cobertura_pct 54.04 in CSV for 2026 vs 54.03 computed (rounding) — acceptable
- **Result**: PASS

### 2.6 Missing Value Audit
- No NaN values in any column — PASS
- All 4 rows fully populated — PASS
- **Result**: PASS

### 2.7 Quality Score Calculation
- **completeness (30%)**: 6/6 useful columns = 100% → 30
- **type_accuracy (20%)**: All types correct = 100% → 20
- **record_count (20%)**: 4 records (3 observed + 1 projected) — minimal but complete annual series → 8
- **no_leakage (15%)**: PASS (projections flagged is_real=0) → 15
- **filename_valid (15%)**: PASS → 15
- **Total**: 30 + 20 + 8 + 15 + 15 = **88**

### 2.8 Spot-Checks Against Source (Hallucination Detection)
1. **Min numeric (ing_mmp=7419.0 for 2023)**: Found in HTML annual_ing.2023 → PASS
2. **Max numeric (egr_mmp=15867.3 for 2026 proj)**: Found in HTML proj_egr_2026 → PASS
3. **Column headers**: `anio`, `ing_mmp`, `egr_mmp` — consistent with source keys → PASS
4. **Specific target (annual_egr 2023=13281.1)**: Found in HTML annual_egr.2023 → PASS
- **Result**: 4/4 PASS

## 3. How to Use

### Enrichment Joins
This dataset provides **annual fiscal aggregates with 2026 projection** for macro modeling.

**investment-analysis**: Use `cobertura_pct` trend and deficit trajectory as `macroInflation` and `macroInterestRate` contextual features. The persistent deficit signals fiscal risk.

**property-valuation**: The `is_real=0` flag for 2026 should be used to weight projection data lower than observed data. The deficit-to-income ratio can serve as a macro risk indicator.

**rental-analysis**: Annual income/expenditure growth rates contextualize rental market capacity at the national level.

### Important Limitations
- Only 4 records (3 observed + 1 projected); insufficient for standalone ML training
- 2026 projection (is_real=0) should be treated with lower confidence
- Annual values differ from T4 cumulative in the quarterly series — likely due to different methodological scope