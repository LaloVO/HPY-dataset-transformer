# IGPERSE Brecha Vivienda Ingreso Q1 2022 - Q1 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IGPERSE-Remuneraciones-Vivienda-Marzo-2026-Homepty.html` |
| **Extraction Report** | `agent-memory/data_archaeology_2026-05-10_IGPERSE-Remuneraciones-Vivienda.json` |
| **Records** | 17 quarterly observations (Q1 2022 – Q1 2026) |
| **Features** | 8 |
| **Domain** | macro (housing affordability) |
| **Dataset Type** | wide time-series |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Primary Model** | None (enrichment) |
| **Storage Path** | `/data/shared/IGPERSE-Brecha-Vivienda-Ingreso-Q1-2022-Q1-2026-macro/` |
| **Filename** | `IGPERSE-Brecha-Vivienda-Ingreso-Q1-2022-Q1-2026-macro.csv` |
| **Format** | csv |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| CSV Column | Source | Type | Description |
|------------|--------|------|-------------|
| `quarter` | qLabels | string | Quarter label (Q1 2022, etc.) |
| `year` | parsed | int | Calendar year |
| `q_num` | parsed | int | Quarter number (1-4) |
| `pti_cdmx` | pti_cdmx | float | Price-to-Income ratio CDMX |
| `pti_monterrey_zm` | pti_mty | float | Price-to-Income ratio Monterrey ZM |
| `pti_guadalajara_zm` | pti_gdl | float | Price-to-Income ratio Guadalajara ZM |
| `meses_ingreso_cdmx` | months_needed | int | Months of income needed to buy median home CDMX |
| `is_real` | — | int | 1 = observed data |

## Section 2 — Validation

## Section 2 — Validation

**Quality Score: 96/100**

| Check | Result | Detail |
|------|--------|--------|
| Filename | PASS | IGPERSE-Brecha-Vivienda-Ingreso-Q1-2022-Q1-2026-macro.csv follows convention. No forbidden substrings. |
| Model Contract Compliance | PASS (enrichment) | PTI ratios serve as zoneAppreciation/macroGDP proxies for enrichment. Not a standalone training dataset for any model. |
| Type Verification | PASS | quarter=str, year=int, q_num=int, pti_*=float, meses_ingreso_cdmx=int, is_real=int. Zero nulls. |
| Data Leakage | PASS | All historical quarterly data (Q1 2022 – Q1 2026). No look-ahead. |
| Missing Values | PASS | 0 nulls across all 17 rows x 8 columns. |
| Spot-Check vs Source HTML | PASS (3/3) | pti_cdmx=7.8 (Q1 2022) ✓, pti_cdmx=9.1 (Q1 2026) ✓, meses_ingreso_cdmx=109 (last row) ✓ |

**Warnings:**
- Quarterly frequency — requires temporal alignment for monthly model JOINs
- 17 records — adequate for trend enrichment but below comfortable minimum for standalone time-series
- PTI values are estimated from SHF index and IGREMSE, not directly observed per property

**Validation Timestamp:** 2026-05-10T05:30:00Z

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("IGPERSE-Brecha-Vivienda-Ingreso-Q1-2022-Q1-2026-macro.csv")
# Create date index from quarter
df["date"] = pd.PeriodIndex(df["year"].astype(str) + "Q" + df["q_num"].astype(str), freq="Q")
```

### Model-Specific JOIN Strategy
- **property-valuation**: JOIN on quarter → `pti_cdmx` maps to zone-level affordability (higher PTI = less accessible)
- **investment-analysis**: JOIN on quarter → `meses_ingreso_cdmx` / 12 ≈ `zoneAppreciation` direction (higher months = appreciation likely continuing)
- **rental-analysis**: JOIN on quarter → PTI trends indicate rental demand pressure (higher PTI → more renters)

### What You CANNOT Do
- Do NOT use PTI ratios as direct property prices — they are ratios
- Do NOT use quarterly data with monthly joins without temporal alignment
- PTI values are estimated from SHF index and IGREMSE, not directly observed per-property