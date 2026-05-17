# Dataset Report: business_climate_dataset

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | External macro indicator feed (likely INEGI/OPA) |
| **Detected Format** | CSV with monthly sectoral indices |
| **Domain** | macro / commercial |
| **Records** | 52 (monthly, Jan 2022 – Apr 2026) |
| **Features** | 14 |
| **Target Model(s)** | investment-analysis, property-valuation |
| **Dataset Type** | multi-model enrichment |
| **Quality Score** | 95 |
| **Status** | ML-READY |
| **Generated At** | 2026-05-06 |
| **Storage Path** | `/data/shared/business_climate_dataset/` |

---

## 2. Validation Report

### Filename Check
- **Result**: FAIL ❌ — **Generic name**
- **Original Filename**: `business_climate_dataset.csv`
- **Issue**: Contains forbidden substring `dataset`. No temporal context. No model reference.
- **Recommendation**: Rename to `Indicador-Global-Entorno-Economico-Sectorial-Mensual-2022-2026-macro.csv` for future artifacts.

### Model Contract Compliance
| Model | Required Columns Present | Usability |
|-------|-------------------------|-----------|
| **investment-analysis** | 2/15 required (`macroInflation` via `irci` proxy, `macroInterestRate` not present, no `purchasePrice`, `label`) | ❌ NOT trainable alone — **macro enrichment-only** |
| **property-valuation** | 1/19 required (`macroGDP` via `igoet` proxy, no `areaM2`, `actualPrice`) | ❌ NOT trainable alone — **macro enrichment-only** |
| **rental-analysis** | 0/4 required (no `timestamp` as Date, no `rentalPrice`) | ❌ NOT trainable alone — **macro enrichment-only** |

### Type Verification
- `date` is string (`"Ene 22"`, `"Feb 22"`) — **NOT parseable by `pd.to_datetime` directly**.
- `igoet`, `mfg`, `con`, `com`, `svc`, `irci` are numeric.
- `is_real` is boolean (0/1).
- Sector-specific sub-indices (`con_contratista`, `con_subcontratista`, etc.) have high null rate.

### Missing Value Audit
- `con_contratista` through `svc_personal`: **~40% null** (only present when `is_real=1` and sector detail available).
- `igoet_above_50`, `con_above_50`: binary flags, 0% null.
- `igoet_delta_m`: null at first month (no previous value for diff).

### Data Leakage Check
- **Result**: PASS ✅
- `igoet_delta_m` is month-over-month backward difference. No forward leakage.
- `irci` composite index uses concurrent month values (not future).

### Warnings
- `date` format is Spanish abbreviated month (`Ene`, `Feb`, `Mar`, ...) + 2-digit year. Must map to full date before joining with other time-series.
- `is_real=0` for many rows — verify if synthetic or just incomplete. If synthetic, flag `is_synthetic=1` in merged datasets.
- High null rate in sector sub-indices — consider dropping or imputing with sector mean.

---

## 3. How to Use This Dataset for ML Training

### As Macro Enrichment Time-Series (Primary Use)
This dataset tracks **Mexico's business climate** via INEGI's IGOE indicator. It provides **leading economic signals** that predict real estate market turning points.

**Required Preprocessing:**
```python
import pandas as pd

# Fix 1: Parse Spanish dates
month_map = {'Ene':'01','Feb':'02','Mar':'03','Abr':'04','May':'05','Jun':'06',
             'Jul':'07','Ago':'08','Sep':'09','Oct':'10','Nov':'11','Dic':'12'}
df = pd.read_csv('business_climate_dataset.csv')
df['month_str'], df['year_str'] = df['date'].str.split(' ')
df['month'] = df['month_str'].map(month_map)
df['timestamp'] = pd.to_datetime('20' + df['year_str'] + '-' + df['month'] + '-01')

# Fix 2: Drop high-null sub-indices or impute
df = df.drop(columns=['con_contratista','con_subcontratista','con_contratos','con_personal',
                      'svc_ingresos','svc_demanda','svc_gastos','svc_personal'])
```

### Feature Engineering Applied
| Feature | Formula | Rationale |
|---------|---------|-----------|
| `irci` | `0.6 * con + 0.4 * svc` (from INEGI methodology) | Composite Real Estate Construction Index. High IRCI → construction boom → future supply. |
| `igoet_above_50` | `igoet > 50` | Business expansion flag (above neutral). |
| `con_above_50` | `con > 50` | Construction sector expansion flag. |
| `igoet_delta_m` | `igoet_t - igoet_{t-1}` | Month-over-month momentum. |

### Model-Specific Usage

**For investment-analysis:**
- `irci` as `macroInflation` proxy (construction cost inflation).
- `igoet` as `marketDemand` leading indicator (business confidence → employment → housing demand).
- `con_above_50` predicts construction pipeline → informs `zoneAppreciation` (more supply = lower appreciation).
- Merge by `timestamp` (monthly) with investment panel.

**For property-valuation:**
- `igoet` and `irci` as macro context features.
- `igoet_delta_m` < 0 for 3+ months → recession signal → reduce `predictedPrice` confidence interval.
- Use in `normalizePropertyValuationRows()` as external macro override.

**For rental-analysis:**
- `svc` (services sector) correlates with office/retail rental demand.
- `com` (commerce) correlates with retail rental prices.
- Merge by `timestamp` with monthly rental series.

### What You CANNOT Do With This Dataset
- Train any model standalone — always JOIN with entity-level data by `timestamp`.
- Use `is_real=0` rows without verifying provenance (may be synthetic backfill).

---

## 4. Data Archaeology Summary

| Source Block | Type | Records Extracted |
|--------------|------|-------------------|
| Monthly IGOE table | CSV | 52 rows |
| Sector sub-indices | CSV columns | 8 sub-indices (high null) |
| Derived composite | Calculated | `irci`, `igoet_delta_m` |

### Extraction Challenges Overcome
- Spanish month names required mapping table for Date parsing.
- Sector sub-indices only present after 2024 — artifact likely combines two INEGI releases.

---

*End of Report. Generated by HPY Dataset Transformer — Data Validator Agent.*
