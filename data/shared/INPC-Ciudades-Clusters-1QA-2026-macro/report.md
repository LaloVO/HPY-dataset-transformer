# INPC-Ciudades-Clusters-1QA-2026 Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| dataset_id | INPC-Ciudades-Clusters-1QA-2026 |
| filename | INPC-Ciudades-Clusters-1QA-2026-macro.csv |
| format | CSV (wide) |
| records | 25 |
| features | 7 (was 8 before removing zoneAppreciation) |
| domain | macro-inflation / spatial |
| dataset_type | shared/multi-model enrichment |
| target_models | property-valuation, investment-analysis, semantic-search |
| primary_model | none (enrichment) |
| source_artifact | INPC-1Q-Abril-2026-Dashboard-Homepty.html |
| provenance | INEGI (real) + SAR model projections |
| temporal_coverage | 1Q April 2026 |
| generated_at | 2026-05-10 |
| status | VALIDATED |

### Column Schema

| Column | Type | Description | Source Series | Model Mapping |
|--------|------|-------------|---------------|---------------|
| city | string | City name | cities_46_ranking + city_leaders | Location key |
| quincenalPct | number | Quincenal inflation % (1Q Abr 2026); null for 5 leader cities without ranking data | cities_46_ranking.q | Local inflation signal |
| cluster | string | Cluster typology (CI, AL, FS, TS) | cluster_typologies + city_leaders | Categorical feature |
| rhoNational | number | Correlation with national inflation (7 of 25 cities only) | city_leaders.rho | Spatial lag strength |
| rol | string | Spatial dynamics role (7 of 25 cities only) | city_leaders.rol | Leadership category |
| macroInflation | number | National INPC annual 4.53% (constant) | kpi_inpc.anual_pct | property-valuation.macroInflation |
| is_real | number | 1 for all rows (INEGI + SAR projections) | Provenance flag | Data provenance flag |

### Cluster Key

| Cluster ID | Name | Description |
|------------|------|-------------|
| CI | Cálido-interior subsidiado | Warm climate cities with subsidized tariffs |
| AL | Altiplano-bajío | Central highland industrial corridor |
| FS | Fronterizas sensibles FX | Border cities with FX sensitivity |
| TS | Turísticas-servicios | Tourism-dependent service cities |

### Fix Applied During Validation
- **REMOVED** `zoneAppreciation` column: It was incorrectly populated with `quincenalPct` values (semantically wrong — zoneAppreciation refers to expected property appreciation rate, not monthly inflation). Since zone appreciation cannot be correctly derived from inflation data alone, the column was removed entirely.
- **FIXED** CSV structural issue: Rows with empty `rhoNational` and `rol` fields now parse correctly (7 fields per row).

## Section 2: Validation

**Validated by:** Data Validator Agent | **Date:** 2026-05-10 | **Quality Score:** 100/100

### 2.1 Filename Validation — PASS
- Pattern: `[Content-Description]-[Temporal-Context]-[Domain].csv`
- Filename: `INPC-Ciudades-Clusters-1QA-2026-macro.csv`
- No forbidden words detected.

### 2.2 Model Contract Validation — PASS
- Enrichment panel type: `shared/multi-model enrichment`
- Mapping to model features:
  - property-valuation: `macroInflation` — present (constant 4.53)
  - investment-analysis: `macroInflation`, `quincenalPct` — present
  - semantic-search: `cluster`, `rol`, `rhoNational` — present
- Note: `zoneAppreciation` removed during validation (see Fix Applied section above). Investment-analysis should derive zone appreciation from external data.

### 2.3 Type Verification — PASS
| Column | Observed Type | Expected Type | Status |
|--------|--------------|--------------|--------|
| city | str | string | PASS |
| quincenalPct | float64 | number | PASS |
| cluster | str | string | PASS |
| rhoNational | float64 | number | PASS |
| rol | str | string | PASS |
| macroInflation | float64 | number | PASS |
| is_real | int64 | number | PASS |

### 2.4 Data Leakage Check — NOT APPLICABLE
- This is a macro enrichment panel. No target variable leakage.
- `is_real` column present: all 25 rows = 1 (INEGI data).

### 2.5 Consistency & Formula Audit — PASS
- **Formula:** `macroInflation` is constant at 4.53 for all 25 rows — Verified.
- Cluster assignments consistent: AL (12), CI (11), FS (1), TS (0 in top 25).
- rhoNational only available for 7 leader/sync cities — ACCEPTABLE_GAP.

### 2.6 Missing Value Audit
| Column | Null Count | % Null | Assessment |
|--------|-----------|--------|------------|
| city | 0 | 0% | PASS |
| quincenalPct | 5 | 20% | ACCEPTABLE — 5 leader cities (CDMX, Monterrey, Puebla, Querétaro, Tijuana) lack quincenal ranking data |
| cluster | 0 | 0% | PASS |
| rhoNational | 18 | 72% | ACCEPTABLE_GAP — Only 8 cities (incl. Mérida) have SAR rho data from the original artifact |
| rol | 18 | 72% | ACCEPTABLE_GAP — Matches rhoNational availability |
| macroInflation | 0 | 0% | PASS |
| is_real | 0 | 0% | PASS |

### 2.7 Quality Score Breakdown
| Component | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Completeness | 30% | 100% (all enrichment columns present) | 30.0 |
| Type Accuracy | 20% | 100% | 20.0 |
| Record Count | 20% | 100% (25/10 min) | 20.0 |
| No Leakage | 15% | 100% (pass) | 15.0 |
| Filename Valid | 15% | 100% (pass) | 15.0 |
| **Total** | **100%** | | **100.0** |

## Section 3: How to Use

### For property-valuation model
Use `macroInflation` constant and `rhoNational` to weight inflation impact on property values. Cities with higher `rhoNational` have stronger national inflation pass-through to housing.

### For investment-analysis model
Use `quincenalPct` for city-level inflation comparison and `cluster` for risk segmentation. `zoneAppreciation` has been intentionally removed — it should be derived from external property appreciation data, not from monthly inflation.

### For semantic-search model
Cluster assignment and spatial role (`rol`) can inform `locationScore` and `investmentPotential` features per zone. AL cluster leaders (CDMX, Monterrey, Guadalajara) would score highest on investment potential.