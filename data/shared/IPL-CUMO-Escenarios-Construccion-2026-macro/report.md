# IPL-CUMO Escenarios Construccion 2026 — Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Records** | 3 |
| **Features** | 6 |
| **Target Models** | investment-analysis, property-valuation |
| **Domain** | macro-scenarios |
| **Dataset Type** | cross-sectional enrichment (scenario analysis) |

## Section 2 — Validation

*(To be filled by Data Validator)*

## Section 3 — How to Use

- All rows have `is_real=0` — scenario estimates.
- `probabilidad` reflects Homepty analyst assessment (55/30/15 split).
- `ipl_rango_inferior` / `ipl_rango_superior` define the IPL construction index range per scenario.
- For investment-analysis: map scenarios to `label` target — Base → `hold`, Optimista → `buy`, Adverso → `sell`.
- `descripcion` is qualitative — encode or use as narrative context.