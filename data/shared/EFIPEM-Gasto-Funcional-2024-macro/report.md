# EFIPEM Gasto Funcional 2024 — report.md

## 1. Metadata

| Field | Value |
|-------|-------|
| dataset_id | EFIPEM-Gasto-Funcional-2024-macro |
| dataset_name | EFIPEM Gasto Funcional 2024 |
| source_artifact | EFIPEM-Finanzas-Publicas-Locales-Mexico-2023-2025.html |
| storage_path | /data/shared/EFIPEM-Gasto-Funcional-2024-macro/ |
| filename | EFIPEM-Gasto-Funcional-2024-macro.csv |
| format | csv |
| records | 12 |
| features | 4 |
| domain | macro-fiscal |
| dataset_type | cross-sectional enrichment (functional spending) |
| target_models | investment-analysis, property-valuation |
| primary_model | null |
| generated_at | 2026-05-11 |
| provinance | INEGI EFIPEM 2024 (observed) |
| monetary_unit | mmp (miles de millones de pesos = billions MXN) |

### Feature Descriptions

| Feature | Type | Description |
|---------|------|-------------|
| funcion | string | Functional spending category |
| mmp | float | Amount in miles de millones de pesos |
| pct_total | float | % of total national expenditure |
| is_real | int | 1 = observed data |

### Design Notes
- Total national expenditure for 2024 = 14578.5 mmp (from annual_egr)
- Vivienda (Housing) at 1.82% is the smallest functional category, directly relevant to property models
- Des. Social + Educación dominate at 42.17% combined

## 2. Validation

### 2.1 Filename Validation
- **Filename**: `EFIPEM-Gasto-Funcional-2024-macro.csv`
- **Pattern**: `[Content]-[Temporal]-[Target].csv` = `EFIPEM-Gasto-Funcional`-`2024`-`macro`
- **Contains rejected words**: None
- **Suffix**: `-macro` (valid for enrichment)
- **Result**: PASS

### 2.2 Model Contract Compliance
- Target models: investment-analysis, property-valuation
- Relevant features: `pct_total` (Vivienda share 1.82%) → `zoneAppreciation` and `marketDemand` context
- No single model fully satisfied (expected for enrichment datasets)
- **Result**: Partial compliance (enrichment-only) — PASS with note

### 2.3 Type Verification
- `funcion`: string (12 unique category names) — PASS
- `mmp`: numeric, min=265.1, max=3745.5 — PASS
- `pct_total`: numeric, min=1.82, max=25.70 — PASS
- `is_real`: all values = {1} — PASS
- **Result**: PASS (all types correct)

### 2.4 Data Leakage Check
- All 12 rows are 2024 observed data (is_real=1)
- No future data used as features for past targets
- No temporal leakage (single-year cross-section)
- **Result**: PASS (no leakage)

### 2.5 Consistency Audit
- Spot-check values against source HTML:
  - Des. Social=3745.5 → found in gasto_func.vals[0] — PASS
  - Vivienda=265.1 → found in gasto_func.vals[11] — PASS
  - Educación=2400.5 → found in gasto_func.vals[2] — PASS
  - Sum of all vals = 14580.1 ≈ 14578.5 (annual_egr total) — PASS (rounding)
- **Result**: PASS

### 2.6 Missing Value Audit
- No NaN values in any column — PASS
- All 12 rows fully populated — PASS
- **Result**: PASS

### 2.7 Quality Score Calculation
- **completeness (30%)**: 4/4 useful columns = 100% → 30
- **type_accuracy (20%)**: All types correct = 100% → 20
- **record_count (20%)**: 12 functional categories — adequate for categorical enrichment → 14
- **no_leakage (15%)**: PASS → 15
- **filename_valid (15%)**: PASS → 15
- **Total**: 30 + 20 + 14 + 15 + 15 = **94**

### 2.8 Spot-Checks Against Source (Hallucination Detection)
1. **Min numeric (mmp=265.1 for Vivienda)**: Found in HTML gasto_func.vals[11] → PASS
2. **Max numeric (mmp=3745.5 for Des. Social)**: Found in HTML gasto_func.vals[0] → PASS
3. **Column headers**: `funcion`, `mmp`, `pct_total`, `is_real` — consistent with source → PASS
4. **Specific target (Educación=2400.5)**: Found in HTML gasto_func.vals[2] → PASS
- **Result**: 4/4 PASS

## 3. How to Use

### Enrichment Joins
This dataset provides **spending composition** by government function.

**investment-analysis**: The Vivienda (1.82%) and Des. Económico (2.72%) shares indicate public investment levels in housing and economic development — relevant for `zoneAppreciation` and `marketDemand` features.

**property-valuation**: Government spending priorities (Des. Social, Educación, Salud) inform `avgIncomeZone` and quality-of-life indicators.

### Important Limitations
- National aggregate only; no state-level functional spending breakdown
- Only 2024 snapshot; no temporal dimension in this artifact