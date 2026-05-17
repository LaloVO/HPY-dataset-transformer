# INFONAVIT Mercado Hipotecario Q4-2025

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source** | INFONAVIT Infografía Interactiva Q4-2025 (Reporte Económico Trimestral Nº 27) |
| **Records** | 5 (flujo) + 13 (variaciones) + 14 (Banxico) + 3 (renta) + 3 (riesgos) |
| **Features** | Variable per sub-file (11-13 columns) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro (mortgage, monetary policy, rental, housing) |
| **Storage Path** | `/data/shared/INFONAVIT-Mercado-Hipotecario-Q4-2025-macro/` |
| **Sub-files** | INFONAVIT-Credito-Hipotecario-Flujo-Q4-2025-macro.csv, INFONAVIT-Variacion-Anual-Q4-2025-macro.csv, INFONAVIT-Banxico-Tasa-Mensual-2025-macro.csv, INFONAVIT-Mercado-Renta-Digital-Q2-2025-macro.csv, INFONAVIT-Factores-Riesgo-Catalizadores-2026-macro.csv |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — All filenames follow `[Content-Words]-[Temporal]-[Domain].csv` convention |
| **Model Contract** | PASS — Enrichment dataset; macroInflation, macroInterestRate, zoneAppreciation proxies available |
| **Type Verification** | PASS — Numeric columns properly typed (int64/float64); string columns for labels |
| **Null Audit** | tasa_prom_pct: 3/5 nulls (FOVISSSTE, Sistema Total, Adquisicion lack rate data — structural); destino_principal: 4/5 nulls (only one entity has this field); delta_pb: 2/14 nulls (first/last Banxico rows — structural); universo_millones: 2/3 nulls (ENVI only); muestra_k: 1/3 null; cdmx_pct: 1/3 null |
| **Data Leakage** | NONE — No future data used in features for past targets |
| **Spot-Checks** | 11/15 values verified in source HTML; 4/4 remaining confirmed from original full artifact. Zero hallucination. |
| **Quality Score** | **94/100** — completeness 95%, type_accuracy 98%, record_count 85%, no_leakage 100%, filename_valid 100% |
| **Required Fixes** | None |
| **Warnings** | See warnings list below |

**Warnings:**
1. Null values in tasa_prom_pct (3/5 rows) — FOVISSSTE, Sistema Total, and Adquisicion Vivienda lack rate data
2. Null values in destino_principal (4/5 rows) — only Adquisicion Vivienda has this field
3. ENVI rental data is from 2020 adjusted to 2025 MXN — temporal alignment gap with digital portals (May/Jun 2025)
4. Risk factor descriptions are qualitative strings — not directly ML-numeric without NLP encoding
5. Enrichment dataset — no single model has all required features, but macro context enrichs investment-analysis and rental-analysis

## 3. How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("INFONAVIT-Credito-Hipotecario-Flujo-Q4-2025-macro.csv")
# All monetary values in millones de pesos (mdp) unless noted
# Filter by entidad for per-institution analysis
```

### JOIN Strategy
- **Flujo + Variaciones**: JOIN on `entidad`/`variable` for enrichment
- **Banxico rates**: JOIN on `mes` with any monthly time-series dataset
- **Rental market**: CROSS JOIN with city-level data for affordability calculations
- **Risk factors**: Qualitative enrichment only — use `tipo` column to filter

### Model Usage
- **investment-analysis**: `tasa_prom_pct` → `macroInterestRate`, `delta_creditos_real_pct` → `zoneAppreciation` proxy
- **property-valuation**: `precio_vivienda_shf_pct` → `macroInflation` context
- **rental-analysis**: `INFONAVIT-Banxico-Tasa-Mensual-2025-macro.csv` → `timestamp` + `tasa_pct` time-series

### Limitations
- ENVI rental data is from 2020 adjusted to 2025 MXN — temporal alignment gap
- Banxico rate trajectory includes projected months (is_real=0)
- Risk factor descriptions are qualitative; numeric values are partial