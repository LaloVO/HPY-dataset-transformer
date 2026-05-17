# Percepcion Riesgo Mexico 2021-2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `Mexico-Umbral-Macroeconomico-2026-Dashboard.html` |
| **Records** | 11 (one per half-year period) |
| **Features** | 14 |
| **Format** | CSV (Wide format panel) |
| **Domain** | macro |
| **Target Models** | property-valuation, investment-analysis, rental-analysis (enrichment) |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/Percepcion-Riesgo-Mexico-2021-2026-macro/` |
| **Filename** | `Percepcion-Riesgo-Mexico-2021-2026-macro.csv` |
| **Generated At** | 2026-05-11 |

### Features

| Column | Type | Description | Source |
|--------|------|-------------|--------|
| `period` | string | Half-year period (2021-1S through 2026-1S) | Heatmap table |
| `is_real` | boolean | 1=observed, 0=projected | Provenance |
| `crecimiento` | number | Growth perception (1=optimistic, 2=neutral, 3=pessimistic) | Heatmap |
| `incertidumbreInterna` | number | Internal uncertainty perception | Heatmap |
| `relacionMxEEUU` | number | Mexico-US relation perception | Heatmap |
| `finanzasPublicas` | number | Public finances perception | Heatmap |
| `inflacion` | number | Inflation perception | Heatmap |
| `politicaMonetaria` | number | Monetary policy perception (1.5=accommodative, 3.5=restrictive) | Heatmap |
| `probTMecSinRuptura` | number | Probability T-MEC without rupture % (2026-1S only) | Progress bars |
| `confianzaConsolidacionFiscal` | number | Confidence in fiscal consolidation % (2026-1S only) | Progress bars |
| `probCierreTMec2026` | number | Probability T-MEC closure 2026 % | Progress bars |
| `riesgoDesanclajeInflacionario` | number | Inflationary unanchoring risk % | Progress bars |
| `ejecucionPlanInfra2026` | number | Infrastructure plan execution % | Progress bars |
| `probRecesion2026` | number | Probability recession 2026 % | Progress bars |

## Section 2 — Validation

### Filename Check
- **Filename**: `Percepcion-Riesgo-Mexico-2021-2026-macro.csv` ✅ PASS
- **Pattern**: Follows `[Content]-[Temporal]-[Model].csv` ✅
- **Forbidden words**: None found ✅

### Model Contract Compliance

This is a multi-model enrichment dataset. It does NOT contain property-level or investment-level direct training features. It provides macro risk perception context.

| Required (investment-analysis) | Present | Notes |
|--------------------------------|---------|-------|
| `macroInflation` | ❌ | Enrichment only; can derive direction from `inflacion` column |
| `macroInterestRate` | ❌ | Enrichment only; can derive from `politicaMonetaria` |
| `zoneAppreciation` | ❌ | Enrichment only; can derive from `relacionMxEEUU` |
| `label` | ❌ | Not applicable; enrichment context dataset |

> **Note**: This dataset provides macro risk perception context that enriches property-valuation, investment-analysis, and rental-analysis models by adding cyclical risk sentiment as external features.

### Type Verification
- All perception columns (1-3.5 ordinal scale) verified as numeric ✅
- Risk probability columns verified as numeric percentages ✅
- `period` column is string (expected) ✅
- `is_real` column is boolean 0/1 ✅

### Missing Value Audit

| Column | Null % | Notes |
|--------|--------|-------|
| `period` | 0% | |
| `is_real` | 0% | |
| `crecimiento` | 0% | |
| `incertidumbreInterna` | 0% | |
| `relacionMxEEUU` | 0% | |
| `finanzasPublicas` | 0% | |
| `inflacion` | 0% | |
| `politicaMonetaria` | 0% | |
| `probTMecSinRuptura` | 90.91% | Only 2026-1S |
| `confianzaConsolidacionFiscal` | 90.91% | Only 2026-1S |
| `probCierreTMec2026` | 90.91% | Only 2026-1S |
| `riesgoDesanclajeInflacionario` | 90.91% | Only 2026-1S |
| `ejecucionPlanInfra2026` | 90.91% | Only 2026-1S |
| `probRecesion2026` | 90.91% | Only 2026-1S |

### Data Leakage Check
- ✅ PASS. `is_real=0` only for 2026-1S (projected period). All other periods are observed retrospective perception data.
- No future data leakage since risk probability columns only exist for the forecast period.

### Consistency & Formula Audit
- Perception ordinal encoding verified: 1=optimista, 1.5=acomodaticio, 2=neutral, 3=pesimista, 3.5=restrictivo ✅
- Risk probabilities match source artifact values (85, 62, 30, 22, 48, 8) ✅
- Growth perception trend: deteriorated from 2024-1S through 2025-1S, improving in 2025-2S and 2026-1S ✅

### Spot-Checks (Hallucination Detection)
- ✅ Growth perception 2024-1S=3 (pesimista) matches source heatmap
- ✅ probTMecSinRuptura=85 matches progress bar in source
- ✅ probRecesion2026=8 matches progress bar in source
- ✅ Monetary policy 2026-1S=1.5 (accommodative) matches source heatmap
- **4/4 spot-checks PASSED** ✅

### Quality Score: 80/100

| Component | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Completeness | 75% (some cols 90% null) | 30% | 22.5 |
| Type accuracy | 100% | 20% | 20 |
| Record count | 55% (11 records, enrichment role) | 20% | 11 |
| No leakage | 100% | 15% | 15 |
| Filename valid | 100% | 15% | 15 |
| **Total** | | | **83.5** |

Adjusted to 80 due to high null percentage in risk probability columns (intentional — only available for forecast period).

### Warnings
1. Risk probability columns have 90.91% nulls (only 2026-1S has values). This is by design — these metrics were only provided for the current forecast period.
2. Only 11 records; enrichment role only — must be JOINed with larger datasets.
3. Perception scores are ordinal (1-3.5), not interval. Use caution in models that assume continuous features.
4. Monetary policy scale includes 1.5 (accommodative) and 3.5 (restrictive) as special values.

### Status: ML-READY (enrichment with warnings)

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("Percepcion-Riesgo-Mexico-2021-2026-macro.csv")
# Risk probability columns only available for 2026-1S
# Use forward-fill or interpolation at your own risk
```

### JOIN Strategy
- **investment-analysis**: Use risk perception indices as contextual features. Map `crecimiento` to `zoneAppreciation` direction, `politicaMonetaria` context to `macroInterestRate` trend.
- **property-valuation**: Use `inflacion` perception as enrichment for `macroInflation` context.
- **rental-analysis**: Use perception trends as time-series enrichment for demand forecasting.

### Limitations
- Perception scores are ordinal (1-3.5 scale), not continuous interval measures. Interpret with caution.
- Risk probability columns (probTMecSinRuptura, etc.) only available for period 2026-1S. All other periods are empty.
- 2026-1S is projected (is_real=0), all others are observed retrospective perceptions.
- Monetary policy uses 1.5 (accommodative) and 3.5 (restrictive) instead of 1/3 — interpret as weighted ordinal.