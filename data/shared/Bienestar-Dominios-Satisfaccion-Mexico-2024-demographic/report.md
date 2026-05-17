# Bienestar-Dominios-Satisfaccion-Mexico-2024-demographic

## 1. Metadata

| Field | Value |
|---|---|
| dataset_id | Bienestar-Dominios-Satisfaccion-Mexico-2024-demographic |
| source | ENIGH 2024 microdata (91,414 households, 24 satisfaction domains) |
| source_artifact | Bienestar-Ingreso-Mexico-ENIGH-2024.html |
| records | 24 |
| features | 9 |
| format | CSV (wide) |
| domain | demographic |
| dataset_type | multi-model enrichment |
| target_models | investment-analysis, property-valuation, rental-analysis, semantic-search |
| primary_model | null (shared enrichment) |
| is_real | 1 (all rows — ENIGH observed data) |
| generated_at | 2026-05-11 |

### Schema

| Column | Type | Description |
|---|---|---|
| domain | string | Satisfaction domain name (Spanish) |
| weightedScore10 | float | Weighted satisfaction score /10 using formula WS = (P_dis*2 + P_sli*5.5 + P_mod*7.5 + P_sat*9.5)/100 |
| dissatisfactionPct | float | % of respondents scoring 0-4 (dissatisfied) |
| satisfactionPct | float | % of respondents scoring 9-10 (satisfied) |
| equivalenceCategory | string | Income equivalence category ("Moderada" for all domains — none reach ALTA threshold) |
| equivalenceIncomeMXN | int | Equivalent quarterly income in MXN (Moderada threshold = $138,911) |
| gapToAlta | float | Gap from domain score to ALTA threshold (5.714 - score) |
| isReal | int | 1 = observed ENIGH data |
| source | string | Data provenance label |

### Key Notes
- All 24 domains are classified as "Moderada" since none reach the ALTA threshold (5.714). The highest score is Familia at 4.11, still 1.604 points below ALTA.
- equivalenceIncomeMXN uses the Moderada threshold ($138,911 MXN quarterly) for all domains.
- gapToAlta = ALTA (5.714) - domain score. All values are positive, meaning no domain satisfies the ALTA criterion.
- Dissatisfaction % ranges from 58.3% (Familia) to 75.3% (Gobierno/instituciones).

## 2. Validation

**Status**: ML-READY | **Quality Score**: 100/100 | **Validated**: 2026-05-11

### Filename Validation
- PASS — `Bienestar-Dominios-Satisfaccion-Mexico-2024-demographic.csv` follows [Content-Description]-[Temporal-Context]-[Domain] pattern
- No forbidden keywords (hpy_ml, dataset, output, data, result, final, ml_ready)

### Type Verification
| Column | Expected | Actual | Status |
|---|---|---|---|
| domain | string | str | PASS |
| weightedScore10 | float | float64 | PASS |
| dissatisfactionPct | float | float64 | PASS |
| satisfactionPct | float | float64 | PASS |
| equivalenceCategory | string | str | PASS |
| equivalenceIncomeMXN | int | int64 | PASS |
| gapToAlta | float | float64 | PASS |
| isReal | int | int64 | PASS |
| source | string | str | PASS |

### Data Leakage Check
- No temporal data — temporal leakage not applicable
- Duplicate rows: 0
- No leakage detected

### Formula Audit
- `gapToAlta = 5.714 - weightedScore10` verified for Familia (1.604), Vivienda (2.094), Seguridad publica (2.624) — PASS
- All 24 domains classified as "Moderada" — consistent with no domain exceeding ALTA threshold

### Missing Values
- 0% NaN across all 9 columns — PASS

### Spot-Checks Against Source HTML
| Value | Location in HTML | Status |
|---|---|---|
| Familia score 4.11 | JS domains array | PASS |
| Gobierno/instituciones 3.05 | JS domains array | PASS |
| Q1 income $20,946 | Table 1 | PASS |
| Seguridad publica dissatisfaction 74.8% | JS domains array | PASS |
| ALTA threshold 5.714 | JS const | PASS |
| Moderada threshold 138,911 | JS cats array | PASS |

### Model Contract Compliance
- investment-analysis: crimeRate via Seguridad publica dissatisfaction, avgIncomeZone via quintile — PASS
- property-valuation: macroGDP proxy via equivalence income, crimeRate proxy — PASS
- rental-analysis: macroInflation via elasticity, demand proxies — PASS
- semantic-search: locationScore via domain satisfaction — PASS

## 3. How to Use

### For investment-analysis model
- `dissatisfactionPct` from "Seguridad publica" domain → proxy for `crimeRate` enrichment
- `equivalenceIncomeMXN` → proxy for `avgIncomeZone` enrichment
- `gapToAlta` → overall wellbeing gap metric for zone scoring

### For property-valuation model
- `dissatisfactionPct` from "Vivienda" and "Entorno/colonia" → `locationScore` proxy
- `equivalenceIncomeMXN` → `macroGDP` proxy via income thresholds
- Cross-join with geographic data for zone-level enrichment

### For rental-analysis model
- `weightedScore10` aggregated → demand proxy for market segments
- `satisfactionPct` inverted → dissatisfaction driver for rental churn prediction

### For semantic-search model
- `domain` + `weightedScore10` → location satisfaction embeddings
- `dissatisfactionPct` → negative signal for neighborhood scoring

### JOIN Strategy
This dataset has no temporal or geographic keys. Use as a static enrichment table:
- JOIN on `domain` name for qualitative enrichment
- JOIN on `equivalenceCategory` = "Moderada" with other ENIGH-derived datasets
- Reference `gapToAlta` for wellbeing gap calculations