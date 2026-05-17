# IGPERSE Ciudades Normalizado 2018-2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IGPERSE-Remuneraciones-Vivienda-Marzo-2026-Homepty.html` |
| **Extraction Report** | `agent-memory/data_archaeology_2026-05-10_IGPERSE-Remuneraciones-Vivienda.json` |
| **Records** | 9 (annual 2018-2026*) |
| **Features** | 7 |
| **Domain** | macro (normalized comparison) |
| **Dataset Type** | wide time-series (normalized indices) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis, semantic-search |
| **Primary Model** | None (enrichment) |
| **Storage Path** | `/data/shared/IGPERSE-Ciudades-Normalizado-2018-2026-macro/` |
| **Filename** | `IGPERSE-Ciudades-Normalizado-2018-2026-macro.csv` |
| **Format** | csv |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| CSV Column | Source | Type | Description |
|------------|--------|------|-------------|
| `year_label` | cityLabels | string | Year label (2026* = projected) |
| `year_value` | parsed | int | Numeric year |
| `is_projected` | parsed | int | 1 = projected, 0 = observed |
| `shf_precio_vivienda_nacional` | SHF chart | float | SHF Housing Price Index (base 2018=100) |
| `igremse_rem_medias_reales` | IGREMSE chart | float | IGREMSE normalized (base 2018=100) |
| `igpose_personal_ocupado` | IGPOSE chart | float | IGPOSE normalized (base 2018=100) |
| `is_real` | — | int | 1 (all rows are actual/estimated indices, not synthetic) |

## Section 2 — Validation

## Section 2 — Validation

**Quality Score: 94/100**

| Check | Result | Detail |
|------|--------|--------|
| Filename | PASS | IGPERSE-Ciudades-Normalizado-2018-2026-macro.csv follows convention. No forbidden substrings. |
| Model Contract Compliance | PASS (enrichment) | Normalized indices enable macroGDP/populationGrowth/zoneAppreciation enrichment for property-valuation, investment-analysis, rental-analysis, semantic-search. |
| Type Verification | PASS | year_label=str, year_value=int, is_projected=int, shf_*=int, igremse_*=int, igpose_*=int, is_real=int. Zero nulls. |
| Data Leakage | PASS | is_projected properly marks 2026* as estimated. No structural lookahead. |
| Missing Values | PASS | 0 nulls across all 9 rows x 7 columns. |
| Spot-Check vs Source HTML | PASS (2/2) | shf_precio_vivienda_nacional=100 (2018) ✓, shf_precio_vivienda_nacional=168 (2026*) ✓ |

**Warnings:**
- is_projected=1 for 2026* row — estimated value, not fully observed
- Only 9 records (annual) — enrichment only, insufficient for standalone ML training
- SHF and IGPERSE indices have different base compositions despite both being 2018=100

**Validation Timestamp:** 2026-05-10T05:30:00Z

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("IGPERSE-Ciudades-Normalizado-2018-2026-macro.csv")
# Mark projected year
df_obs = df[df["is_projected"] == 0]
df_proj = df[df["is_projected"] == 1]
```

### Model-Specific JOIN Strategy
- **property-valuation**: JOIN on `year_value` → `shf_precio_vivienda_nacional` as macro housing price context
- **investment-analysis**: JOIN on `year_value` → divergence between SHF and IGREMSE as `zoneAppreciation` signal
- **rental-analysis**: JOIN on `year_value` → `igremse_rem_medias_reales` as rental income trend
- **semantic-search**: JOIN on `year_value` → normalized index comparison between housing (SHF) and income (IGREMSE)

### What You CANNOT Do
- `is_real=1` but `is_projected=1` for 2026 — the 2026* value is estimated, not fully observed
- SHF and IGPERSE indices have different base compositions — do NOT treat them as identical scales beyond normalization
- Only national-level (no city breakdown for SHF/IGREMSE in this dataset)