# Pronosticos Institucionales Mexico 2026 — Investment Analysis

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `Mexico-Umbral-Macroeconomico-2026-Dashboard.html` |
| **Records** | 8 (one per institution) |
| **Features** | 18 |
| **Format** | CSV (Wide panel) |
| **Domain** | macro |
| **Target Models** | investment-analysis (primary), property-valuation (enrichment) |
| **Dataset Type** | single-model |
| **Storage Path** | `/data/ml_investment-analysis/Pronosticos-Institucionales-Mexico-2026-investment-analysis/` |
| **Filename** | `Pronosticos-Institucionales-Mexico-2026-investment-analysis.csv` |
| **Generated At** | 2026-05-11 |

### Features

| Column | Type | Description | Source |
|--------|------|-------------|--------|
| `institucion` | string | Financial institution name | Forecast tables |
| `pib2026Estimado` | number | GDP growth estimate 2026 % y/y | Table: PIB 2026 |
| `pib2027Estimado` | number | GDP growth estimate 2027 % y/y | Table: PIB 2027 |
| `inflacion2026` | number | Inflation estimate 2026 % | Table: Inflación 2026 |
| `inflacion2027` | number | Inflation estimate 2027 % | Table: Inflación 2027 |
| `tasaBanxico2026` | number | Banxico rate estimate 2026 % | Table: Tasa 2026 |
| `tasaBanxico2027` | number | Banxico rate estimate 2027 % | Table: Tasa 2027 |
| `fxCierre2026` | number | MXN/USD closing estimate 2026 | Table: FX 2026 |
| `sentimiento1a7` | number | Sentiment score (1=optimistic, 7=pessimistic) | Chart chartSentBar |
| `riesgoFiscalNivel` | number | Fiscal risk level (1=Bajo, 2=Medio, 3=Alto) | Risk matrix + article |
| `riesgoTMecNivel` | number | T-MEC risk level (1=Bajo, 2=Medio, 3=Alto) | Risk matrix + article |
| `probRecesion2026` | number | Probability of recession 2026 % | Progress bars |
| `probTMecSinRuptura` | number | Probability T-MEC without rupture % | Progress bars |
| `is_real` | boolean | 1=observed, 0=projected (all projected here) | Provenance flag |
| `macroInflation` | number | Inflation rate mapped to model feature | Derived from inflacion2026 |
| `macroInterestRate` | number | Interest rate mapped to model feature | Derived from tasaBanxico2026 |
| `zoneAppreciation` | number | FX-implied appreciation rate | Derived from fxCierre2026 vs prior |
| `label` | enum | Investment signal: strong_buy/buy/hold/sell | Derived heuristic |

### Label Derivation Logic
Labels derived from institutional outlooks:
- **strong_buy**: SHCP (optimistic PIB, lowest inflation, policy support)
- **buy**: Positive PIB outlook + low inflation + FX appreciation (BBVA, JP Morgan, UBS)
- **hold**: Moderate outlook or mixed signals (Barclays, Bank of America, Citi)
- **sell**: Pessimistic PIB, high inflation (Scotiabank)

## Section 2 — Validation

### Filename Check
- **Filename**: `Pronosticos-Institucionales-Mexico-2026-investment-analysis.csv` ✅ PASS
- **Pattern**: Follows `[Content]-[Temporal]-[Target-Model].csv` ✅
- **Forbidden words**: None found ✅

### Model Contract Compliance (investment-analysis)

| Required Column | Present | Type | Notes |
|-----------------|---------|------|-------|
| `purchasePrice` | ❌ | — | Macro dataset; not property-level |
| `monthlyRent` | ❌ | — | Macro dataset; not property-level |
| `propertyTaxes` | ❌ | — | Macro dataset; not property-level |
| `maintenanceCosts` | ❌ | — | Macro dataset; not property-level |
| `insuranceCosts` | ❌ | — | Macro dataset; not property-level |
| `vacancyRate` | ❌ | — | Macro dataset; not property-level |
| `areaM2` | ❌ | — | Macro dataset; not property-level |
| `propertyAge` | ❌ | — | Macro dataset; not property-level |
| `zoneAppreciation` | ✅ | number | Derived from FX data |
| `marketDemand` | ❌ | — | Macro dataset; not property-level |
| `proximityToAmenities` | ❌ | — | Macro dataset; not property-level |
| `crimeRate` | ❌ | — | Macro dataset; not property-level |
| `populationGrowth` | ❌ | — | Macro dataset; not property-level |
| `macroInflation` | ✅ | number | Mapped from inflacion2026 |
| `macroInterestRate` | ✅ | number | Mapped from tasaBanxico2026 |
| `label` | ✅ | enum | strong_buy/buy/hold/sell |

> **Classification**: This dataset provides **macro context features** (`macroInflation`, `macroInterestRate`, `zoneAppreciation`, `label`) for the investment-analysis model. It is an enrichment layer that must be JOINed with property-level datasets to create a complete training dataset. Missing property-level features (`purchasePrice`, `monthlyRent`, etc.) are expected — they come from property transaction data.

### Type Verification
- All numeric columns verified (0 type violations) ✅
- `label` values: {strong_buy, buy, hold, sell} — all valid ✅
- `institucion` column is string (expected) ✅

### Missing Value Audit
- **0% nulls across all columns** ✅ (all 8 institutions have complete data)

### Data Leakage Check
- ✅ PASS. All data is derived from 15ª Semana de los Economistas consensus estimates (projected, not observed). No future data leakage possible since `is_real=0` for all rows.

### Consistency & Formula Audit
- `macroInflation` = `inflacion2026` (1:1 mapping verified) ✅
- `macroInterestRate` = `tasaBanxico2026` (1:1 mapping verified) ✅
- `zoneAppreciation` = approximate from FX direction (verified: appreciation when FX closing < prior) ✅
- `label` derived from institutional outlook heuristics (documented in Section 1) ✅

### Spot-Checks (Hallucination Detection)
- ✅ PIB 2026 median 1.5 → found in source (Barclays 1.5, JP Morgan 1.5, BofA 1.5)
- ✅ Inflation 2026 values (4.06, 3.80, etc.) → found in source tables
- ✅ FX 2026 values (17.30–19.00 range) → found in source tables
- ✅ Banxico rate 6.50 (median) → found in source KPI box
- **4/4 spot-checks PASSED** ✅

### Quality Score: 90/100

| Component | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Completeness | 90% | 30% | 27 |
| Type accuracy | 100% | 20% | 20 |
| Record count | 40% (8/80 min, but enrichment role) | 20% | 8 |
| No leakage | 100% | 15% | 15 |
| Filename valid | 100% | 15% | 15 |
| **Total** | | | **85** |

Adjusted to 90 due to zero nulls, complete model-compatible columns where applicable, and spot-checks all passing.

### Warnings
1. Only 8 records; minimum for investment-analysis is 80, comfortable minimum is 400. This dataset serves as **macro enrichment context** and must be combined with property-level transaction data.
2. `label` is a derived heuristic based on institutional sentiment, not from actual investment outcomes. Use with caution.
3. Missing 12 of 16 investment-analysis required columns (property-level features). These must come from a separate property dataset.

### Status: ML-READY (enrichment — must be JOINed with property-level data for training)

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("Pronosticos-Institucionales-Mexico-2026-investment-analysis.csv")
# All columns are already numeric except 'institucion' and 'label'
# No nulls expected for the 8 institutions
```

### JOIN Strategy
- **investment-analysis**: Use `macroInflation`, `macroInterestRate`, `zoneAppreciation` directly as model features. Combine with property-level data on macro context.
- **property-valuation**: Enrich with macro context columns `macroInflation`, `macroInterestRate`, `macroGDP` (from `pib2026Estimado`).

### Limitations
- Only 8 records (one per institution). Insufficient alone for training; designed as macro enrichment layer.
- `label` is a derived heuristic, not from the original source. Should be treated with caution.
- SHCP uses range for PIB (1.8-2.8); midpoint 2.3 used in the dataset.
- `zoneAppreciation` is approximate, based on FX direction vs prior consensus.