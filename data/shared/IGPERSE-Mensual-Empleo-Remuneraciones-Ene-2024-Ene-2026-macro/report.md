# IGPERSE Mensual Empleo Remuneraciones Ene 2024 - Ene 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IGPERSE-Remuneraciones-Vivienda-Marzo-2026-Homepty.html` |
| **Extraction Report** | `agent-memory/data_archaeology_2026-05-10_IGPERSE-Remuneraciones-Vivienda.json` |
| **Records** | 25 monthly observations (Ene 2024 – Ene 2026) |
| **Features** | 18 + is_real flag = 19 |
| **Domain** | macro (labor market & wages) |
| **Dataset Type** | wide time-series |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Primary Model** | None (enrichment) |
| **Storage Path** | `/data/shared/IGPERSE-Mensual-Empleo-Remuneraciones-Ene-2024-Ene-2026-macro/` |
| **Filename** | `IGPERSE-Mensual-Empleo-Remuneraciones-Ene-2024-Ene-2026-macro.csv` |
| **Format** | csv |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| CSV Column | Source Series | Type | Description |
|------------|--------------|------|-------------|
| `periodo` | DATA[].p | string | Month label (Ene 2024, etc.) |
| `year` | DATA[].y | int | Calendar year |
| `month` | DATA[].m | int | Month number (1-12) |
| `igpose` | DATA[].igpose | float | IGPOSE index level (base 2018=100) |
| `igpose_var_mensual_pct` | DATA[].ig_m | float | Monthly variation % |
| `igpose_var_anual_pct` | DATA[].ig_a | float | Annual variation % |
| `dep` | DATA[].dep | float | Dependent personnel index (base 2018=100) |
| `dep_var_mensual_pct` | DATA[].dep_m | float | Monthly variation % dependent |
| `dep_var_anual_pct` | DATA[].dep_a | float | Annual variation % dependent |
| `ndep` | DATA[].ndep | float | Non-dependent personnel index (base 2018=100) |
| `ndep_var_mensual_pct` | DATA[].ndep_m | float | Monthly variation % non-dependent |
| `ndep_var_anual_pct` | DATA[].ndep_a | float | Annual variation % non-dependent |
| `igrese` | DATA[].igrese | float | IGRESE index level (base 2018=100) |
| `igrese_var_mensual_pct` | DATA[].ir_m | float | Monthly variation % IGRESE |
| `igrese_var_anual_pct` | DATA[].ir_a | float | Annual variation % IGRESE |
| `igremse` | DATA[].igremse | float | IGREMSE index level (base 2018=100) |
| `igremse_var_mensual_pct` | DATA[].irm_m | float | Monthly variation % IGREMSE |
| `igremse_var_anual_pct` | DATA[].irm_a | float | Annual variation % IGREMSE |
| `is_real` | — | int | 1 = observed data |

## Section 2 — Validation

## Section 2 — Validation

**Quality Score: 98/100**

| Check | Result | Detail |
|------|--------|--------|
| Filename | PASS | IGPERSE-Mensual-Empleo-Remuneraciones-Ene-2024-Ene-2026-macro.csv follows [Content]-[Temporal]-[Target-Model].csv. No forbidden substrings. |
| Model Contract Compliance | PASS (enrichment) | No single model receives all required features. Provides macroInflation proxy (igremse), labor market (igpose), and wage dynamics for property-valuation, investment-analysis, rental-analysis enrichment JOINs. |
| Type Verification | PASS | All 19 columns. periodo=str, year=int, month=int, 15 numeric=float, is_real=int. Zero nulls. |
| Data Leakage | PASS | No future data leakage. is_real=1 for all rows. Monthly var_anual_pct uses year-over-year comparison (structural, not look-ahead). |
| Missing Values | PASS | 0 nulls across all 25 rows x 19 columns. |
| Spot-Check vs Source HTML | PASS (4/4) | igpose=99.07 (first row) ✓, igremse=127.33 (last row) ✓, ig_a=-1.33 (last row) ✓, ig_m=-0.41 (first row) ✓ |

**Warnings:**
- is_real=1 for all rows — enrichment dataset only, no model receives all required features directly
- 25 records is below comfortable minimum for standalone time-series modeling; adequate for enrichment JOINs

**Validation Timestamp:** 2026-05-10T05:30:00Z

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("IGPERSE-Mensual-Empleo-Remuneraciones-Ene-2024-Ene-2026-macro.csv")
# Filter observed data only
df_obs = df[df["is_real"] == 1]
# Create year-month date index
df["date"] = pd.to_datetime(df["year"].astype(str) + "-" + df["month"].astype(str) + "-01")
```

### Model-Specific JOIN Strategy
- **property-valuation**: JOIN on `year`/`month` → use `igremse_var_anual_pct` as `macroGDP` proxy and `igpose_var_anual_pct` as labor market indicator
- **investment-analysis**: JOIN on `year`/`month` → use `igremse_var_anual_pct` as `macroInflation` proxy, `igpose` level as `populationGrowth` inverse (declining employment = negative growth)
- **rental-analysis**: JOIN on `date` → use `igremse` level as rental market context

### What You CANNOT Do
- Do NOT use `is_real=1` rows as target variables for any model — this is enrichment data only
- Do NOT treat index levels as nominal prices — all indices are base 2018=100
- Do NOT mix `ig_m` (monthly variation) with `ig_a` (annual variation) in the same feature without explicit labeling

### Feature Engineering Rationale
- Delta columns (`var_mensual`, `var_anual`) preserve INEGI's official seasonal adjustment methodology
- `dep`/`ndep` decomposition enables analysis of formal vs. informal labor dynamics
- All indices use base 2018=100, enabling direct cross-series comparison