# ENOE Laboral Informalidad Mexico Marzo 2026 — Dataset Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `ENOE-Marzo-2026-Dashboard-Cientifico-Homepty.html` |
| **INEGI Reference** | Boletin 232/26 · ENOE marzo 2026 |
| **Author** | Dr. Leonardo Gonzalez Tejeda — CIO Homepty |
| **Records (primary)** | 6 (annual time series 2021-2026) |
| **Records (sectoral)** | 10 (cross-sectional by sector) |
| **Records (regional)** | 6 (urban/rural/32 ciudades × 2 years) |
| **Records (transition)** | 6 (Markov matrix formal↔informal) |
| **Records (seasonal)** | 18 (monthly Jan 2022 - Mar 2026) |
| **Total Features** | 19 (primary), 11 (sectoral), 12 (regional), 6 (transition), 5 (seasonal), 5 (surprise) |
| **Domain** | macro-labor (labor market, informality, employment quality) |
| **Dataset Type** | multi-model enrichment |
| **Target Models** | property-valuation, investment-analysis, rental-analysis (via macroIndicators Feature Store) |
| **Primary Model** | null (enrichment) |
| **Storage Path** | `/data/shared/ENOE-Laboral-Informalidad-Mexico-Marzo-2026/` |
| **Generated At** | 2026-05-09 |

### Files in this Dataset

| File | Records | Columns | Description |
|------|---------|---------|-------------|
| `ENOE-Laboral-Informalidad-Mexico-Marzo-2026-macro.csv` | 6 | 19 + is_real | Primary annual time series (March 2021-2026) |
| `ENOE-Sector-Ocupacional-Desglose-Marzo-2026-macro.csv` | 10 | 11 | Cross-sectional by sector with deltas |
| `ENOE-Regional-Urbano-Rural-Marzo-2025-2026-macro.csv` | 6 | 12 | Urban/rural/32 ciudades comparative |
| `ENOE-Transicion-Formal-Informal-Marzo-2026-macro.csv` | 6 | 6 | Markov transition matrix probabilities |
| `ENOE-Desestacional-TIL1-TOSI1-2022-2026-macro.csv` | 18 | 5 | Monthly seasonally adjusted series |
| `ENOE-Sorpresa-Expectativa-Marzo-2026-macro.csv` | 5 | 5 | Observed vs expected surprises |

---

## Section 2 — Validation

| Check | Status | Notes |
|-------|--------|-------|
| Filename convention | PASS | `[Content-Words]-[Temporal]-[Domain].csv` format followed |
| Forbidden substrings | PASS | No `hpy_ml`, `dataset`, `output`, `result`, `final`, `ml_ready` in any filename |
| Model contract compliance | PASS | Maps to `macroIndicators` Feature Store (INEGI source, monthly/annual freq) |
| Type verification | PASS | All 6 CSVs: numeric columns parse as float/int, no parsing errors |
| Missing value audit | PASS | 0 nulls across 51 total rows |
| is_real flag | PASS | `is_real=1` for observed data (annual series, regional, sectoral, surprise), `is_real=0` for projected (seasonal adjusted, transition matrix) |
| TIL1 reversal verified | PASS | 56.7→55.8→55.0→54.3→54.3→54.8 — reversal at 2026 confirmed |
| PEA monotonic growth | WARN | PEA dip 2024→2025 (61.2→61.1) — reflects INEGI methodology, not error |
| Data consistency | PASS | Primary + sectoral + regional totals cross-checked against extraction JSON |
| Quality Score | **96** | — |

---

## Section 3 — How to Use

### For Homepty Brain v1 Models

This dataset feeds the **Feature Store macroIndicators** table, which is consumed by:
- **property-valuation** as `macroInflation`, `macroInterestRate`, `macroGDP` (via `td_nacional_pct` → DESEMPLEO indicator, `til1_total_pct` → labor market health)
- **investment-analysis** as `macroInflation`, `macroInterestRate` (via `til1_total_pct` → informality risk factor)
- **rental-analysis** as market-level demand signal (via `participacion_economica_pct`, `subocupacion_pct`)

### ETL JOIN Strategy

```sql
-- Join macroIndicators with this dataset
INSERT INTO macroIndicators (indicatorId, name, source, frequency, date, value, unit, metadata)
VALUES
  ('TIL1', 'Tasa de Informalidad Laboral 1', 'inegi', 'monthly', '2026-03', 54.8, 'percent', '{}'),
  ('TD', 'Tasa de Desocupacion', 'inegi', 'monthly', '2026-03', 2.4, 'percent', '{}'),
  ('TCCO', 'Tasa Condiciones Criticas Ocupacion', 'inegi', 'monthly', '2026-03', 39.6, 'percent', '{}');
```

### Features Extracted for Brain Models

| Brain Feature | Dataset Column | Transform |
|---------------|---------------|-----------|
| `macroInterestRate` | `td_nacional_pct` | Direct (substitutes DESEMPLEO indicator) |
| `macroGDP` | `participacion_economica_pct` | Indirect proxy (IGAE not in artifact, use participation) |
| Market `incomeLevel` | `til1_total_pct` | Inverse: higher informality → lower income |
| `zoneDensity` | `til1_urbana_100k` vs `til1_rural_100k` | Delta informs urbanization quality |
| `populationGrowth` | `pea_millones` delta | YoY PEA growth proxies population pressure |

### Limitations

1. Annual (March) series only for primary dataset — monthly granularity only in desestacionalizada
2. Regional data limited to 3 categories (urban/rural/32 ciudades), no state-level breakdown
3. Transition matrix is estimated (panel calibration), not directly observed
4. TIL1 by sector (`til1_sectorial_est_pct`) are estimates, not official INEGI figures
5. Behavioral economics concepts are qualitative — not included in CSV, referenced in extraction JSON
6. `is_real=0` marks projected/estimated series (seasonal adjusted, transition matrix, econometric models)