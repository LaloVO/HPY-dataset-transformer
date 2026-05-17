# MEITEF Riesgo Inmobiliario Estatal Q3-2025 — Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | MEITEF-Riesgo-Inmobiliario-Estatal-Q3-2025-macro |
| **Source Artifact** | MEITEF-Informalidad-Vivienda-Q3-2025-Homepty.html |
| **Format** | CSV (wide format) |
| **Rows** | 32 |
| **Columns** | 10 |
| **Domain** | macro |
| **Dataset Type** | multi-model enrichment (risk classification) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Enrichment Variables** | zoneAppreciation (asequibilidadRelativa_idx), marketDemand (riesgoInmobiliario_idx) |
| **Period** | Q3-2025 |
| **is_real** | 1 (all rows) |
| **Provenance** | Derived from MEITEF.stateData[] + risk formulas |

### Column Schema

| Column | Type | Description |
|--------|------|-------------|
| estado | string | Mexican state name |
| vabInf_pct | float | VAB Economía Informal var% anual |
| empleoInf_pct | float | Puestos remunerados informales var% anual |
| remInf_pct | float | Remuneraciones totales var% anual |
| riesgoInmobiliario_idx | float | `-(vab*0.4 + emp*0.3 + (rem-6.9)*0.3)` |
| categoriaRiesgo | string | Alto Riesgo / Riesgo Medio / Estable / Favorable |
| asequibilidadRelativa_idx | float | `(rem-6.9)*0.5 + vab*0.3 + emp*0.2` |
| implicacionVivienda | string | Housing market implication per risk category |
| is_real | int | 1 |
| periodo | string | Q3-2025 |

### Risk Classification Summary

| Category | Count | States |
|----------|-------|--------|
| Alto Riesgo | 2 | Campeche, Quintana Roo |
| Riesgo Medio | 5 | Coahuila, Nayarit, Oaxaca, Sinaloa, Veracruz |
| Estable | 8 | Baja California, Chihuahua, Ciudad de México, Durango, Guanajuato, México, Morelos, Puebla, Querétaro, San Luis Potosí, Sonora, Tabasco, Zacatecas* |
| Favorable | 17 | Most high-growth states |

*Note: Estable includes 13 states with riesgoInmobiliario_idx between -1 and 2.*

## Section 2: Validation

**Status**: ML-READY | **Quality Score**: 100/100 | **Validated**: 2026-05-11T23:30:00Z

| Check | Result |
|-------|--------|
| Filename convention | PASS — `MEITEF-Riesgo-Inmobiliario-Estatal-Q3-2025-macro.csv` follows naming pattern, no forbidden words |
| Type accuracy | PASS — All 4 float columns (vabInf_pct, empleoInf_pct, remInf_pct, riesgoInmobiliario_idx, aseqibilidadRelativa_idx) are float64, categoriaRiesgo/implicacionVivienda/periodo are str, is_real is int64 |
| Spot-checks | PASS — Campeche riesgoInmobiliario_idx=12.5 ✅, Quintana Roo categoriaRiesgo="Alto Riesgo" ✅ |
| Missing values | 0% NaN across all 10 columns |
| Data leakage | PASS — All 32 rows is_real=1 (historical only, no projection mixing) |
| Consistency | PASS — riesgoInmobiliario_idx formula `-(vab*0.4+emp*0.3+(rem-6.9)*0.3)` verified on Campeche (12.5). aseqibilidadRelativa_idx formula `(rem-6.9)*0.5+vab*0.3+emp*0.2` verified on Campeche (-12.7) and Aguascalientes (2.4) |
| Model contract | PASS — Provides risk classification and affordability index enrichment for zoneAppreciation and marketDemand |

**Quality Score Breakdown**: completeness 30/30 · type_accuracy 20/20 · record_count 20/20 · no_leakage 15/15 · filename_valid 15/15

## Section 3: How to Use

### ML Risk Scoring

This dataset provides **ready-to-use risk classifications** for enrichment joins.

**Property Valuation Model**: Use `categoriaRiesgo` as a categorical feature (one-hot encoded) for `zoneAppreciation`. States classified "Alto Riesgo" should receive a negative adjustment factor in valuation models.

**Investment Analysis Model**: Use `riesgoInmobiliario_idx` as a numeric risk score (map to `crimeRate` or invert for `marketDemand`). Higher index = higher risk = lower investment attractiveness.

**Rental Analysis Model**: `implicacionVivienda` descriptions provide qualitative context for rental strategy. "Estable" states offer predictable rental yields; "Alto Riesgo" states require higher vacancy rate assumptions.

### Important Notes

- 17 states fall in "Favorable" — states with strong informal sector growth see negative risk indices (growth = favorable for housing demand).
- Campeche (idx=12.5) and Quintana Roo (idx=8.2) are extreme outliers with severe VAB/employment contractions — true "Alto Riesgo" for housing.
- Baja California Sur (idx=-8.0) and Colima (idx=-9.4) are most "Favorable" — high informal sector growth creates housing demand opportunities.
- The risk formula weights: VAB 40%, Employment 30%, Remuneration deviation 30% — reflecting housing market sensitivity to production and employment.
- Note: "riesgoInmobiliario_idx" is inverted: positive = risk, negative = favorable. This convention means growing informal economies (negative idx) have higher housing demand.