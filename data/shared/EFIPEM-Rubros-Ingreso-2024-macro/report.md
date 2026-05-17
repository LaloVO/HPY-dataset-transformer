# EFIPEM Rubros Ingreso 2024 — report.md

## 1. Metadata

| Field | Value |
|-------|-------|
| dataset_id | EFIPEM-Rubros-Ingreso-2024-macro |
| dataset_name | EFIPEM Rubros Ingreso 2024 |
| source_artifact | EFIPEM-Finanzas-Publicas-Locales-Mexico-2023-2025.html |
| storage_path | /data/shared/EFIPEM-Rubros-Ingreso-2024-macro/ |
| filename | EFIPEM-Rubros-Ingreso-2024-macro.csv |
| format | csv |
| records | 8 |
| features | 4 |
| domain | macro-fiscal |
| dataset_type | cross-sectional enrichment (income composition) |
| target_models | investment-analysis, property-valuation |
| primary_model | null |
| generated_at | 2026-05-11 |
| provinance | INEGI EFIPEM 2024 (observed) |
| monetary_unit | mmp (miles de millones de pesos = billions MXN) |

### Feature Descriptions

| Feature | Type | Description |
|---------|------|-------------|
| rubro | string | Income category name |
| mmp | float | Amount in miles de millones de pesos |
| pct_total | float | % of total national income |
| is_real | int | 1 = observed data |

### Design Notes
- Total national income for 2024 = 7893.0 mmp (from annual_ing)
- Participaciones (federal transfers) dominate at 76.51%, confirming high federal fiscal dependency
- pct_total computed as rubro_mmp / total_ing_2024 * 100

## 2. Validation

### 2.1 Filename Validation
- **Filename**: `EFIPEM-Rubros-Ingreso-2024-macro.csv`
- **Pattern**: `[Content]-[Temporal]-[Target].csv` = `EFIPEM-Rubros-Ingreso`-`2024`-`macro`
- **Contains rejected words**: None
- **Suffix**: `-macro` (valid for enrichment)
- **Result**: PASS

### 2.2 Model Contract Compliance
- Target models: investment-analysis, property-valuation
- Relevant features: `pct_total` (Participaciones dominance) → `propertyTaxRate` context; `mmp` (Impuestos) → fiscal autonomy signal
- No single model fully satisfied (expected for enrichment datasets)
- **Result**: Partial compliance (enrichment-only) — PASS with note

### 2.3 Type Verification
- `rubro`: string (8 unique category names) — PASS
- `mmp`: numeric, min=64.9, max=6038.2 — PASS
- `pct_total`: numeric, min=0.82, max=76.51 — PASS
- `is_real`: all values = {1} — PASS
- **Result**: PASS (all types correct)

### 2.4 Data Leakage Check
- All 8 rows are 2024 observed data (is_real=1)
- No future data used as features for past targets
- No temporal leakage (single-year cross-section)
- **Result**: PASS (no leakage)

### 2.5 Consistency Audit
- Spot-check values against source HTML:
  - Participaciones=6038.2 → found in rubros_ing.vals[0] — PASS
  - Impuestos=751.9 → found in rubros_ing.vals[1] — PASS
  - Total sum=7893.1 (7893.0 in spec) — PASS (rounding)
  - pct_total=76.51 for Participaciones = 6038.2/7893.1*100 ≈ 76.51 — PASS
- **Result**: PASS

### 2.6 Missing Value Audit
- No NaN values in any column — PASS
- All 8 rows fully populated — PASS
- **Result**: PASS

### 2.7 Quality Score Calculation
- **completeness (30%)**: 4/4 useful columns = 100% → 30
- **type_accuracy (20%)**: All types correct = 100% → 20
- **record_count (20%)**: 8 records — adequate for categorical enrichment but below ML minimum → 10
- **no_leakage (15%)**: PASS → 15
- **filename_valid (15%)**: PASS → 15
- **Total**: 30 + 20 + 10 + 15 + 15 = **90**

### 2.8 Spot-Checks Against Source (Hallucination Detection)
1. **Min numeric (mmp=64.9 for Otros)**: Found in HTML rubros_ing.vals[7] → PASS
2. **Max numeric (mmp=6038.2 for Participaciones)**: Found in HTML rubros_ing.vals[0] → PASS
3. **Column headers**: `rubro`, `mmp`, `pct_total`, `is_real` — consistent with source → PASS
4. **Specific target (Impuestos=751.9)**: Found in HTML rubros_ing.vals[1] → PASS
- **Result**: 4/4 PASS

## 3. How to Use

### Enrichment Joins
This dataset provides **income composition** for understanding fiscal structure.

**investment-analysis**: The dominance of Participaciones (76.5%) validates `propertyTaxRate` as a critical feature — states with high federal dependency have different tax risk profiles.

**property-valuation**: Impuestos (9.53%) and Derechos (3.82%) represent autonomous income sources; higher proportions correlate with stronger local fiscal capacity.

### Important Limitations
- National aggregate only; state-level income breakdown not available in this artifact
- Only 2024 data point; no temporal dimension