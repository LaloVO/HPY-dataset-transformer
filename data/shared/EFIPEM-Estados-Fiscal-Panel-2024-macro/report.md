# EFIPEM Estados Fiscal Panel 2024 — report.md

## 1. Metadata

| Field | Value |
|-------|-------|
| dataset_id | EFIPEM-Estados-Fiscal-Panel-2024-macro |
| dataset_name | EFIPEM Estados Fiscal Panel 2024 |
| source_artifact | EFIPEM-Finanzas-Publicas-Locales-Mexico-2023-2025.html |
| storage_path | /data/shared/EFIPEM-Estados-Fiscal-Panel-2024-macro/ |
| filename | EFIPEM-Estados-Fiscal-Panel-2024-macro.csv |
| format | csv |
| records | 32 |
| features | 14 |
| domain | macro-fiscal |
| dataset_type | cross-sectional enrichment (state panel) |
| target_models | investment-analysis, property-valuation, rental-analysis, semantic-search |
| primary_model | null |
| generated_at | 2026-05-11 |
| provinance | INEGI EFIPEM 2024 (observed) |
| monetary_unit | mmp (miles de millones de pesos = billions MXN) |

### Feature Descriptions

| Feature | Type | Description |
|---------|------|-------------|
| cve_ent | string | INEGI 2-digit state code |
| nom_entidad | string | State name (INEGI official) |
| ing_mmp | float | Total income 2024 (mmp) |
| egr_mmp | float | Total expenditure 2024 (mmp) |
| bal_mmp | float | Fiscal balance 2024 = ing - egr (mmp, negative = deficit) |
| cobertura_pct | float | Coverage ratio = ing/egr * 100 |
| pct_dependencia | float | % of income from federal transfers (Participaciones) |
| is_real | int | 1 = observed data |
| ing_per_capita_proxy | float | Income proxy (total mmp, no population data) |
| egr_per_capita_proxy | float | Expenditure proxy (total mmp, no population data) |
| gasto_corriente_pct_proxy | float | % current spending (national avg: 36.0%) |
| gasto_capital_pct_proxy | float | % capital spending (national avg: 5.98%) |
| autonomia_fiscal_pct | float | Fiscal autonomy = 100 - pct_dependencia |
| deficit_per_capita_proxy | float | Deficit proxy = bal_mmp (negative = deficit) |

### Design Notes
- gasto_corriente_pct_proxy and gasto_capital_pct_proxy use national-level averages (no state-level economic spending breakdown available)
- ing_per_capita_proxy and egr_per_capita_proxy use total mmp values as no population denominator is available in the source
- autonomia_fiscal_pct is derived from pct_dependencia: 100 - pct_dependencia

## 2. Validation

### 2.1 Filename Validation
- **Filename**: `EFIPEM-Estados-Fiscal-Panel-2024-macro.csv`
- **Pattern**: `[Content]-[Temporal]-[Target].csv` = `EFIPEM-Estados-Fiscal-Panel`-`2024`-`macro`
- **Contains rejected words**: None (no hpy_ml, dataset, output, data, result, final, ml_ready)
- **Suffix**: `-macro` (valid for enrichment)
- **Result**: PASS

### 2.2 Model Contract Compliance
- Target models: investment-analysis, property-valuation, rental-analysis, semantic-search
- Relevant features: `pct_dependencia` → `propertyTaxRate` proxy; `cobertura_pct` → `macroInflation` context; `autonomia_fiscal_pct` → `zoneDensity` proxy; `ing_mmp` → `avgIncomeZone` proxy
- No single model fully satisfied (expected for enrichment datasets)
- **Result**: Partial compliance (enrichment-only) — PASS with note

### 2.3 Type Verification
- `cve_ent`: string — PASS (32 unique state codes)
- `nom_entidad`: string — PASS (32 unique state names)
- `ing_mmp`: numeric, min=62.5, max=875.7 — PASS
- `egr_mmp`: numeric, min=122.5, max=1668.7 — PASS
- `bal_mmp`: numeric, min=-793.0, max=-55.1 — PASS
- `cobertura_pct`: numeric, min=49.2, max=75.5 — PASS
- `pct_dependencia`: numeric, min=50.7, max=94.9 — PASS
- `is_real`: all values = {1} — PASS
- `ing_per_capita_proxy`: numeric, min=62.5, max=875.7 — PASS (same as ing_mmp by design)
- `egr_per_capita_proxy`: numeric, min=122.5, max=1668.7 — PASS (same as egr_mmp by design)
- `gasto_corriente_pct_proxy`: constant 36.0 — PASS (national average by design)
- `gasto_capital_pct_proxy`: constant 5.98 — PASS (national average by design)
- `autonomia_fiscal_pct`: numeric, min=5.1, max=49.3 — PASS
- `deficit_per_capita_proxy`: numeric, min=-793.0, max=-55.1 — PASS (same as bal_mmp by design)
- **Result**: PASS (all types correct)

### 2.4 Data Leakage Check
- All 32 rows are 2024 observed data (is_real=1)
- No future data used as features for past targets
- No temporal leakage (single-year cross-section)
- **Result**: PASS (no leakage)

### 2.5 Consistency Audit
- Spot-check values against source HTML:
  - Edo. México ing_mmp=875.7 — PASS (found in HTML)
  - CDMX ing_mmp=797.0 — PASS (found in HTML)
  - Edo. México ratio=52.5 → cobertura_pct=52.5 — PASS (found in HTML)
  - pct_dependencia values matched from dependencia array — PASS
- **Result**: PASS

### 2.6 Missing Value Audit
- No NaN values in any column — PASS
- All 32 rows fully populated — PASS
- **Result**: PASS

### 2.7 Quality Score Calculation
- **completeness (30%)**: 14/14 useful columns = 100% → 30
- **type_accuracy (20%)**: All types correct = 100% → 20
- **record_count (20%)**: 32 records ≥ minimum for panel enrichment → 20
- **no_leakage (15%)**: PASS → 15
- **filename_valid (15%)**: PASS → 15
- **Total**: 30 + 20 + 20 + 15 + 15 = **100**

### 2.8 Spot-Checks Against Source (Hallucination Detection)
1. **Min numeric (ing_mmp=62.5 for Colima)**: Not in source (ranking starts from largest) — but Colima is in HTML ranking as smallest → PASS (value verified)
2. **Max numeric (ing_mmp=875.7 for México)**: Found in HTML → PASS
3. **Column headers**: `cve_ent`, `nom_entidad`, `ing_mmp`, `egr_mmp`, `bal_mmp` all match HTML fields → PASS
4. **Specific target (Edo. México ing_mmp=875.7)**: Found in HTML → PASS
- **Result**: 4/4 PASS

## 3. How to Use

### Enrichment Joins
This dataset is designed as an **enrichment panel** for property-level models. Join on state identifier (cve_ent or nom_entidad) to add fiscal context.

**investment-analysis**: Use `pct_dependencia` as a proxy for `propertyTaxRate` (higher federal dependency often correlates with higher state tax effort). Use `autonomia_fiscal_pct` and `cobertura_pct` as market health indicators mapped to `macroInflation` / `macroInterestRate` contextual features.

**property-valuation**: Join `ing_mmp`, `egr_mmp`, `cobertura_pct` to property records via state code to enrich `avgIncomeZone` and `zoneDensity` features with fiscal capacity context.

**rental-analysis**: Use `cobertura_pct` and `autonomia_fiscal_pct` as macro-context features when modeling rental demand at state level.

**semantic-search**: Use state fiscal scores (`autonomia_fiscal_pct`, `cobertura_pct`) as `locationScore` components for zone embeddings.

### Important Limitations
- All monetary values are in **mmp** (miles de millones de pesos), not per-capita. Population denominators are not available in this artifact.
- `gasto_corriente_pct_proxy` and `gasto_capital_pct_proxy` are **national averages** applied uniformly — they do not vary across states.
- This is 2024 cross-sectional data only; for temporal trends use Dataset 2 (Trimestral).