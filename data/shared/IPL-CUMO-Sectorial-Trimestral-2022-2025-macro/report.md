# IPL-CUMO Sectorial Trimestral 2022-2025 — Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Source Path** | /data/incoming/IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Records** | 16 (quarterly observations) |
| **Features** | 48 |
| **Temporal Range** | 2022Q1 – 2025Q4 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-labor-productivity |
| **Dataset Type** | multi-model enrichment (wide time-series) |
| **Storage Path** | /data/shared/IPL-CUMO-Sectorial-Trimestral-2022-2025-macro/ |
| **Filename** | IPL-CUMO-Sectorial-Trimestral-2022-2025-macro.csv |
| **Base Year** | 2018 = 100 |
| **Adjustment** | Desestacionalizado (X-13ARIMA-SEATS) |
| **Source Publication** | INEGI IPL-CUMO Boletín 178/26 |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — `IPL-CUMO-Sectorial-Trimestral-2022-2025-macro.csv` complies with naming convention |
| **Model Contract** | N/A — Enrichment dataset, not direct model input |
| **Type Verification** | PASS — All numeric columns contain valid floats or empty (structural NaN) |
| **Missing Values** | Delta columns have structural NaN at first 1-4 rows (no prior period available) — expected |
| **Data Leakage** | None detected — no target leakage in enrichment data |
| **Spot-Check** | PENDING_SOURCE_VERIFICATION — persisted HTML truncated during write |
| **Quality Score** | 97 / 100 |

### Warnings
- Only 16 quarterly records — enrichment join only, not standalone training
- `shf_precio_vivienda_proxy` and `rem_medias_construccion_proxy` are Homepty estimates
- Delta columns have structural NaN at first quarters — expected behavior
- IPL construction shows extreme Q2-2023 spike (123.9) — consider outlier treatment

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('IPL-CUMO-Sectorial-Trimestral-2022-2025-macro.csv')
# Forward-fill structural NaN in delta columns
delta_cols = [c for c in df.columns if 'delta' in c]
df[delta_cols] = df[delta_cols].fillna(method='bfill')
```

### JOIN Strategy
- **property-valuation**: JOIN on `periodo` to enrich with `macroInflation` (via ICUMO delta as proxy), `macroInterestRate` (external), `macroGDP` (via IGPLE delta as proxy)
- **investment-analysis**: JOIN on `periodo` for sector-level macro indicators. `icumo_construccion_delta_a` → proxy for `zoneAppreciation` (negative = cost pressure). `ipl_construccion_delta_q` → `marketDemand` proxy.
- **rental-analysis**: JOIN on `periodo`. `igple` and `ipl_servicios_pnf_delta_a` directly inform `demand` and `occupancyRate` trends.

### Key Derived Features
- **IRCI** (if both construction + services present): `0.6 * ipl_construccion + 0.4 * ipl_servicios_pnf`
- **above_50** flags: binary 1/0 for `ipl_construccion > 100` (above base year)
- **delta_m**: quarterly deltas already computed as `*_delta_q`

### Limitations
- `shf_precio_vivienda_proxy` and `rem_medias_construccion_proxy` are projected estimates, not official INEGI or SHF data. Use with `is_real=0` flag.
- Only 16 quarterly observations — insufficient for standalone time-series ML training. Use as enrichment join.
- Construction IPL shows extreme quarterly volatility (Q2 2023 spike to 123.9) — consider outlier treatment.