# IPL-CUMO Ciudades Construccion 4T 2025 — Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Records** | 10 |
| **Features** | 5 |
| **Period** | 4T 2025 |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Domain** | macro-labor-productivity / spatial |
| **Dataset Type** | cross-sectional enrichment (city-level) |

## Section 2 — Validation

*(To be filled by Data Validator)*

## Section 3 — How to Use

- IPL values are Homepty **estimates** based on ENEC + PIBE regional differential + urbanization level. NOT official INEGI data.
- `is_real=1` but values are modeled estimates. Use cautiously for ML training.
- `delta_anual_pct` shows city-level construction productivity decline — key input for `zoneAppreciation` proxy.
- `tipo_economia` is categorical — encode for ML (one-hot or ordinal by industrialization level).

### Limitations
- Estimates only, not official. Cross-reference with INEGI EMIM/ENEC when available.
- Only 10 cities — insufficient for standalone spatial ML.