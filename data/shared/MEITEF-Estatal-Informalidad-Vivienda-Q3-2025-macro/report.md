# MEITEF Estatal Informalidad Vivienda Q3-2025 — Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | MEITEF-Estatal-Informalidad-Vivienda-Q3-2025-macro |
| **Source Artifact** | MEITEF-Informalidad-Vivienda-Q3-2025-Homepty.html |
| **Format** | CSV (wide format) |
| **Rows** | 32 |
| **Columns** | 14 |
| **Domain** | macro |
| **Dataset Type** | multi-model enrichment (state-level cross-sectional) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Enrichment Variables** | macroInflation, macroInterestRate, zoneAppreciation, populationGrowth |
| **Period** | Q3-2025 |
| **is_real** | 1 (all rows) |
| **Provenance** | MEITEF.stateData[] — 32 Mexican states × 10 indicators |

### Derived Features

- **riesgoInmobiliario_idx**: `-(vab*0.4 + emp*0.3 + (rem-6.9)*0.3)` — Composite risk index where positive values indicate higher real estate risk (VAB contraction + employment decline + low remuneration). Negative values indicate favorable conditions (growth + employment expansion).
- **categoriaRiesgo**: Classification based on riesgoInmobiliario_idx thresholds: >5="Alto Riesgo", 2–5="Riesgo Medio", -1–2="Estable", <-1="Favorable"
- **asequibilidadRelativa_idx**: `(rem-6.9)*0.5 + vab*0.3 + emp*0.2` — Derived affordability proxy. Higher values suggest better relative affordability in the informal sector context.

### Column Schema

| Column | Type | Description |
|--------|------|-------------|
| estado | string | Mexican state name |
| vabEconInformal_pct | float | VAB Economía Informal var% anual |
| vabSectorInformal_pct | float | VAB Sector Informal var% anual |
| vabOtrasModalidades_pct | float | VAB Otras Modalidades var% anual |
| empleoInformal_pct | float | Puestos remunerados informales var% anual |
| empleoSectorInformal_pct | float | Puestos Sector Informal var% anual |
| empleoOtrasModalidades_pct | float | Puestos OMI var% anual |
| remuneraciones_pct | float | Remuneraciones totales var% anual |
| remuneracionesSI_pct | float | Remuneraciones Sector Informal var% anual |
| contribucionVAB_pp | float | Contribución al VAB nacional (pp) |
| riesgoInmobiliario_idx | float | Derived risk index |
| categoriaRiesgo | string | Risk category label |
| asequibilidadRelativa_idx | float | Derived affordability proxy |
| is_real | int | 1 (all real data) |
| periodo | string | Q3-2025 |

## Section 2: Validation

**Status**: ML-READY | **Quality Score**: 100/100 | **Validated**: 2026-05-11T23:30:00Z

| Check | Result |
|-------|--------|
| Filename convention | PASS — `MEITEF-Estatal-Informalidad-Vivienda-Q3-2025-macro.csv` follows `[Content-Words]-[Temporal]-[Domain]` pattern, no forbidden words |
| Type accuracy | PASS — All 11 float columns are float64, estado/categoriaRiesgo/periodo are str, is_real is int64 |
| Spot-checks | PASS — Campeche vabEconInformal_pct=-16.6 ✅, BCS remuneraciones_pct=16.1 ✅, Jalisco contribucionVAB_pp=0.3 ✅, Oaxaca vabEconInformal_pct=-5.3 ✅ |
| Missing values | 0% NaN across all 15 columns |
| Data leakage | PASS — All 32 rows is_real=1 (historical only, no projection mixing) |
| Consistency | PASS — riesgoInmobiliario_idx formula `-(vab*0.4+emp*0.3+(rem-6.9)*0.3)` verified on Campeche (12.5) and Aguascalientes (-2.0). aseqibilidadRelativa_idx formula `(rem-6.9)*0.5+vab*0.3+emp*0.2` verified on Campeche (-12.7) and Aguascalientes (2.4) |
| Model contract | PASS — Provides enrichment variables mapping to macroInflation, zoneAppreciation, marketDemand for property-valuation, investment-analysis, rental-analysis |

**Quality Score Breakdown**: completeness 30/30 · type_accuracy 20/20 · record_count 20/20 · no_leakage 15/15 · filename_valid 15/15

## Section 3: How to Use

### ML Enrichment Join

This dataset is designed as a **macro enrichment** layer. Join on `estado` to property-level or zone-level datasets using state names as the key.

**Property Valuation Model**: Use `riesgoInmobiliario_idx` and `categoriaRiesgo` as `macroInflation` proxy features. States with "Alto Riesgo" classification warrant higher risk premiums in valuation.

**Investment Analysis Model**: Map `asequibilidadRelativa_idx` to `zoneAppreciation` and `riesgoInmobiliario_idx` to `marketDemand` via normalization. Categories provide categorical features for XGBoost.

**Rental Analysis Model**: Use `remuneraciones_pct` and `empleoInformal_pct` as `populationGrowth` proxies — higher informal employment growth correlates with rental demand pressure in informal housing segments.

### Important Notes

- Campeche, Quintana Roo show extreme negative VAB/employment contractions; Baja California Sur and Colima show extreme positive growth — verify outlier handling in ML pipelines.
- `contribucionVAB_pp` sums approximately to 0 (national decomposition); Jalisco (0.30) and Veracruz (-0.26) are the most impactful contributors.
- Risk categories: 2 "Alto Riesgo" (Campeche, Quintana Roo), 5 "Riesgo Medio" (Nayarit, Oaxaca, Sinaloa, Veracruz, Coahuila), 8 "Estable", 17 "Favorable" — the favorable majority reflects that most states show growth in informal employment despite some VAB contraction.
- Notable: states with high employment growth (Colima, Tlaxcala, BCS) are classified "Favorable" because riesgoInmobiliario_idx interprets growth positively (negative risk = favorable for housing demand).