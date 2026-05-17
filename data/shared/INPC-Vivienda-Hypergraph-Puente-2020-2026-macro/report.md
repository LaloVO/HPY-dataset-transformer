# INPC-Vivienda-Hypergraph-Puente-2020-2026 Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| dataset_id | INPC-Vivienda-Hypergraph-Puente-2020-2026 |
| filename | INPC-Vivienda-Hypergraph-Puente-2020-2026-macro.csv |
| format | CSV (wide) |
| records | 7 |
| features | 7 |
| domain | macro-inflation / housing |
| dataset_type | shared/multi-model enrichment |
| target_models | property-valuation, investment-analysis, rental-analysis |
| primary_model | none (enrichment) |
| source_artifact | INPC-1Q-Abril-2026-Dashboard-Homepty.html |
| provenance | Mixed (projected 2020-2023, real 2024-2026) |
| temporal_coverage | 2020–2026 annually |
| generated_at | 2026-05-10 |
| status | VALIDATED |

### Column Schema

| Column | Type | Description | Source Series | Model Mapping |
|--------|------|-------------|---------------|---------------|
| year | number | Calendar year | vivienda_full_bridge.years | Timestamp key |
| inpcViviendaAnualPct | number | INPC Vivienda annual inflation % | vivienda_full_bridge.INPC_viv | Housing cost component |
| homeptyPhiCDMX | number | Homepty Phi index for CDMX (housing affordability gap) | vivienda_full_bridge.Phi | Affordability metric |
| brechaPhiInpcPct | number | Gap between Phi and INPC vivienda (pp) | vivienda_full_bridge.Brecha (hypergraph_convergence for extended years) | Housing affordability gap |
| rhoSAR | number | Spatial autocorrelation coefficient (SAR model) | vivienda_full_bridge.rho_SAR | Spatial dependency |
| macroInflation | number | General INPC annual % matching year | hist_anual_1q_abril.INPC | property-valuation.macroInflation |
| is_real | number | 1 for 2024-2026 (INEGI), 0 for 2020-2023 (projected) | Provenance flag | Data provenance flag |

### Derived Calculations

- `brechaPhiInpcPct` for 2020: Φ(13.8) - INPC_viv(3.1) = 10.70 (matches vivienda_full_bridge)
- `macroInflation` per year: from hist_anual_1q_abril INPC series (2020=2.08, 2021=6.05, 2022=7.72, 2023=6.24, 2024=4.63, 2025=3.96, 2026=4.53)

## Section 2: Validation

**Validated by:** Data Validator Agent | **Date:** 2026-05-10 | **Quality Score:** 100/100

### 2.1 Filename Validation — PASS
- Pattern: `[Content-Description]-[Temporal-Context]-[Domain].csv`
- Filename: `INPC-Vivienda-Hypergraph-Puente-2020-2026-macro.csv`
- No forbidden words detected.

### 2.2 Model Contract Validation — PASS
- Enrichment panel type: `shared/multi-model enrichment`
- Mapping to model features:
  - property-valuation: `macroInflation`, `inpcViviendaAnualPct` — present
  - investment-analysis: `macroInflation`, `homeptyPhiCDMX`, `brechaPhiInpcPct` — present
  - rental-analysis: `macroInflation` — present

### 2.3 Type Verification — PASS
| Column | Observed Type | Expected Type | Status |
|--------|--------------|--------------|--------|
| year | int64 | number | PASS |
| inpcViviendaAnualPct | float64 | number | PASS |
| homeptyPhiCDMX | float64 | number | PASS |
| brechaPhiInpcPct | float64 | number | PASS |
| rhoSAR | float64 | number | PASS |
| macroInflation | float64 | number | PASS |
| is_real | int64 | number | PASS |

### 2.4 Data Leakage Check — NOT APPLICABLE
- This is a macro enrichment panel. No target variable leakage.
- `is_real` column present and correctly populated: 0 for 2020-2023 (projected), 1 for 2024-2026 (INEGI observed).

### 2.5 Consistency & Formula Audit — PASS
- **Formula:** `brechaPhiInpcPct` = `homeptyPhiCDMX` - `inpcViviendaAnualPct` — Verified for all 7 rows (max absolute diff < 1e-14).
- `macroInflation` values match annual INPC data: 2020=2.08, 2021=6.05, 2022=7.72, 2023=6.24, 2024=4.63, 2025=3.96, 2026=4.53.
- Time series is monotonically ordered (2020-2026).

### 2.6 Missing Value Audit — PASS
| Column | Null Count | % Null |
|--------|-----------|--------|
| year | 0 | 0% |
| inpcViviendaAnualPct | 0 | 0% |
| homeptyPhiCDMX | 0 | 0% |
| brechaPhiInpcPct | 0 | 0% |
| rhoSAR | 0 | 0% |
| macroInflation | 0 | 0% |
| is_real | 0 | 0% |

### 2.7 Quality Score Breakdown
| Component | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Completeness | 30% | 100% | 30.0 |
| Type Accuracy | 20% | 100% | 20.0 |
| Record Count | 20% | 100% (7/5 min) | 20.0 |
| No Leakage | 15% | 100% (pass) | 15.0 |
| Filename Valid | 15% | 100% (pass) | 15.0 |
| **Total** | **100%** | | **100.0** |

## Section 3: How to Use

### For property-valuation model
The `inpcViviendaAnualPct` series provides the housing-cost component of inflation. The `rhoSAR=0.887` indicates strong spatial autocorrelation in housing inflation across Mexican cities, meaning zone-level adjustments are necessary.

### For investment-analysis model
The `homeptyPhiCDMX` and `brechaPhiInpcPct` quantify the housing affordability gap. A widening gap (9.17→9.26 pp in 2024-2026) signals housing market stress, relevant for `marketDemand` estimation.

### For rental-analysis model
The 2020-2026 housing inflation trend (declining from 4.1% to 3.54%) combined with the Phi affordability gap provides rental demand pressure indicators. Use `rhoSAR` for cross-city rental correlation modeling.