# Dataset Report: SIC Componentes Adelantado Mar 2025 – Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| Artifact Source | SIC-Boletin-208-26-Indicadores-Ciclicos-Vivienda.jsx |
| Records | 12 |
| Features | 7 (mes, empleo, confianza, bmv, tcr, tiie, sp500) + is_real flag |
| Target Models | property-valuation, investment-analysis, rental-analysis |
| Storage Path | /data/shared/SIC-Componentes-Adelantado-Mar-2025-Feb-2026-macro/ |
| Filename | SIC-Componentes-Adelantado-Mar-2025-Feb-2026-macro.csv |
| Domain | macro-cyclical |
| Dataset Type | multi-model enrichment (wide time series) |
| Source | INEGI SIC Boletín 208/26 |
| Temporal Coverage | Mar 2025 – Feb 2026 (monthly) |
| Provenance | Real (INEGI official data) |
| Special Notes | tcr and tiie have inverse behavior: negative values = favorable for MX economy (peso appreciation / rate cuts). |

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
| **Quality Score** | **95/100** |
| **Status** | **ML-READY** |
| Warnings | tcr and tiie have inverse behavior (negative = favorable for MX economy) — negate for intuitive ML features |

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SIC-Componentes-Adelantado-Mar-2025-Feb-2026-macro.csv')
# tcr and tiie are inverse indicators — negate for unified ML features
df['tcr_neg'] = -df['tcr']  # positive = peso appreciation (good)
df['tiie_neg'] = -df['tiie']  # positive = rate cuts (good for mortgages)
```

### JOIN Strategy
- `tiie` is the most relevant feature for mortgage rate modeling — directly maps to `macroInterestRate` in investment-analysis.
- `bmv` (BMV real cyclical component) maps to wealth effect features for property-valuation.
- `confianza` (business confidence) maps to `marketDemand` for investment-analysis.
- `tcr` (real exchange rate) maps to cross-border investment demand.

### Limitations
- Only 12 observations — enrichment only.
- Values are cyclical differences, not absolute index levels.
- tcr and tiie need sign inversion for intuitive ML interpretation.