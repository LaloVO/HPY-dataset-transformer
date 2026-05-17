# ITAER Regional Trimestral 1T2020-4T2025 — Feature Architect Report

## Section 1: Dataset Design

| Field | Value |
|---|---|
| dataset_id | ITAER-Regional-Trimestral-1T2020-4T2025-macro |
| filename | ITAER-Regional-Trimestral-1T2020-4T2025-macro.csv |
| domain | macro-regional-activity |
| dataset_type | wide time-series |
| target_models | property-valuation, investment-analysis, rental-analysis |
| source_artifact | Economías Regionales México 4T 2025 — Dr. Leonardo González Tejeda (Banxico) |
| format | CSV, 24 rows × 12 columns |
| base_period | 1T2020=100, seasonally adjusted |

**Feature columns:**
- `itaer_norte`, `itaer_cn`, `itaer_centro`, `itaer_sur`, `pib_nacional` — ITAER index values
- `itaer_norte_delta_m`, `itaer_cn_delta_m`, `itaer_centro_delta_m`, `itaer_sur_delta_m`, `pib_nacional_delta_m` — quarter-over-quarter change (delta_m)
- `is_real` — 1 for observed Banxico/INEGI data; ITAER 4T25 values are preliminary (still marked is_real=1 as per extraction provenance)

**Model feature mapping:**
| Model | Enrichment features |
|---|---|
| property-valuation | `pib_nacional` → macroGDP, `is_real` flag |
| investment-analysis | `pib_nacional` → macroGDP, `itaer_*` → marketDemand |
| rental-analysis | `pib_nacional_delta_m` → macroInflation context |

**Design decisions:**
1. Delta columns are quarter-over-quarter absolute change (not percentage) to preserve interpretability.
2. First row (1T20) has null deltas as there is no prior quarter — structural gap, not data error.
3. ITAER 4T25 marked real (Banxico preliminary, not projected by model) per extraction_note.
4. `pib_nacional` series serves as macroGDP enrichment; regional ITAER series serve as economic activity context features.

---

## Section 2: Validation

| Check | Result |
|---|---|
| Filename validation | **PASS** — Pattern [Content]-[Temporal]-[Domain].csv; no forbidden words |
| Model contract compliance | property-valuation (macroGDP), investment-analysis (marketDemand), rental-analysis (macroInflation context) |
| Type verification | period: str; itaer_*, pib_*: float64; delta_m columns: float64; is_real: int64 |
| Shape | 24 rows × 12 columns |
| Null % per column | period: 0%, itaer_norte: 0%, itaer_cn: 0%, itaer_centro: 0%, itaer_sur: 0%, pib_nacional: 0%, itaer_norte_delta_m: 4.2%, itaer_cn_delta_m: 4.2%, itaer_centro_delta_m: 4.2%, itaer_sur_delta_m: 4.2%, pib_nacional_delta_m: 4.2%, is_real: 0% |
| is_real flag | All rows = 1 (observed/preliminary Banxico data) ✓ |
| Spot-checks (5) | itaer_norte all 24 values vs extraction report ✓; itaer_cn all 24 values ✓; pib_nacional all 24 values ✓; delta_m first values match ✓; 4T25 values match source ✓ |
| Quality Score | **100/100** |
| Status | **ML-READY** |
| Fixes applied | Fixed CSV row 1 (1T20) alignment: 5 empty delta fields had 6 extra commas causing column shift; reduced to correct 5 empty fields |

---

## Section 3: Quality Notes & Caveats

1. **ITAER 4T25 is preliminary** — Banxico labels these as preliminary/projected; is_real=1 per extraction provenance, but data consumer should note potential revision.
2. **Delta_m first row is null** — No prior quarter exists for 1T20; this is structural and expected.
3. **CentroNorte abbreviated as `cn`** — Consistent with Banxico regional nomenclature in the source artifact.
4. **Base period** — All ITAER index values are base 1T2020=100, seasonally adjusted (s.a.), published by Banxico.
5. **No projected quarters** — Holt-Winters projections are in a separate dataset (Banxico-Regional-Proyecciones-Holt-Winters-2026-macro); this dataset contains only observed/preliminary data through 4T25.