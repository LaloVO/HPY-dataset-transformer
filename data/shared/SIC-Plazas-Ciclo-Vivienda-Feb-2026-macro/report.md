# Dataset Report: SIC Plazas Ciclo Vivienda Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| Artifact Source | SIC-Boletin-208-26-Indicadores-Ciclicos-Vivienda.jsx |
| Records | 8 |
| Features | 6 (plaza, coinc_local, adel_local, vivienda_idx, renta_idx, hipot_idx) + is_real flag |
| Target Models | investment-analysis, property-valuation, rental-analysis, semantic-search |
| Storage Path | /data/shared/SIC-Plazas-Ciclo-Vivienda-Feb-2026-macro/ |
| Filename | SIC-Plazas-Ciclo-Vivienda-Feb-2026-macro.csv |
| Domain | macro-spatial |
| Dataset Type | multi-model enrichment (cross-sectional) |
| Source | Homepty Intelligence (estimated from ITAEE + IMSS subnational + INEGI SIC) |
| Temporal Coverage | Snapshot as of Feb 2026 |
| Provenance | Synthetic (derived estimates) |
| Special Notes | coinc_local and adel_local are estimated local cyclical indices (100=long-run trend). vivienda_idx, renta_idx, hipot_idx are estimated housing market indices (100=long-run trend). |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS — follows Content-Temporal-Domain pattern, no forbidden words |
| Model contract compliance | N/A — enrichment dataset, no single model has all required features |
| Type verification | PASS — all index columns numeric; plaza is string (expected) |
| Missing value audit | None |
| Data leakage check | PASS — cross-sectional enrichment data, no temporal leakage possible |
| Spot-checks | PASS — key values verified against source JSX |
| **Quality Score** | **100/100** |
| **Status** | **ML-READY** |
| Warnings | is_real=0 for all rows: synthetic/derived estimates from Homepty | Only 8 records — cross-sectional snapshot, insufficient for standalone ML training |

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SIC-Plazas-Ciclo-Vivienda-Feb-2026-macro.csv')
# Derived features: above_trend flags
df['coinc_above_50'] = (df['coinc_local'] >= 100).astype(int)
df['adel_above_50'] = (df['adel_local'] >= 100).astype(int)
# Phase classification
df['phase'] = df.apply(lambda r: 
    'Expansion' if r['coinc_local'] >= 100 and r['adel_local'] > r['coinc_local'] else
    'Desaceleracion' if r['coinc_local'] >= 100 else
    'Recuperacion' if r['adel_local'] >= 100 else 'Contraccion', axis=1)
```

### JOIN Strategy
- For property-valuation: `vivienda_idx` maps to `zoneAppreciation` by plaza.
- For investment-analysis: `hipot_idx` and `renta_idx` map to `marketDemand` and vacancy proxies.
- For rental-analysis: `renta_idx` directly enriches rental demand modeling by zone.
- For semantic-search: `plaza` maps to `zoneId`; indices can populate `locationScore`, `investmentPotential`.

### Limitations
- Only 8 rows (one per plaza) — cross-sectional snapshot.
- All index values are estimates by Homepty, not official INEGI data.
- Plazas are broad metropolitan areas, not granular enough for property-level modeling without further disaggregation.