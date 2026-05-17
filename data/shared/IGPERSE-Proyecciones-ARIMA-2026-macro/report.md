# IGPERSE Proyecciones ARIMA 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IGPERSE-Remuneraciones-Vivienda-Marzo-2026-Homepty.html` |
| **Extraction Report** | `agent-memory/data_archaeology_2026-05-10_IGPERSE-Remuneraciones-Vivienda.json` |
| **Records** | 36 (12 months x 3 scenarios) |
| **Features** | 6 |
| **Domain** | macro (forecasting) |
| **Dataset Type** | long scenario projections |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Primary Model** | None (enrichment) |
| **Storage Path** | `/data/shared/IGPERSE-Proyecciones-ARIMA-2026-macro/` |
| **Filename** | `IGPERSE-Proyecciones-ARIMA-2026-macro.csv` |
| **Format** | csv |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| CSV Column | Source | Type | Description |
|------------|--------|------|-------------|
| `month` | projMonths | string | Month label (Ene-Dic) |
| `month_num` | parsed | int | Month number (1-12) |
| `scenario` | base/optimista/adverso | string | Forecast scenario |
| `igpose_projected` | proj_igpose_* | float | Projected IGPOSE level (base 2018=100) |
| `igremse_projected` | proj_igremse_* | float | Projected IGREMSE level (base 2018=100) |
| `is_real` | — | int | 0 = projected data |

## Section 2 — Validation

## Section 2 — Validation

**Quality Score: 95/100**

| Check | Result | Detail |
|------|--------|--------|
| Filename | PASS | IGPERSE-Proyecciones-ARIMA-2026-macro.csv follows convention. No forbidden substrings. |
| Model Contract Compliance | PASS (enrichment) | Projections provide forward-looking macro context for investment-analysis and rental-analysis. |
| Type Verification | PASS | month=str, month_num=int, scenario=str, igpose_projected=float, igremse_projected=float, is_real=int(0). Zero nulls. |
| Data Leakage | PASS (with caveat) | is_real=0 for all rows. Projections start from observed Jan 2026. Use base scenario for standard enrichment; optimista/adverso for sensitivity. |
| Missing Values | PASS | 0 nulls across all 36 rows x 6 columns. |
| Spot-Check vs Source HTML | PASS (2/2) | igpose_projected=97.87 (base, Ene) ✓, igremse_projected=131.4 (base, Dic) ✓ |

**Warnings:**
- is_real=0 for all rows — all values are projected/forecast, not observed
- 36 rows = 12 months x 3 scenarios; filtering by scenario='base' recommended for standard enrichment
- Scenario probabilities not included (base~55%, optimista~15%, adverso~30%)

**Validation Timestamp:** 2026-05-10T05:30:00Z

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("IGPERSE-Proyecciones-ARIMA-2026-macro.csv")
# Filter base scenario only for standard enrichment
df_base = df[df["scenario"] == "base"]
# Or pivot to wide format for all scenarios
df_wide = df.pivot(index="month_num", columns="scenario", values=["igpose_projected", "igremse_projected"])
```

### Model-Specific JOIN Strategy
- **property-valuation**: JOIN on month → use base scenario `igremse_projected` as `macroGDP` proxy for 2026 forward-looking estimates
- **investment-analysis**: JOIN on month + scenario → use optimistic vs. adverse scenarios for sensitivity analysis of `zoneAppreciation`
- **rental-analysis**: JOIN on month → `igremse_projected` as rental market forecast input

### What You CANNOT Do
- All rows have `is_real=0` — these are projections, not observed data
- Do NOT combine with observed historical data without clear labeling
- Scenario probabilities are not included (base=~55%, optimista=~15%, adverso=~30% per editorial)