# INFONAVIT Estructura Urbana Monocéntrica Q4-2025

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source** | INFONAVIT Infografía Interactiva Q4-2025 (Sección 03) |
| **Records** | 8 (one per city) |
| **Features** | 13 columns including population, density, price gradient, model classification |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Domain** | macro-spatial / macro-urban |
| **Storage Path** | `/data/shared/INFONAVIT-Estructura-Urbana-Monocentrica-Q4-2025-macro/` |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — `INFONAVIT-Estructura-Urbana-Monocentrica-Q4-2025-macro.csv` |
| **Model Contract** | PASS — Enrichment dataset; density/price/income gradients map to zoneDensity, locationScore proxies |
| **Type Verification** | PASS — Numeric cols (poblacion_m, extension_radio_km, gradient flags); string cols for labels |
| **Null Audit** | densidad_centro_hab_km2: 5/8 nulls; percentil_salarial_centro: 6/8 nulls; extension_radio_km: 3/8 nulls. Sparse but structural — not all cities have all metrics. |
| **Data Leakage** | NONE — Cross-sectional 2024 data; no temporal prediction leakage |
| **Spot-Checks** | Values verified: CDMX 20.7M, GDL 5.0M, MTY 4.9M, TIJ 2.2M; model scores (1/3, 2/3, 3/3, 0/3, 0.5/3) match source |
| **Quality Score** | **85/100** — completeness 70% (many nulls), type_accuracy 95%, record_count 65% (8 cities), no_leakage 100%, filename_valid 100% |
| **Required Fixes** | None |
| **Warnings** | See below |

**Warnings:**
1. Only 8 records (one per city) — enrichment only, insufficient for standalone ML training
2. Null values in densidad_centro_hab_km2 (5/8 rows) — not all cities have density data
3. puntuacion_modelo is a string ('1/3', '2/3', '3/3') — requires encoding for ML
4. tipo_modelo is categorical (Monocentrica/Mixta/Policentrica) — requires one-hot encoding
5. precio_vs_prom is a descriptive string, not numeric — requires parsing for ML

## 3. How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv("INFONAVIT-Estructura-Urbana-Monocentrica-Q4-2025-macro.csv")
# Binary gradient flags (0/1) indicate monocentric model compliance per variable
# tipo_modelo: Monocentrica, Mixta, Policentrica — requires one-hot encoding for ML
```

### JOIN Strategy
- JOIN with `DVH-MX-Cluster-NSE-Demanda-Vivienda-2026-macro` on `ciudad` for socioeconomic enrichment
- JOIN with `SHF-Precios-Vivienda-Ciudades` on `ciudad` for price validation
- JOIN with `IGPERSE-Ciudades-Normalizado-2018-2026-macro` on `ciudad` for income verification

### Model Usage
- **semantic-search**: `densidad_gradiente`, `precio_gradiente`, `ingreso_gradiente` → `locationScore` proxy per city
- **investment-analysis**: `tipo_modelo` → `zoneAppreciation` heuristic (Policéntrica = higher appreciation risk)
- **property-valuation**: `densidad_centro_hab_km2` → `zoneDensity` normalization factor per city

### Limitations
- Only 8 cities — insufficient for standalone ML training
-precio_vs_prom and percentil_salarial_centro are string-coded, require parsing
- Population data is approximate (e.g., 20.7M for CDMX metro area)