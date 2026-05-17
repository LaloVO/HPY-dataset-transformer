# IPL-CUMO Maestro Sectorial 4T 2025 — Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Records** | 5 |
| **Features** | 9 |
| **Period** | 4T 2025 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-labor-productivity |
| **Dataset Type** | cross-sectional enrichment |
| **Storage Path** | /data/shared/IPL-CUMO-Maestro-Sectorial-4T-2025-macro/ |
| **Adjustment** | Desestacionalizado |

## Section 2 — Validation

*(To be filled by Data Validator)*

## Section 3 — How to Use

### JOIN Strategy
- JOIN on `sector` for sector-level enrichment in investment and property models.
- `ipl_delta_anual_pct` → proxy for `zoneAppreciation` (construction sector, negative = cost pressure).
- `icumo_delta_trim_pct` → cost pressure signal for construction economics.

### Limitations
- Only 5 records (one per sector). Cross-sectional snapshot — combine with temporal datasets for time-series modeling.
- `rem_medias_reales` = remuneraciones medias reales (original basis, not desestacionalizado).