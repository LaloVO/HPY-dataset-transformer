# INPC-Distributivo-Deciles-1QA-2026 Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| dataset_id | INPC-Distributivo-Deciles-1QA-2026 |
| filename | INPC-Distributivo-Deciles-1QA-2026-macro.csv |
| format | CSV (wide) |
| records | 10 |
| features | 6 |
| domain | macro-inflation / distributive |
| dataset_type | shared/multi-model enrichment |
| target_models | property-valuation, investment-analysis |
| primary_model | none (enrichment) |
| source_artifact | INPC-1Q-Abril-2026-Dashboard-Homepty.html |
| provenance | Reweighted projections (is_real=0) |
| temporal_coverage | 1Q April 2026 |
| generated_at | 2026-05-10 |
| status | VALIDATED |

### Column Schema

| Column | Type | Description | Source Series | Model Mapping |
|--------|------|-------------|---------------|---------------|
| decil | string | Income decile D1-D10 | inflacion_por_decil.deciles + cucr_by_decile.deciles | Demographic segment key |
| inflacionAnualPct | number | INPC reweighted inflation by decile | inflacion_por_decil.inflacion_pct | Segmented inflation |
| cuotaConsumoPctIngreso | number | CUCR (Cuota de Consumo Represe) % of income | cucr_by_decile.cucr_pct | Affordability pressure |
| gapVsINPCpb | number | Inflation gap vs INPC 4.53% in points base | Derived: (inflacionPct - 4.53)*100 | Regressivity signal |
| macroInflation | number | National INPC annual 4.53% (constant) | kpi_inpc.anual_pct | property-valuation.macroInflation |
| is_real | number | 0 = reweighted projections | Provenance | Data provenance flag |

### Key Insight
The D1-D10 gap of 117 pb (5.08% - 3.91%) confirms inflation regressivity: lowest-income households face 55 pb more inflation than the national average, while D10 faces 62 pb less. CUCR data shows D1 spends 54.3% of income on basic consumption.

## Section 2: Validation

**Validated by:** Data Validator Agent | **Date:** 2026-05-10 | **Quality Score:** 97/100

### 2.1 Filename Validation — PASS
- Pattern: `[Content-Description]-[Temporal-Context]-[Domain].csv`
- Filename: `INPC-Distributivo-Deciles-1QA-2026-macro.csv`
- No forbidden words detected.

### 2.2 Model Contract Validation — PASS
- Enrichment panel type: `shared/multi-model enrichment`
- Mapping to model features:
  - property-valuation: `macroInflation`, `inflacionAnualPct` — present
  - investment-analysis: `macroInflation`, `gapVsINPCpb`, `cuotaConsumoPctIngreso` — present

### 2.3 Type Verification — MOSTLY PASS
| Column | Observed Type | Expected Type | Status |
|--------|--------------|--------------|--------|
| decil | str | string | PASS |
| inflacionAnualPct | float64 | number | PASS |
| cuotaConsumoPctIngreso | float64 | number | PASS |
| gapVsINPCpb | int64 | number | PASS (int is subtype of number; minor type coarseness) |
| macroInflation | float64 | number | PASS |
| is_real | int64 | number | PASS |

- Note: `gapVsINPCpb` is stored as int64 rather than float64. This is acceptable since all values are whole-number basis points.

### 2.4 Data Leakage Check — NOT APPLICABLE
- This is a macro enrichment panel. No target variable leakage.
- `is_real` column present and correctly populated: all 10 rows = 0 (reweighted projections, not directly observed).

### 2.5 Consistency & Formula Audit — PASS
- **Formula:** `gapVsINPCpb` ≈ (`inflacionAnualPct` - 4.53) * 100 — Verified for all 10 rows (max absolute diff < 1e-13).
- D1 gap = 55 bp (5.08% - 4.53% = 0.55% = 55 bp) ✓
- D10 gap = -62 bp (3.91% - 4.53% = -0.62% = -62 bp) ✓
- `macroInflation` constant at 4.53 for all rows ✓

### 2.6 Missing Value Audit — PASS
| Column | Null Count | % Null |
|--------|-----------|--------|
| decil | 0 | 0% |
| inflacionAnualPct | 0 | 0% |
| cuotaConsumoPctIngreso | 0 | 0% |
| gapVsINPCpb | 0 | 0% |
| macroInflation | 0 | 0% |
| is_real | 0 | 0% |

### 2.7 Quality Score Breakdown
| Component | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Completeness | 30% | 100% | 30.0 |
| Type Accuracy | 20% | 83% (gapVsINPCpb is int64, not float64) | 16.7 |
| Record Count | 20% | 100% (10/5 min) | 20.0 |
| No Leakage | 15% | 100% (pass) | 15.0 |
| Filename Valid | 15% | 100% (pass) | 15.0 |
| **Total** | **100%** | | **96.7 → 97** |

## Section 3: How to Use

### For property-valuation model
Decile-specific inflation adjusts `macroInflation` for properties targeting different income segments. A D1-targeting property should use `inflacionAnualPct=5.08` rather than the headline 4.53%.

### For investment-analysis model
The `gapVsINPCpb` and `cuotaConsumoPctIngreso` columns quantify market segmentation risk. Higher CUCR deciles (D1-D3) represent higher affordability pressure and potentially different `marketDemand` dynamics.