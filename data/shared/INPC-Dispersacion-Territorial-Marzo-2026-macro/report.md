# Dataset: INPC Dispersión Territorial Marzo 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-Marzo-2026-Tablero-Analitico-Homepty.html` |
| **Records** | 30 (cities + states), 6 (range summary) |
| **Features** | tipo, entidad, var_mensual_pct, is_real |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Domain** | macro-inflation / spatial |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/INPC-Dispersacion-Territorial-Marzo-2026-macro/` |
| **Generated At** | 2026-05-10 |

### Sub-files
| File | Records | Description |
|------|---------|-------------|
| `INPC-Dispersacion-Territorial-Marzo-2026-macro.csv` | 30 | 10 estados + 20 ciudades con variación mensual Marzo 2026 |
| `INPC-Rango-Territorial-Marzo-2026-macro.csv` | 6 | Rangos (min/nacional/max) para ciudades y entidades |

## 2. Validation

*Pending — Data Validator will populate this section.*

## 3. How to Use

### JOIN Strategy
- **semantic-search**: Use `entidad` as zone identifier → map `var_mensual_pct` to `zoneId` inflation context
- **property-valuation**: JOIN by state/city name → enrich macroInflation with spatial dispersion
- **investment-analysis**: Use range data to compute `marketDemand` risk adjustments per geography

### Limitations
- Cross-sectional snapshot (single month). No time-series dimension in this dataset.
- City and state names use abbreviated forms. JOIN requires fuzzy matching or lookup tables.