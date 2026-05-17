# Bienestar-Quintil-Elasticidad-Ingreso-Mexico-2024-macro

## 1. Metadata

| Field | Value |
|---|---|
| dataset_id | Bienestar-Quintil-Elasticidad-Ingreso-Mexico-2024-macro |
| source | ENIGH 2024 microdata (91,414 households) |
| source_artifact | Bienestar-Ingreso-Mexico-ENIGH-2024.html |
| records | 5 |
| features | 9 |
| format | CSV (wide) |
| domain | macro |
| dataset_type | multi-model enrichment |
| target_models | investment-analysis, property-valuation, rental-analysis |
| primary_model | null (shared enrichment) |
| is_real | 1 (all rows — ENIGH observed data) |
| generated_at | 2026-05-11 |

### Schema

| Column | Type | Description |
|---|---|---|
| quintile | string | Income quintile (Q1-Q5) |
| incomeMXN | int | Average quarterly household income in MXN |
| perception14 | float | Life perception score /14 |
| incomeNormQ1 | float | Income normalized to Q1=1 |
| perceptionNormQ1 | float | Perception normalized to Q1=1 |
| incomeChangePctVsQ1 | int | Income % change vs Q1 (0 for Q1) |
| perceptionChangePctVsQ1 | int | Perception % change vs Q1 (0 for Q1) |
| elasticityVsQ1 | float | Arc elasticity delta-ln(perc)/delta-ln(inc) vs Q1 (0 for Q1) |
| isReal | int | 1 = observed ENIGH data |
| source | string | Data provenance label |

### Key Notes
- Elasticity decreases from Q1→Q2 (0.30) to Q1→Q5 (0.21), indicating diminishing marginal perception returns to income.
- The brecha Q5/Q1 is 7.90x for income but only 1.78x for perception, confirming the concave relationship.
- All elasticity values are relative to Q1 as base.

## 2. Validation

**Status**: ML-READY | **Quality Score**: 92/100 | **Validated**: 2026-05-11

### Filename Validation
- PASS — `Bienestar-Quintil-Elasticidad-Ingreso-Mexico-2024-macro.csv` follows [Content-Description]-[Temporal-Context]-[Domain] pattern
- No forbidden keywords

### Type Verification
| Column | Expected | Actual | Status |
|---|---|---|---|
| quintile | string | str | PASS |
| incomeMXN | int | int64 | PASS |
| perception14 | float | float64 | PASS |
| incomeNormQ1 | float | float64 | PASS |
| perceptionNormQ1 | float | float64 | PASS |
| incomeChangePctVsQ1 | int | int64 | PASS |
| perceptionChangePctVsQ1 | int | int64 | PASS |
| elasticityVsQ1 | float | float64 | PASS |
| isReal | int | int64 | PASS |
| source | string | str | PASS |

### Data Leakage Check
- No temporal data — temporal leakage not applicable
- Duplicate rows: 0
- No leakage detected

### Formula Audit
- `incomeNormQ1 = incomeMXN / 20946`: Q2 (42318/20946=2.02) PASS, Q4 (105430/20946=5.03) PASS
- `perceptionNormQ1 = perception14 / 1.59`: Q2 (1.87/1.59=1.176) PASS, Q4 (2.47/1.59=1.553) PASS

### Missing Values
- 0% NaN across all 10 columns — PASS

### Spot-Checks Against Source HTML
| Value | Location in HTML | Status |
|---|---|---|
| Q1 income $20,946 | Table 1 | PASS |
| Q5 income $165,025 | Table 1 | PASS |
| Q3 perception 2.14 | Table 1 | PASS |
| Elasticity Q2=0.30 | Table 1 | PASS |
| Normalized income Q5=7.88 | JS incNorm array | PASS |
| +688% Q5 vs Q1 | Table 1 | PASS |

### Model Contract Compliance
- investment-analysis: avgIncomeZone via incomeMXN, macroInflation via elasticity — PASS
- property-valuation: macroGDP proxy via quintile income — PASS
- rental-analysis: macroInflation via elasticity, demand proxies — PASS

## 3. How to Use

### For investment-analysis model
- `incomeMXN` → `avgIncomeZone` enrichment when JOINed with geographic quintile data
- `elasticityVsQ1` → diminishing returns parameter for income-perception models

### For property-valuation model
- `perception14` by quintile → `macroGDP` proxy for income-based market segmentation
- `incomeNormQ1` → relative purchasing power for zone classification

### For rental-analysis model
- `perceptionChangePctVsQ1` → demand intensity proxy by income segment
- `elasticityVsQ1` → price sensitivity parameter for rental demand estimates

### JOIN Strategy
- JOIN on `quintile` key with other quintile-based datasets
- Use as static enrichment — 2024 cross-sectional snapshot only
- Combine with time-series macro datasets for trend context