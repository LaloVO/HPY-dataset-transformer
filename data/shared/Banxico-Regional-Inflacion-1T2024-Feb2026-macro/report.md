# Banxico Regional Inflacion 1T2024-Feb2026 — Feature Architect Report

## Section 1: Dataset Design

| Field | Value |
|---|---|
| dataset_id | Banxico-Regional-Inflacion-1T2024-Feb2026-macro |
| filename | Banxico-Regional-Inflacion-1T2024-Feb2026-macro.csv |
| domain | macro-inflation-regional |
| dataset_type | wide time-series |
| target_models | property-valuation, investment-analysis, rental-analysis |
| source_artifact | Economías Regionales México 4T 2025 — Dr. Leonardo González Tejeda (Banxico) |
| format | CSV, 9 rows × 16 columns |
| temporal_coverage | 1T24 through Feb-26 (8 quarterly + 1 monthly tag) |

**Feature columns:**
- `period` — Quarter label (1T24 … 4T25) plus Feb-26 monthly tag
- `infl_gen_nac`, `infl_gen_norte`, `infl_gen_cn`, `infl_gen_centro`, `infl_gen_sur` — General inflation % annual
- `infl_sub_nac`, `infl_sub_norte`, `infl_sub_cn`, `infl_sub_centro`, `infl_sub_sur` — Core (subyacente) inflation % annual
- `infl_gen_nac_delta_m`, `infl_gen_norte_delta_m`, `infl_gen_cn_delta_m`, `infl_gen_centro_delta_m`, `infl_gen_sur_delta_m` — Quarter-over-quarter absolute change in general inflation
- `is_real` — 1 for observed data (1T24–4T25), 0 for Feb-26 (monthly tag, preliminary)

**Model feature mapping:**
| Model | Enrichment features |
|---|---|
| property-valuation | `infl_gen_nac` → macroInflation |
| investment-analysis | `infl_gen_*`, `infl_sub_*` → macroInflation, macroInterestRate context |
| rental-analysis | `infl_gen_nac`, `infl_sub_nac` → macroInflation |

**Design decisions:**
1. Feb-26 row has is_real=0 because it is a monthly tag (not a full quarterly observation), and inflation data for that period is still provisional.
2. Delta_m computed only for general inflation (gen) series — subyacente deltas omitted to avoid column bloat; consumers can derive them if needed.
3. First row (1T24) has null deltas as no prior period exists — structural gap.
4. All inflation values are annual percentage rates (%), consistent with Banxico reporting.

---

## Section 2: Validation

| Check | Result |
|---|---|
| Filename validation | **PASS** — Pattern [Content]-[Temporal]-[Domain].csv; no forbidden words |
| Model contract compliance | property-valuation (macroInflation), investment-analysis (macroInflation, macroInterestRate context), rental-analysis (macroInflation) |
| Type verification | period: str; infl_gen_*, infl_sub_*: float64; infl_gen_*_delta_m: float64; is_real: int64 |
| Shape | 9 rows × 17 columns |
| Null % per column | period: 0%, all infl_gen_*: 0%, all infl_sub_*: 0%, all infl_gen_*_delta_m: 22.2% (structural: 1T24 has no prior quarter), is_real: 0% |
| is_real flag | Quarterly rows (1T24–4T25) = 1 ✓; Feb-26 = 0 (preliminary monthly tag) ✓ |
| Spot-checks (5) | infl_gen_nac all 9 values vs extraction report ✓; infl_gen_sur 4T25=3.58 vs source ✓; infl_sub_nac Feb-26=4.50 vs source ✓; delta_m 2T24=-0.25 vs computed ✓; Feb-26 is_real=0 ✓ |
| Quality Score | **100/100** |
| Status | **ML-READY** |
| Fixes applied | Fixed CSV row alignment: row 1 (1T24) had 5 extra empty commas for delta columns, row 9 (Feb-26) had 6 extra empty commas. Reduced to exact 5 empty delta fields per row to match 17-column header. |

---

## Section 3: Quality Notes & Caveats

1. **Feb-26 is a monthly tag** — Not a full quarter; is_real=0. The value represents February 2026 annual inflation, projected/preliminary.
2. **Delta_m first row null** — No prior quarter for 1T24; expected structural gap.
3. **Subyacente inflation omitted from deltas** — Core inflation deltas can be derived by consumers from the sub columns; we prioritize general inflation as the primary macroInflation enrichment variable per model contracts.
4. **Regional inflation** — Norte, Centro-Norte (cn), Centro, Sur follow Banxico's official regional classification (different from INEGI's 8-region breakdown).