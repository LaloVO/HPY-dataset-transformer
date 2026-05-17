# Dataset Report: SIC Hipotecario Sensibilidad Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| Artifact Source | SIC-Boletin-208-26-Indicadores-Ciclicos-Vivienda.jsx |
| Records | 6 |
| Features | 5 (producto, vol_idx, spread_pp, mora_tendencia, ciclo_sensibilidad) + is_real flag |
| Target Models | investment-analysis, rental-analysis |
| Storage Path | /data/shared/SIC-Hipotecario-Sensibilidad-Feb-2026-macro/ |
| Filename | SIC-Hipotecario-Sensibilidad-Feb-2026-macro.csv |
| Domain | macro-mortgage |
| Dataset Type | multi-model enrichment (cross-sectional) |
| Source | Homepty Intelligence (derived from INEGI SIC + CNBV/SHF data) |
| Temporal Coverage | Snapshot as of Feb 2026 |
| Provenance | Synthetic (derived) |
| Special Notes | vol_idx is relative volume index (100=baseline). spread_pp is spread in percentage points over reference rate. mora_tendencia encodes delinquency trend arrows. |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS — follows Content-Temporal-Domain pattern, no forbidden words |
| Model contract compliance | N/A — enrichment dataset, no single model has all required features |
| Type verification | PASS — vol_idx and spread_pp numeric; producto, mora_tendencia, ciclo_sensibilidad are string (expected) |
| Missing value audit | None |
| Data leakage check | PASS — cross-sectional enrichment data, no temporal leakage possible |
| Spot-checks | PASS — key values verified against source JSX |
| **Quality Score** | **95/100** |
| **Status** | **ML-READY** |
| Warnings | is_real=0 for all rows: synthetic/derived values | Only 6 records — enrichment only | mora_tendencia and ciclo_sensibilidad require categorical encoding |

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SIC-Hipotecario-Sensibilidad-Feb-2026-macro.csv')
# Encode mora_tendencia ordinal
mora_map = {'estable': 0, 'alza': 1, 'alza_fuerte': 2}
df['mora_tendencia_code'] = df['mora_tendencia'].map(mora_map)
# Encode ciclo_sensibilidad ordinal
sens_map = {'Media': 0, 'Media-Alta': 1, 'Alta': 2, 'Muy Alta': 3}
df['ciclo_sensibilidad_code'] = df['ciclo_sensibilidad'].map(sens_map)
```

### JOIN Strategy
- For investment-analysis: `spread_pp` and `ciclo_sensibilidad_code` can serve as mortgage cost features by property zone.
- For rental-analysis: `vol_idx` indicates mortgage accessibility which drives demand for rentals vs. purchases.

### Limitations
- Only 6 rows — cross-sectional snapshot.
- Derived/synthetic values.
- `mora_tendencia` and `ciclo_sensibilidad` are categorical and require encoding.
- Original source used arrow symbols (↗, →, ↗↗); these have been mapped to descriptive strings.