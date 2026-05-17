# Dataset Report: SIC Ciclo Vivienda Radar Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| Artifact Source | SIC-Boletin-208-26-Indicadores-Ciclicos-Vivienda.jsx |
| Records | 8 |
| Features | 3 (axis, value, benchmark) + is_real flag |
| Target Models | investment-analysis, property-valuation, rental-analysis |
| Storage Path | /data/shared/SIC-Ciclo-Vivienda-Radar-Feb-2026-macro/ |
| Filename | SIC-Ciclo-Vivienda-Radar-Feb-2026-macro.csv |
| Domain | macro-housing-cycle |
| Dataset Type | multi-model enrichment (cross-sectional) |
| Source | Homepty Intelligence (derived from INEGI SIC + structural analysis) |
| Temporal Coverage | Snapshot as of Feb 2026 |
| Provenance | Synthetic (derived, not directly observed from INEGI) |
| Special Notes | Values normalized 0–100, where 50 = neutral long-run trend position. is_real=0 for all rows. |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS — follows Content-Temporal-Domain pattern, no forbidden words |
| Model contract compliance | N/A — enrichment dataset, no single model has all required features |
| Type verification | PASS — value and benchmark numeric; axis is string (expected) |
| Missing value audit | None |
| Data leakage check | PASS — cross-sectional enrichment data, no temporal leakage possible |
| Spot-checks | PASS — key values verified against source JSX |
| **Quality Score** | **85/100** |
| **Status** | **ML-READY** |
| Warnings | is_real=0 for all rows: synthetic/derived values, not directly observed from INEGI | Only 8 records — enrichment only, insufficient for standalone ML training |

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SIC-Ciclo-Vivienda-Radar-Feb-2026-macro.csv')
# Values below 50 indicate contraction; above 50 indicate expansion
# Can be used as macro context features by pivoting to wide format
```

### JOIN Strategy
- Cross-sectional enrichment: join by date (Feb 2026 snapshot) to time-series macro datasets.
- `value` below 50 signals contraction for that dimension; use as binary feature `above_50`.
- For investment-analysis: `value` can serve as `marketDemand` proxy when mapped to housing dimensions.

### Limitations
- Only 8 rows (one per dimension) — cross-sectional snapshot, not time series.
- Derived/synthetic values, not directly observed from INEGI.
- Cannot be used standalone for ML training.