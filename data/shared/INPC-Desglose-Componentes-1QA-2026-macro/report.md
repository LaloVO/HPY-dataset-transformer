# INPC-Desglose-Componentes-1QA-2026 Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| dataset_id | INPC-Desglose-Componentes-1QA-2026 |
| filename | INPC-Desglose-Componentes-1QA-2026-macro.csv |
| format | CSV (wide) |
| records | 16 |
| features | 8 |
| domain | macro-inflation |
| dataset_type | shared/multi-model enrichment |
| target_models | property-valuation, investment-analysis |
| primary_model | none (enrichment) |
| source_artifact | INPC-1Q-Abril-2026-Dashboard-Homepty.html |
| provenance | INEGI (real observed data) |
| temporal_coverage | 1Q April 2024, 2025, 2026 |
| generated_at | 2026-05-10 |
| status | VALIDATED |

### Column Schema

| Column | Type | Description | Source Series | Model Mapping |
|--------|------|-------------|---------------|---------------|
| componente | string | INPC component name | cuadro1_variacion_incidencia.labels | Categorical key |
| q2024 | number | Quincenal variation 1Q Abr 2024 % | cuadro1_variacion_incidencia.q_2024 | Year comparison |
| q2025 | number | Quincenal variation 1Q Abr 2025 % | cuadro1_variacion_incidencia.q_2025 | Year comparison |
| q2026 | number | Quincenal variation 1Q Abr 2026 % | cuadro1_variacion_incidencia.q_2026 | Latest observation |
| a2026 | number | Annual variation April 2026 % | cuadro1_variacion_incidencia.a_2026 | macroInflation component |
| incQ2026 | number | Quincenal incidence pp 1Q Abr 2026 | cuadro1_variacion_incidencia.inc_q_2026 | Weight decomposition |
| incA2026 | number | Annual incidence pp April 2026 | cuadro1_variacion_incidencia.inc_a_2026 | Weight decomposition |
| is_real | number | 1 = all INEGI observed data | - | Data provenance flag |

## Section 2: Validation

**Validated by:** Data Validator Agent | **Date:** 2026-05-10 | **Quality Score:** 100/100

### 2.1 Filename Validation — PASS
- Pattern: `[Content-Description]-[Temporal-Context]-[Domain].csv`
- Filename: `INPC-Desglose-Componentes-1QA-2026-macro.csv`
- No forbidden words detected.

### 2.2 Model Contract Validation — PASS
- Enrichment panel type: `shared/multi-model enrichment`
- Mapping to model features:
  - property-valuation: `a2026` (INPC row = 4.53) maps to `macroInflation` — present
  - investment-analysis: `a2026` maps to `macroInflation` — present
- Note: This dataset provides per-component `a2026` as the enrichment equivalent of `macroInflation`. The INPC row `a2026=4.53` is the national aggregate.

### 2.3 Type Verification — PASS
| Column | Observed Type | Expected Type | Status |
|--------|--------------|--------------|--------|
| componente | str | string | PASS |
| q2024 | float64 | number | PASS |
| q2025 | float64 | number | PASS |
| q2026 | float64 | number | PASS |
| a2026 | float64 | number | PASS |
| incQ2026 | float64 | number | PASS |
| incA2026 | float64 | number | PASS |
| is_real | int64 | number | PASS |

### 2.4 Data Leakage Check — NOT APPLICABLE
- This is a macro enrichment panel. No target variable leakage.
- `is_real` column present: all 16 rows = 1 (INEGI observed data).

### 2.5 Consistency & Formula Audit — PASS
- INPC row `a2026=4.53` matches national `macroInflation` value.
- Sum of `incA2026` across all 16 components ≈ 4.53 (verifiable from breakdown).
- All component quincenal variations (`q2026`) are consistent with annual figures (`a2026`).

### 2.6 Missing Value Audit — PASS
| Column | Null Count | % Null |
|--------|-----------|--------|
| componente | 0 | 0% |
| q2024 | 0 | 0% |
| q2025 | 0 | 0% |
| q2026 | 0 | 0% |
| a2026 | 0 | 0% |
| incQ2026 | 0 | 0% |
| incA2026 | 0 | 0% |
| is_real | 0 | 0% |

### 2.7 Quality Score Breakdown
| Component | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Completeness | 30% | 100% | 30.0 |
| Type Accuracy | 20% | 100% | 20.0 |
| Record Count | 20% | 100% (16/8 min) | 20.0 |
| No Leakage | 15% | 100% (pass) | 15.0 |
| Filename Valid | 15% | 100% (pass) | 15.0 |
| **Total** | **100%** | | **100.0** |

## Section 3: How to Use

### For property-valuation model
The Vivienda row (componente="Vivienda") provides direct housing inflation data: `a2026=3.54` maps to housing cost calibration. The `incA2026=0.639` gives its weight in overall inflation.

### For investment-analysis model
The full component breakdown enables construction of inflation-exposure profiles by zone type. Frutas y verduras and Energéticos volatility can inform `macroInflation` confidence intervals and scenario analysis.