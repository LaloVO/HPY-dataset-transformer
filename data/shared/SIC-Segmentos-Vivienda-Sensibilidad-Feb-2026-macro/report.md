# Dataset Report: SIC Segmentos Vivienda Sensibilidad Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| Artifact Source | SIC-Boletin-208-26-Indicadores-Ciclicos-Vivienda.jsx |
| Records | 5 |
| Features | 4 (segment, sensibilidad, cicloActual, impacto_pct) + is_real flag |
| Target Models | investment-analysis, rental-analysis, semantic-search |
| Storage Path | /data/shared/SIC-Segmentos-Vivienda-Sensibilidad-Feb-2026-macro/ |
| Filename | SIC-Segmentos-Vivienda-Sensibilidad-Feb-2026-macro.csv |
| Domain | macro-housing-cycle |
| Dataset Type | multi-model enrichment (cross-sectional) |
| Source | Homepty Intelligence (derived from INEGI SIC + structural analysis) |
| Temporal Coverage | Snapshot as of Feb 2026 |
| Provenance | Synthetic (derived) |
| Special Notes | impacto_pct is estimated % impact on each segment from the current business cycle position. |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS — follows Content-Temporal-Domain pattern, no forbidden words |
| Model contract compliance | N/A — enrichment dataset, no single model has all required features |
| Type verification | PASS — sensibilidad and impacto_pct numeric; segment and cicloActual are string (expected) |
| Missing value audit | None |
| Data leakage check | PASS — cross-sectional enrichment data, no temporal leakage possible |
| Spot-checks | PASS — key values verified against source JSX |
| **Quality Score** | **85/100** |
| **Status** | **ML-READY** |
| Warnings | is_real=0 for all rows: synthetic/derived values | Only 5 records — enrichment only | cicloActual is categorical, requires encoding |

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SIC-Segmentos-Vivienda-Sensibilidad-Feb-2026-macro.csv')
# cicloActual is a categorical — encode with ordinal mapping
phase_order = {'Contracción': 0, 'Desaceleración': 1, 'Estancamiento': 2, 'Resiliencia relativa': 3, 'Expansión moderada': 4}
df['cicloActual_code'] = df['cicloActual'].map(phase_order)
```

### JOIN Strategy
- Join with investment-analysis datasets by mapping `segment` → property type classification.
- For rental-analysis: `Renta Habitacional` row is directly relevant.
- For semantic-search: `sensibilidad` and `impacto_pct` can be zone-level enrichment features.

### Limitations
- Only 5 rows — cross-sectional snapshot.
- Derived/synthetic values.
- `cicloActual` is categorical and requires encoding for ML.