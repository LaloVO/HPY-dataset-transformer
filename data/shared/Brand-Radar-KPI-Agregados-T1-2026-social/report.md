# Brand-Radar-KPI-Agregados-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-KPI-Agregados-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence / macro |
| **Dataset Type** | Cross-sectional KPI snapshot |
| **Records** | 6 |
| **Features** | 5 |
| **Temporal Context** | T1 2026 (Ene-Mar 2026) |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| kpiName | string | KPI label in Spanish |
| kpiValue | string | KPI value (may include suffixes: M, K, %, pts) |
| delta | string | Change vs prior period |
| context | string | Trend direction (up, flat, down) |
| is_real | integer | 1 = real observed data |

### Notes

- `kpiValue` contains mixed formats (e.g., "2.41M", "+34.2", "147", "32", "7.8", "58.4%"). Numeric parsing requires suffix handling.
- `delta` includes both direction arrows and numeric values.
- This is an aggregate snapshot — no monthly breakdown available (GAP-002 from extraction report).

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| investment-analysis | marketDemand | Total mentions + engagement as demand signals |
| property-valuation | macro context | Sentimiento neto as macro confidence signal |
| rental-analysis | demand context | Engagement medio + mention volume as rental demand context |

## Section 2: Validation

**Validated:** 2026-05-11 | **Quality Score:** 94 | **Status:** ML-READY

### Spot-Check Results (5/5 PASS)

| Check | Target | Result |
|-------|--------|--------|
| Brand name | Vinte Viviendas | Found in HTML line 158 |
| BPI score | 87.4 | Found in HTML line 158 |
| Mentions volume | 412K (CDMX) | Found in HTML line 171 |
| Topic term | tokenización | Found in HTML line 194 |
| Category labels | Desarrollador, PropTech, Banca, ONAVIS | Found in HTML lines 307-310 |

### Quality Score Breakdown

| Criterion | Weight | Score | Notes |
|-----------|--------|-------|-------|
| Completeness | 30% | 30/30 | All 5 columns present |
| Type Accuracy | 20% | 16/20 | `kpiValue` has mixed formats (2.41M, +34.2, 147, 32, 7.8, 58.4%); `delta` has mixed text — all documented |
| Record Count | 20% | 18/20 | 6 KPI rows — adequate for cross-sectional enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows pattern |

### Warnings
- `kpiValue` contains mixed formats requiring parse_kpi_value() function — documented in Section 3
- `delta` includes percentage strings and direction arrows — requires parsing
- This is an aggregate snapshot — no monthly breakdown available (GAP-002)
- Only 6 records — enrichment reference, not for standalone ML training

### Null Check
- 0 null values across all 6 records × 5 columns

## Section 3: How to Use

### Parsing kpiValue

```python
import pandas as pd
df = pd.read_csv('Brand-Radar-KPI-Agregados-T1-2026-social.csv')

def parse_kpi_value(val):
    val = str(val)
    if val.endswith('M'): return float(val[:-1]) * 1_000_000
    if val.startswith('+'): return float(val[1:])
    if val.endswith('%'): return float(val[:-1])
    return float(val)

df['kpiNumeric'] = df['kpiValue'].apply(parse_kpi_value)
```

### For investment-analysis

Use "Menciones totales" (2.41M) and "Engagement medio" (58.4%) as market demand context features.

### For property-valuation

Use "Sentimiento neto" (+34.2) as a macro sentiment indicator for zone pricing models.