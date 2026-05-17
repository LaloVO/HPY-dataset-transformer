# Dataset: INPC Vivienda & COICOP Marzo 2017-2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-Marzo-2026-Tablero-Analitico-Homepty.html` |
| **Records** | 10 (annual series), 13 (COICOP), 9 (services decomp), 3 (monthly services), 8 (housing KPIs) |
| **Features** | Variable per sub-file |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-inflation / housing |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/INPC-Vivienda-COICOP-Marzo-2017-2026-macro/` |
| **Generated At** | 2026-05-10 |

### Sub-files
| File | Records | Description |
|------|---------|-------------|
| `INPC-Vivienda-Serie-Anual-2017-2026-macro.csv` | 10 | Serie anual (Mar) de General, Subyacente, No Subyacente, Vivienda + spread |
| `INPC-COICOP-Marzo-2026-macro.csv` | 13 | 13 divisiones COICOP con var mensual y anual |
| `INPC-Servicios-Descomposicion-Marzo-2024-2026-macro.csv` | 3 | Descomposición de servicios: Vivienda, Educación, Otros (pp incidencia) |
| `INPC-Vivienda-Indicadores-Clave-Marzo-2026-macro.csv` | 8 | KPIs de vivienda para contexto inmobiliario |

## 2. Validation

*Pending — Data Validator will populate this section.*

## 3. How to Use

### JOIN Strategy
- **property-valuation**: JOIN `vivienda_anual` → `macroInflation`; JOIN `spread_general_vivienda_pp` → housing risk premium
- **investment-analysis**: JOIN COICOP categories → sector-level inflation for cost modeling
- **rental-analysis**: JOIN `Vivienda_Energ` COICOP → rental adjustment factor

### Limitations
- Annual series is March-only (point-in-time). For monthly granularity, use `INPC-Serie-Mensual-Componentes-2025-2026`.
- COICOP is a single cross-section (March 2026). No time dimension.
- Services decomposition only covers 3 data points (March 2024, 2025, 2026).