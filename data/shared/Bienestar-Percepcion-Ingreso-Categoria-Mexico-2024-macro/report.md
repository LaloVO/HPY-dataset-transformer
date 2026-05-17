# Bienestar-Percepcion-Ingreso-Categoria-Mexico-2024-macro

## 1. Metadata

| Field | Value |
|---|---|
| dataset_id | Bienestar-Percepcion-Ingreso-Categoria-Mexico-2024-macro |
| source | ENIGH 2024 microdata (91,414 households) |
| source_artifact | Bienestar-Ingreso-Mexico-ENIGH-2024.html |
| records | 5 |
| features | 5 |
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
| perceptionCategory | string | Perception category (Muy Baja, Baja, Moderada, Alta, Muy Alta) |
| incomeMXN | int | Average quarterly income in MXN for households in this perception category |
| isAnomaly | int | 1 for "Muy Alta" (income lower than "Alta" — counterintuitive), 0 otherwise |
| isReal | int | 1 = observed ENIGH data |
| source | string | Data provenance label |

### Key Notes
- "Muy Alta" category income ($185,724) is lower than "Alta" ($189,744), flagged as anomaly (isAnomaly=1).
- This inversion likely reflects small sample size or self-selection bias in the highest perception bracket.
- Categories correspond to income thresholds: Baja=$96,142, Moderada=$138,911, Alta=$189,744.

## 2. Validation

**Status**: ML-READY | **Quality Score**: 92/100 | **Validated**: 2026-05-11

### Filename Validation
- PASS — `Bienestar-Percepcion-Ingreso-Categoria-Mexico-2024-macro.csv` follows [Content-Description]-[Temporal-Context]-[Domain] pattern
- No forbidden keywords

### Type Verification
| Column | Expected | Actual | Status |
|---|---|---|---|
| perceptionCategory | string | str | PASS |
| incomeMXN | int | int64 | PASS |
| isAnomaly | int | int64 | PASS |
| isReal | int | int64 | PASS |
| source | string | str | PASS |

### Data Leakage Check
- No temporal data — temporal leakage not applicable
- Duplicate rows: 0
- No leakage detected

### Consistency Audit
- isAnomaly=1 only for "Muy Alta" — PASS (income $185,724 < Alta $189,744)
- isAnomaly=0 for Muy Baja, Baja, Moderada, Alta — PASS

### Missing Values
- 0% NaN across all 5 columns — PASS

### Spot-Checks Against Source HTML
| Value | Location in HTML | Status |
|---|---|---|
| Muy Alta income 185,724 | JS percData array | PASS |
| Alta income 189,744 | JS percData array | PASS |
| Baja income 96,142 | JS cats/percData | PASS |
| Muy Baja income 70,377 | JS percData array | PASS |

### Model Contract Compliance
- investment-analysis: avgIncomeZone via perception income, anomaly filtering — PASS
- property-valuation: macroGDP proxy via category income — PASS
- rental-analysis: demand proxies via perception categories — PASS

## 3. How to Use

### For investment-analysis model
- `incomeMXN` by perception category → `avgIncomeZone` enrichment for zone classification
- `isAnomaly` flag → filter or weight adjustment for ML model training

### For property-valuation model
- Perception categories map to socioeconomic segmentation for property valuation
- Use `incomeMXN` as `macroGDP` proxy when no real GDP data available

### For rental-analysis model
- Category-level income → demand proxy by perception segment
- Anomaly flag indicates ceiling effect in perception measurement

### JOIN Strategy
- JOIN on `perceptionCategory` for qualitative enrichment
- Use `isAnomaly` to flag the "Muy Alta" row for special handling in ML pipelines
- Reference income thresholds for segmentation models