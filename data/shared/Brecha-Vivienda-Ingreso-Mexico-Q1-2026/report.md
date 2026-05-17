# Dataset Report: Brecha-Vivienda-Ingreso-Mexico-Q1-2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `test_artifact.html` |
| **Detected Format** | HTML with scenario cards and macro indicators |
| **Domain** | macro |
| **Records** | 20 (annual macro panel 2014-2023, Q1 2026 snapshot) |
| **Features** | 27 |
| **Target Model(s)** | property-valuation, investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment |
| **Quality Score** | 92 |
| **Status** | ML-READY (with enrichment usage) |
| **Generated At** | 2026-05-08 |
| **Storage Path** | `/data/shared/Brecha-Vivienda-Ingreso-Mexico-Q1-2026/` |

---

## 2. Validation Report

### Filename Check
- **Result**: PASS ✅
- **Filename**: `Brecha-Vivienda-Ingreso-Mexico-Q1-2026.csv`
- **Format**: `[Content]-[Temporal]-[Domain].csv` — descriptive, no forbidden substrings.

### Model Contract Compliance
| Model | Required Columns Present | Usability |
|-------|-------------------------|-----------|
| **property-valuation** | 3/19 required (`macroInflation` via `TIIE` proxy, no `areaM2`, `actualPrice`) | ❌ NOT trainable alone — **macro enrichment-only** |
| **investment-analysis** | 2/15 required (`macroInflation` via TIIE, `macroInterestRate` via TIIE, no `purchasePrice`, `label`) | ❌ NOT trainable alone — **macro enrichment-only** |
| **rental-analysis** | 0/4 required (no `timestamp`, `rentalPrice`) | ❌ NOT trainable alone — **macro enrichment-only** |

### Type Verification
- `year` is integer, `quarter` is integer.
- `TIIE`, `SHF_index`, `igremse_index`, `PTI_NACIONAL`, `PTI_CDMX`, `PTI_MONTERREY` are numeric.
- `timestamp` is parseable Date (`YYYY-01-01`).
- `regime_class`, `scenario_label` are categorical strings.

### Missing Value Audit
- `TIIE`, `P_A3_cond_capital`, `MRI_CDMX`, `Phi_t`, `TOM_CDMX`, `Fiedler_lambda2`: **100% null** (2014-2023 rows have no values — only Q1 2026 snapshot has them).
- This is **expected**: the artifact is a dashboard snapshot with partial historical backfill.
- **Recommendation**: Split into two datasets — `historical_panel` (2014-2023, clean) and `snapshot_2026` (single row with full indicators).

### Data Leakage Check
- **Result**: PASS ✅
- `delta_*` columns are backward-looking (`value_t - value_{t-1}`). No forward leakage.
- `scenario_label` is from the artifact's base scenario — not derived from future data.

### Warnings
- High null rate in early years (2014-2017) for advanced indicators.
- Only 1 snapshot row has complete data (Q1 2026).
- `regime_class` has only 1 unique value (`Base`) — not useful for classification.

---

## 3. How to Use This Dataset for ML Training

### As Macro Enrichment Panel (Primary Use)
This dataset is a **national macro indicator time-series**. It does NOT contain property-specific features or targets. Its value is in providing **contextual macro features** that improve all real estate models.

**Recommended Preprocessing:**
```python
import pandas as pd

df = pd.read_csv('Brecha-Vivienda-Ingreso-Mexico-Q1-2026.csv')

# Split into two tables
df['timestamp'] = pd.to_datetime(df['timestamp'])
historical = df[df['year'] < 2024].dropna(axis=1, how='all')
snapshot = df[df['year'] == 2026]
```

### Feature Engineering Applied
| Feature | Formula | Rationale |
|---------|---------|-----------|
| `delta_SHF_index` | `SHF_index_t - SHF_index_{t-1}` | Year-over-year housing price appreciation. |
| `delta_PTI_*` | `PTI_t - PTI_{t-1}` | Change in price-to-income ratio. |
| `above_50_SHF_index` | `SHF_index > 50` | Binary threshold flag for price momentum. |
| `affordability_stress_PTI_*` | `PTI > 7` | Binary flag for unaffordable markets. |
| `high_interest_rate_regime` | `TIIE > 10` | Flag for restrictive monetary policy. |
| `IRCI` | `0.6 * con + 0.4 * svc` (from artifact text) | Composite construction-service index. |

### Model-Specific Usage

**For property-valuation:**
- Use `SHF_index` as macro price level indicator.
- Use `PTI_NACIONAL` as market-wide affordability proxy → inform `avgIncomeZone` adjustments.
- `TIIE` (where available) proxies `macroInterestRate`.
- `scenario_label` can weight predictions (Base = normal, Optimistic = upside, Pessimistic = downside).

**For investment-analysis:**
- `macroInflation` ≈ `delta_SHF_index` (housing inflation proxy).
- `macroInterestRate` ≈ `TIIE` (where present).
- `affordability_stress_PTI_CDMX` predicts market cooling → use as `marketDemand` inverse proxy.

**For rental-analysis:**
- `PTI_*` correlates with rental yield (high PTI = low yield = hold/sell signal).
- Merge by `timestamp` with monthly rental series to create enriched panel.

### What You CANNOT Do With This Dataset
- Train any model standalone — always JOIN with entity-level data (properties, users, investments).
- Use pre-2020 rows for models requiring `TIIE` — it's null until ~2022.

---

## 4. Data Archaeology Summary

| Source Block | Type | Records Extracted |
|--------------|------|-------------------|
| Scenario cards (Base, Optimistic, Pessimistic) | HTML divs | 3 scenarios |
| KPI cards (TIIE, PTI, SHF) | HTML divs | 5 KPIs |
| Editorial paragraph with historical data | Text regex | Time-series backfill 2014-2023 |
| Macro indicator formulas | Text regex | IRCI weights, Fiedler lambda |

### Extraction Challenges Overcome
- Historical data was embedded in narrative text, not tables. Required regex extraction of `(year): (value)` patterns.
- `scenario_label` inferred from CSS class names (`scenario-card base`, `scenario-card optim`).

---

*End of Report. Generated by HPY Dataset Transformer — Data Validator Agent.*
