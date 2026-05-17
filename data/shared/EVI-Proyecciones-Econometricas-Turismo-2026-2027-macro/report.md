# EVI Proyecciones Econometricas Turismo 2026-2027 macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EVI-Turismo-Vivienda-Mexico-Enero-2026-Homepty.html |
| **Records** | 7 |
| **Features** | 13 |
| **Target Models** | [rental-analysis, investment-analysis, property-valuation] |
| **Storage Path** | /data/shared/EVI-Proyecciones-Econometricas-Turismo-2026-2027-macro/ |
| **Filename** | EVI-Proyecciones-Econometricas-Turismo-2026-2027-macro.csv |
| **Domain** | macro-forecasting |
| **Quality Score** | (pending) |
| **Status** | PENDING_VALIDATION |

### Feature Mapping

| Column | Type | Source Series | Provenance |
|--------|------|---------------|------------|
| indicador | string (categorical) | Indicator name | Extracted from EVI projection series labels |
| real_ene2026 | numeric | Observed value January 2026 | INEGI observed baseline |
| proy_q2_2026_low | numeric | Q2 2026 low projection | ARIMA/SARIMA model forecast |
| proy_q2_2026_high | numeric | Q2 2026 high projection | ARIMA/SARIMA confidence band |
| proy_q3_2026_low | numeric | Q3 2026 low projection | ARIMA/SARIMA model forecast |
| proy_q3_2026_high | numeric | Q3 2026 high projection | ARIMA/SARIMA confidence band |
| proy_q4_2026_low | numeric | Q4 2026 low projection | ARIMA/SARIMA model forecast |
| proy_q4_2026_high | numeric | Q4 2026 high projection | ARIMA/SARIMA confidence band |
| proy_2026_low | numeric | Annual 2026 low projection | Model forecast annual |
| proy_2026_high | numeric | Annual 2026 high projection | Model forecast annual |
| escenario | string (categorical) | Scenario name | Analytical scenario classification |
| is_real | binary (0/1) | Observation flag | 0=projected, 1=observed (Jan 2026 only) |
| modelo | string (categorical) | Model type | SARIMA/ARIMA model identifier |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows [Content]-[Temporal]-[Domain].csv pattern |
| **Model Contract** | N/A — enrichment dataset, not direct model input |
| **Type Verification** | ✅ PASS — all numeric columns parse correctly |
| **Missing Values** | 0% null overall |
| **Data Leakage** | ✅ No leakage — future projections flagged with is_real=0 |
| **Spot-Check** | PASS — values found in source HTML |
| **Quality Score** | 85/100 |

### Required Fixes
None.

### Warnings
- Enrichment dataset — no single model has all required features, but provides valuable macro context
- Only 7 records; enrichment datasets acceptable at this size but consider merging for model training
- All rows is_real=0 (projected forecasts, not observed); escenario is categorical

Validation timestamp: 2026-05-10T12:00:00Z

## Section 3 — How to Use

**Join with model datasets:** Join on `indicador` to macro time-series enrichment tables for forward-looking tourism context. Use `real_ene2026` as the observed baseline and projection bands for scenario analysis in investment-analysis models.

**What you CANNOT do with this dataset:**
- Cannot use `is_real=0` projection rows as observed data in model training without explicit downweighting.
- Cannot use projection bands (`_low`/`_high`) as point estimates — these are confidence intervals.
- Cannot mix scenarios (base, optimista, adverso) as independent observations.
- Only 7 records — enrichment reference only, not standalone training data.
- `modelo` contains SARIMA parameters in string format; requires parsing for model diagnostics.

**Feature engineering notes:**
- `real_ene2026` is the only observed value; all projections are forward-looking estimates.
- Projection bands (`_low`/`_high`) can be used for uncertainty quantification in risk models.
- `escenario` is categorical — requires encoding. Filter by scenario for scenario-specific analysis.
- Consider computing midpoint of `_low`/`_high` pairs for expected value estimates.
- Combine with EVI-Flujos-Mensuales for temporal enrichment (observed history + projections).