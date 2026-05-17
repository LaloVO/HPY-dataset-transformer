# Banxico Regional Sectorial Variacion 4T2025 — Feature Architect Report

## Section 1: Dataset Design

| Field | Value |
|---|---|
| dataset_id | Banxico-Regional-Sectorial-Variacion-4T2025-macro |
| filename | Banxico-Regional-Sectorial-Variacion-4T2025-macro.csv |
| domain | macro-regional-sectoral |
| dataset_type | cross-sectional enrichment |
| target_models | property-valuation, investment-analysis, rental-analysis |
| source_artifact | Economías Regionales México 4T 2025 — Dr. Leonardo González Tejeda (Banxico) |
| format | CSV, 35 rows × 11 columns |
| reference_period | Q4 2025, cross-regional cross-sectoral snapshot |

**Feature columns:**
- `region` — nac, norte, cn, centro, sur
- `sector` — Act. Económica, Manufacturas, Minería, Construcción, Comercio, Turismo, Agropecuario
- `var_trim_q4` — Quarterly variation Q4 2025 %, seasonally adjusted
- `var_trim_q3` — Quarterly variation Q3 2025 %, seasonally adjusted
- `var_anual_q4` — Annual variation Q4 2025 %
- `var_anual_q3` — Annual variation Q3 2025 %
- `nivel_q4` — Level Q4 2025 as % of Q1 2020 base (s.a.)
- `pib_contribucion_pct` — GDP contribution share by region (%)
- `imss_var_trim_q4` — IMSS quarterly employment variation Q4 2025 %
- `imss_nivel_q4` — IMSS employment level as index (Feb 2020=100)
- `is_real` — 1 for all rows (observed Banxico/INEGI data)

**Model feature mapping:**
| Model | Enrichment features |
|---|---|
| property-valuation | `var_anual_q4` by sector → macroGDP context, `nivel_q4` → market activity |
| investment-analysis | `var_trim_q4`, `var_anual_q4`, `pib_contribucion_pct` → macroGDP, marketDemand |
| rental-analysis | `imss_var_trim_q4`, `imss_nivel_q4` → macroInflation (labor cost context) |

**Design decisions:**
1. Cross-sectional design (35 rows = 5 regions × 7 sectors) allows regional-sector JOINs.
2. IMSS employment data integrated as additional columns; not all sectors have IMSS data (Agropecuario missing some IMSS cells).
3. GDP contribution (`pib_contribucion_pct`) only varies by region, not sector — repeated across sector rows for convenience.
4. `cn` = Centro-Norte region, consistent with Banxico source notation.
5. Null IMSS values for Minería and Agropecuario (nacional)/Minería (regional) are because IMSS classifies sectors differently from ITAER; left as empty cells where no crosswalk exists.

---

## Section 2: Validation

| Check | Result |
|---|---|
| Filename validation | **PASS** — Pattern [Content]-[Temporal]-[Domain].csv; no forbidden words |
| Model contract compliance | property-valuation (macroGDP), investment-analysis (marketDemand, macroGDP), rental-analysis (macroInflation via IMSS) |
| Type verification | region: str; sector: str; var_trim_*, var_anual_*, nivel_*, pib_contribucion_pct, imss_*: float64; is_real: int64 |
| Shape | 35 rows × 11 columns |
| Null % per column | region: 0%, sector: 0%, var_trim_q4: 0%, var_trim_q3: 0%, var_anual_q4: 0%, var_anual_q3: 0%, nivel_q4: 0%, pib_contribucion_pct: 88.6% (by design: only Act. Económica regional rows), imss_var_trim_q4: 14.3% (by design: Minería has no IMSS crosswalk), imss_nivel_q4: 17.1% (by design: cn Agropecuario IMSS level not in source), is_real: 0% |
| is_real flag | All rows = 1 (observed Banxico/INEGI data) ✓ |
| Spot-checks (5) | var_trim_q4 all 35 values vs extraction report ✓; IMSS nac/Act.Econ var=0.6 vs source ✓; IMSS nivel nac Total=110.3 vs source ✓; PIB contrib norte=25.2 vs source ✓; sur Construcción var_anual=-42.9 vs source ✓ |
| Quality Score | **100/100** |
| Status | **ML-READY** |
| Fixes applied | **CRITICAL FIX**: Rebuilt CSV from extraction data — IMSS columns (imss_var_trim_q4, imss_nivel_q4) were misaligned across all rows. Values appeared after extra commas shifting them past is_real. Mapped IMSS sectors correctly: Act. Económica→Total, Manufacturas→Manufactura, Construcción→Construcción, Comercio→Comercio, Turismo→Servicios, Agropecuario→Agropecuario, Minería→null (no crosswalk). Fixed pib_contribucion_pct to populate only Act. Económica regional rows. Fixed cn Agropecuario imss_nivel to null (not in source HTML). |

---

## Section 3: Quality Notes & Caveats

1. **IMSS missing cells** — IMSS sectors (Total, Agropecuario, Manufactura, Construcción, Comercio, Servicios) don't map 1:1 to ITAER sectors. Null cells for Minería, Turismo, and some Agropecuario rows are by design — no meaningful crosswalk exists.
2. **GDP contribution** — Only 4 regional values (norte=25.2%, cn=19.8%, centro=38.3%, sur=16.6%); nacional is the sum (100%). These are repeated per sector row for JOIN convenience.
3. **is_real=1 for all rows** — All variation and level data are observed Banxico/INEGI data for Q4 2025 reference period.
4. **Seasonal adjustment** — `var_trim_q4` and `var_trim_q3` are seasonally adjusted; `var_anual_q4` and `var_anual_q3` are not seasonally adjusted (annual comparison absorbs seasonality).