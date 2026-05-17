# EFIPEM Gasto Economico 2024 — report.md

## 1. Metadata

| Field | Value |
|-------|-------|
| dataset_id | EFIPEM-Gasto-Economico-2024-macro |
| dataset_name | EFIPEM Gasto Economico 2024 |
| source_artifact | EFIPEM-Finanzas-Publicas-Locales-Mexico-2023-2025.html |
| storage_path | /data/shared/EFIPEM-Gasto-Economico-2024-macro/ |
| filename | EFIPEM-Gasto-Economico-2024-macro.csv |
| format | csv |
| records | 5 |
| features | 4 |
| domain | macro-fiscal |
| dataset_type | cross-sectional enrichment (economic spending) |
| target_models | investment-analysis, property-valuation |
| primary_model | null |
| generated_at | 2026-05-11 |
| provinance | INEGI EFIPEM 2024 (observed) |
| monetary_unit | mmp (miles de millones de pesos = billions MXN) |

### Feature Descriptions

| Feature | Type | Description |
|---------|------|-------------|
| clasificacion | string | Economic classification of spending |
| mmp | float | Amount in miles de millones de pesos |
| pct_total | float | % of total national expenditure |
| is_real | int | 1 = observed data |

### Design Notes
- Total national expenditure for 2024 = 14578.5 mmp (from annual_egr)
- Gasto Corriente (36.01%) dominates, used as the `gasto_corriente_pct_proxy` in the state panel
- Gasto de Capital (5.98%) used as `gasto_capital_pct_proxy` in the state panel
- These 5 categories sum to 7289.3 mmp (49.99% of total), the remainder is accounted for in other classifications not separately itemized in the source

## 2. Validation

### 2.1 Filename Validation
- **Filename**: `EFIPEM-Gasto-Economico-2024-macro.csv`
- **Pattern**: `[Content]-[Temporal]-[Target].csv` = `EFIPEM-Gasto-Economico`-`2024`-`macro`
- **Contains rejected words**: None
- **Suffix**: `-macro` (valid for enrichment)
- **Result**: PASS

### 2.2 Model Contract Compliance
- Target models: investment-analysis, property-valuation
- Relevant features: `pct_total` (Gasto Corriente 36.01%, Gasto Capital 5.98%) → `macroInterestRate` context via spending rigidity
- These percentages are used as national proxy values in Dataset 1 (Estados Fiscal Panel)
- No single model fully satisfied (expected for enrichment datasets)
- **Result**: Partial compliance (enrichment-only) — PASS with note

### 2.3 Type Verification
- `clasificacion`: string (5 unique category names) — PASS
- `mmp`: numeric, min=110.0, max=5249.9 — PASS
- `pct_total`: numeric, min=0.75, max=36.01 — PASS
- `is_real`: all values = {1} — PASS
- **Result**: PASS (all types correct)

### 2.4 Data Leakage Check
- All 5 rows are 2024 observed data (is_real=1)
- No future data used as features for past targets
- No temporal leakage (single-year cross-section)
- **Result**: PASS (no leakage)

### 2.5 Consistency Audit
- Spot-check values against source HTML:
  - Gasto Corriente=5249.9 → found in gasto_eco.vals[0] — PASS
  - Gasto de Capital=871.6 → found in gasto_eco.vals[1] — PASS
  - Participaciones=762.8 → found in gasto_eco.vals[2] — PASS
  - pct_total: 5249.9/14578.5*100 = 36.01 — PASS
  - sum of 5 categories = 7289.3 (50% of total) — verified against source
- **Result**: PASS

### 2.6 Missing Value Audit
- No NaN values in any column — PASS
- All 5 rows fully populated — PASS
- **Result**: PASS

### 2.7 Quality Score Calculation
- **completeness (30%)**: 4/4 useful columns = 100% → 30
- **type_accuracy (20%)**: All types correct = 100% → 20
- **record_count (20%)**: 5 records — small for standalone but adequate for proxy derivation → 8
- **no_leakage (15%)**: PASS → 15
- **filename_valid (15%)**: PASS → 15
- **Total**: 30 + 20 + 8 + 15 + 15 = **88**

### 2.8 Spot-Checks Against Source (Hallucination Detection)
1. **Min numeric (mmp=110.0 for Pensiones y Jubilaciones)**: Found in HTML gasto_eco.vals[4] → PASS
2. **Max numeric (mmp=5249.9 for Gasto Corriente)**: Found in HTML gasto_eco.vals[0] → PASS
3. **Column headers**: `clasificacion`, `mmp`, `pct_total`, `is_real` — consistent with source → PASS
4. **Specific target (Gasto de Capital=871.6)**: Found in HTML gasto_eco.vals[1] → PASS
- **Result**: 4/4 PASS

## 3. How to Use

### Enrichment Joins
This dataset provides the **economic classification of spending** that underpins the proxy percentages used in Dataset 1.

**investment-analysis**: The Gasto Corriente / Gasto de Capital ratio (36:6) indicates the structural rigidity of public spending — higher corriente share means less fiscal flexibility, potentially affecting `macroInterestRate` risk premiums.

**property-valuation**: These percentages serve as national defaults for `gasto_corriente_pct_proxy` and `gasto_capital_pct_proxy` when state-level breakdowns are unavailable.

### Important Limitations
- National-level only; applied uniformly across states in Dataset 1 as proxy
- Only 5 of ~8 economic categories are itemized; remaining ~50% of expenditure is not separately classified here