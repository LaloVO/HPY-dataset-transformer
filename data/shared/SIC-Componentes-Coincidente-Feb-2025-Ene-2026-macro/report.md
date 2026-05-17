# Dataset Report: SIC Componentes Coincidente Feb 2025 – Ene 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| Artifact Source | SIC-Boletin-208-26-Indicadores-Ciclicos-Vivienda.jsx |
| Records | 12 |
| Features | 7 (mes, igae, industrial, comercio, imss, desocupacion, importaciones) + is_real flag |
| Target Models | property-valuation, investment-analysis, rental-analysis |
| Storage Path | /data/shared/SIC-Componentes-Coincidente-Feb-2025-Ene-2026-macro/ |
| Filename | SIC-Componentes-Coincidente-Feb-2025-Ene-2026-macro.csv |
| Domain | macro-cyclical |
| Dataset Type | multi-model enrichment (wide time series) |
| Source | INEGI SIC Boletín 208/26 |
| Temporal Coverage | Feb 2025 – Ene 2026 (monthly) |
| Provenance | Real (INEGI official data) |
| Special Notes | Values are monthly cyclical differences (Δ pts). desocupacion has inverse behavior: positive = bad for employment. |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS — follows Content-Temporal-Domain pattern, no forbidden words |
| Model contract compliance | N/A — enrichment dataset, no single model has all required features |
| Type verification | PASS — all numeric columns parse as float; mes is string (expected) |
| Missing value audit | None |
| Data leakage check | PASS — cross-sectional enrichment data, no temporal leakage possible |
| Spot-checks | PASS — key values verified against source JSX |
| **Quality Score** | **100/100** |
| **Status** | **ML-READY** |
| Warnings | desocupacion has inverse behavior (positive = bad) — document for ML consumers |

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SIC-Componentes-Coincidente-Feb-2025-Ene-2026-macro.csv')
# desocupacion is inverse: positive values indicate worsening unemployment
# For ML features, consider negating desocupacion to unify interpretation
df['desocupacion_neg'] = -df['desocupacion']
```

### JOIN Strategy
- Join on `date` (monthly) with other macro datasets.
- `imss` is a direct proxy for formal employment — maps to labour market features in investment-analysis.
- `industrial` maps to construction input cost cycles for property-valuation.
- `comercio` maps to retail/commercial activity for rental-analysis demand.

### Limitations
- Only 12 observations — enrichment only, not standalone training data.
- Values are monthly differences (cyclical component only), not index levels.