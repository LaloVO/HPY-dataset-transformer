# EVI Flujos Mensuales Turismo 2024-2026 macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EVI-Turismo-Vivienda-Mexico-Enero-2026-Homepty.html |
| **Records** | 25 |
| **Features** | 8 |
| **Target Models** | [rental-analysis, investment-analysis, property-valuation] |
| **Storage Path** | /data/shared/EVI-Flujos-Mensuales-Turismo-2024-2026-macro/ |
| **Filename** | EVI-Flujos-Mensuales-Turismo-2024-2026-macro.csv |
| **Domain** | macro-tourism |
| **Quality Score** | (pending) |
| **Status** | PENDING_VALIDATION |

### Feature Mapping

| Column | Type | Source Series | Provenance |
|--------|------|---------------|------------|
| timestamp | string (ISO month) | Monthly time index | Extracted from EVI monthly flow chart |
| entradas_intl_miles | numeric (thousands) | International tourist arrivals | INEGI/SECTUR monthly border and airport statistics |
| salidos_residentes_miles | numeric (thousands) | Mexican resident departures | INEGI/SECTUR outbound travel data |
| balanza_neta_miles | numeric (thousands) | Net flow (entradas - salidas) | Derived from entradas minus salidos |
| ratio_entrada_salida | numeric (ratio) | Entry-to-exit ratio | Derived: entradas_intl / salidos_residentes |
| delta_ent_mensual_pct | numeric (percent) | Monthly change in arrivals | Derived: MoM % change |
| delta_sal_mensual_pct | numeric (percent) | Monthly change in departures | Derived: MoM % change |
| is_real | binary (0/1) | Observation flag | 1=observed, 0=projected |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows [Content]-[Temporal]-[Domain].csv pattern |
| **Model Contract** | N/A — enrichment dataset, not direct model input |
| **Type Verification** | ✅ PASS — all numeric columns parse correctly |
| **Missing Values** | 1% null overall |
| **Data Leakage** | ✅ No leakage — future projections flagged with is_real=0 |
| **Spot-Check** | PASS — values found in source HTML |
| **Quality Score** | 90/100 |

### Required Fixes
None.

### Warnings
- Enrichment dataset — no single model has all required features, but provides valuable macro context
- Only 25 records; enrichment datasets acceptable at this size but consider merging for model training
- delta columns have structural null at first row (no prior month) — expected

Validation timestamp: 2026-05-10T12:00:00Z

## Section 3 — How to Use

**Join with model datasets:** Join on `timestamp` (monthly) to macro time-series enrichment tables (INPC, IGPERSE, ICC, SIC, ENOE) for tourism-adjusted macro context. Join on city-level via temporal alignment for property-valuation and rental-analysis models.

**What you CANNOT do with this dataset:**
- Cannot join directly on `city` — this is a national-level aggregate, not city-specific.
- Cannot use `is_real=0` rows as observed data in model training without downweighting.
- Cannot substitute for property-level price features (e.g., `purchasePrice`, `monthlyRent`).

**Feature engineering notes:**
- `ratio_entrada_salida` is a derived indicator of tourism pressure; higher values signal inbound tourism dominance.
- `balanza_neta_miles` provides net tourism flow — useful as a `macroTourism` proxy for enrichment JOINs.
- `delta_ent_mensual_pct` and `delta_sal_mensual_pct` have structural NaN at first row (no prior month); expected behavior.
- Consider creating rolling 3-month and 12-month averages for seasonal decomposition.