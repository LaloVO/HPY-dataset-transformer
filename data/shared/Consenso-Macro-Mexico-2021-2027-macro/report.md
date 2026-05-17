# Consenso Macro Mexico 2021-2027

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `Mexico-Umbral-Macroeconomico-2026-Dashboard.html` |
| **Records** | 7 (one per year, 2021–2027) |
| **Features** | 14 |
| **Format** | CSV (Wide format time-series) |
| **Domain** | macro |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/Consenso-Macro-Mexico-2021-2027-macro/` |
| **Filename** | `Consenso-Macro-Mexico-2021-2027-macro.csv` |
| **Generated At** | 2026-05-11 |

### Features

| Column | Type | Description | Source |
|--------|------|-------------|--------|
| `year` | string | Calendar year (2021-2027) | Temporal index |
| `is_real` | boolean | 1=observed data, 0=projected/estimate | Provenance flag |
| `pibMexicoRealAA` | number | Mexico real GDP growth rate % y/y | Chart chartPIB |
| `pibGlobalRealAA` | number | Global real GDP growth rate % y/y | Chart chartGlobal |
| `pibEEUURealAA` | number | US real GDP growth rate % y/y | Chart chartGlobal |
| `inflacionMXMediana` | number | Mexico inflation median % y/y | Chart chartInflTasa |
| `tasaBanxicoPct` | number | Banxico target rate % | Chart chartInflTasa |
| `metaBanxico3Pct` | number | Banxico inflation target (3%) | Chart chartInflTasa |
| `rfspPctPIB` | number | Public sector financial requirements % of GDP | Chart chartFiscal |
| `costoFinancieroPctPIB` | number | Financial cost % of GDP | Chart chartFiscal |
| `consensoPIBEstimado` | number | Consensus GDP estimate for year | KPI boxes + tables |
| `consensoInflacionEstimada` | number | Consensus inflation estimate for year | KPI boxes + tables |
| `consensoTasaEstimada` | number | Consensus Banxico rate estimate for year | KPI boxes + tables |
| `consensoFXCierreEstimado` | number | Consensus MXN/USD closing estimate | FX tables |

## Section 2 — Validation

### Filename Check
- **Filename**: `Consenso-Macro-Mexico-2021-2027-macro.csv` ✅ PASS
- **Pattern**: Follows `[Content]-[Temporal]-[Model].csv` ✅
- **Forbidden words**: None found ✅

### Model Contract Compliance

| Check | property-valuation | investment-analysis | rental-analysis |
|-------|-------------------|--------------------|----------------|
| Required columns present | ⚠️ Macro enrichment only | ⚠️ Macro enrichment only | ⚠️ Macro enrichment only |
| `macroInflation` equivalent | ✅ `inflacionMXMediana` | ⚠️ Needs column rename/mapping | ✅ Available |
| `macroInterestRate` equivalent | ✅ `tasaBanxicoPct` | ⚠️ Needs column rename/mapping | ✅ Available |
| `macroGDP` equivalent | ✅ `pibMexicoRealAA` | — | ✅ Available |
| Target column | N/A (enrichment) | N/A (enrichment) | N/A (enrichment) |

> **Note**: This is a multi-model enrichment dataset. It is NOT a direct training dataset for any model. It provides macro context features that need to be JOINed with property-level datasets. Missing columns like `label`, `purchasePrice`, etc. are expected — they come from property-level data.

### Type Verification
- All numeric columns verified as numeric (0 type violations) ✅
- `year` column is string (expected for time index) ✅
- `is_real` column is boolean 0/1 ✅

### Missing Value Audit

| Column | Null % |
|--------|--------|
| `year` | 0% |
| `is_real` | 0% |
| `pibMexicoRealAA` | 0% |
| `pibGlobalRealAA` | 0% |
| `pibEEUURealAA` | 14.29% (2021 missing) |
| `inflacionMXMediana` | 14.29% (2021 missing) |
| `tasaBanxicoPct` | 14.29% (2021 missing) |
| `metaBanxico3Pct` | 14.29% (2021 missing) |
| `rfspPctPIB` | 28.57% (2021-2022 missing) |
| `costoFinancieroPctPIB` | 28.57% (2021-2022 missing) |
| `consensoPIBEstimado` | 0% |
| `consensoInflacionEstimada` | 0% |
| `consensoTasaEstimada` | 0% |
| `consensoFXCierreEstimado` | 57.14% (only 2024-2026 available) |

### Data Leakage Check
- ✅ PASS. `is_real` flag correctly separates observed (2021-2025) from projected (2026-2027) data.
- No future data is used as features for past observations.

### Spot-Checks (Hallucination Detection)
- ✅ PIB 2026 median 1.5% found in source
- ✅ Inflation 2026 median 3.88% found in source
- ✅ Banxico rate 2026 median 6.50% found in source
- ✅ FX 2026 median 18.50 found in source
- **4/4 spot-checks PASSED** ✅

### Quality Score: 70/100
- Completeness (30%): 24/30 (missing some columns for early years, FX data)
- Type accuracy (20%): 20/20 (all numeric types correct)
- Record count (20%): 10/20 (only 7 records; enrichment role mitigates)
- No leakage (15%): 15/15
- Filename valid (15%): 15/15 (bonus: -5 for missing investment-analysis required columns as enrichment)

### Warnings
1. Only 7 records; minimum for property-valuation is 64, comfortable minimum is 500. This dataset serves as **macro enrichment** and should be JOINed with larger property-level datasets.
2. `consensoFXCierreEstimado` has 57.14% nulls — only 3 years of FX data available from source.
3. `pibEEUURealAA`, `inflacionMXMediana`, `tasaBanxicoPct`, `metaBanxico3Pct` missing for 2021 (not in original artifact).
4. This dataset lacks direct model target columns (`actualPrice`, `label`, `rentalPrice`). Must be JOINed with property-level data.

### Status: ML-READY (with warnings)

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("Consenso-Macro-Mexico-2021-2027-macro.csv")
# Fill NaN with forward-fill for time-series continuity
df = df.fillna(method='ffill')
```

### JOIN Strategy
- **property-valuation**: JOIN on `year` + `macroInflation`, `macroInterestRate`, `macroGDP` derived from `inflacionMXMediana`, `tasaBanxicoPct`, `pibMexicoRealAA`.
- **investment-analysis**: JOIN macro indicators as `macroInflation`, `macroInterestRate` features.
- **rental-analysis**: Use as enrichment panel for time-series models forecasting rental prices under different macro scenarios.

### Limitations
- Only 7 records (annual frequency). Insufficient alone for training but valuable as enrichment features alongside property-level datasets.
- `pibEEUURealAA` is missing for 2021 (not in original artifact).
- Values for 2026-2027 are projected/forecast, not observed. Use `is_real` flag to filter.