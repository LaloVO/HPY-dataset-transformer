# INFONAVIT Perspectivas Macro 2025-2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source** | INFONAVIT Infografía Interactiva Q4-2025 (Sección 06 + Hero KPIs) |
| **Records** | 5 (projections) + 6 (KPI snapshot) |
| **Features** | 8 columns (projections) / 6 columns (KPIs) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-projections / macro-snapshot |
| **Storage Path** | `/data/shared/INFONAVIT-Perspectivas-Macro-2025-2026-macro/` |
| **Sub-files** | INFONAVIT-Perspectivas-Macro-2025-2026-macro.csv, INFONAVIT-KPI-Snapshot-Q4-2025-macro.csv |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — Both filenames follow `[Content-Words]-[Temporal]-[Domain].csv` convention |
| **Model Contract** | PASS — Enrichment dataset; macroGDP, macroInflation, macroInterestRate available |
| **Type Verification** | PASS — Numeric columns properly typed; is_real flag correctly set (0 for projections) |
| **Null Audit** | diferencia_pp: 1/5 nulls (Empleos IMSS — different unit, cannot compute pp); delta_pct: 2/6 nulls (PIB and Inflacion lack delta in KPI) — structural |
| **Data Leakage** | NONE — Projections (is_real=0) clearly separated from observed data (is_real=1) |
| **Spot-Checks** | Values verified: PIB 0.8%, inflation 3.69%, Banxico 7.00%, Banxico projection 6.25%/6.50% |
| **Quality Score** | **92/100** — completeness 90%, type_accuracy 98%, record_count 70% (small but valid enrichment), no_leakage 100%, filename_valid 100% |
| **Required Fixes** | None |
| **Warnings** | See below |

**Warnings:**
1. All projection rows have is_real=0 (forecasts, not observed data)
2. Only 5 projection rows + 6 KPI rows — enrichment only, not standalone ML training data
3. diferencia_pp uses different units across rows (percentage points, absolute numbers, pb)
4. KPI snapshot has null in delta_pct for PIB Mexico and Inflacion (no delta available in source)

## 3. How to Use

### Preprocessing
```python
import pandas as pd
proj = pd.read_csv("INFONAVIT-Perspectivas-Macro-2025-2026-macro.csv")
kpi = pd.read_csv("INFONAVIT-KPI-Snapshot-Q4-2025-macro.csv")
# All is_real=0 in projections (forecasts, not observed data)
# KPI snapshot uses is_real=1 for observed values
```

### JOIN Strategy
- **Projections + Banxico rates**: JOIN on time period for macro context
- **KPI snapshot**: CROSS JOIN with any dataset needing macroInflation/macroInterestRate baseline
- **Risk factors**: JOIN from parent dataset `INFONAVIT-Factores-Riesgo-Catalizadores-2026-macro.csv`

### Model Usage
- **investment-analysis**: `tasa_banxico_2026_infonavit` → `macroInterestRate`, `inflacion_inpc_2026_infonavit` → `macroInflation`
- **property-valuation**: `pib_real_2026_infonavit` → `macroGDP`
- **rental-analysis**: `tipo_cambio_2026_infonavit` → exchange rate context for rental forecasts

### Limitations
- Only 5 projection rows — insufficient for standalone ML
- `diferencia_pp` uses different units per row (percentage points vs absolute)
- All projection rows have is_real=0