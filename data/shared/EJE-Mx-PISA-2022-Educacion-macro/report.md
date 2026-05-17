# EJE-Mx-PISA-2022-Educacion-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-PISA-2022-Educacion-macro |
| **Records** | 6 |
| **Features** | 5 |
| **Domain** | macro-education |
| **Target Models** | investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-PISA-2022-Educacion-macro/ |
| **Filename** | EJE-Mx-PISA-2022-Educacion-macro.csv |
| **Format** | csv |
| **is_real** | 1 |
| **Generated At** | 2026-05-10 |

## Section 2 — Validation

- **Filename Check**: PENDING
- **Model Contract Compliance**: PENDING
- **Type Verification**: PENDING
- **Missing Value Audit**: PENDING
- **Data Leakage Check**: PENDING
- **Quality Score**: PENDING

## Section 3 — How to Use

This dataset enriches `investment-analysis` models as a **human capital proxy**. It provides PISA 2022 scores in Mathematics and Reading for selected countries, with Mexico scoring 395 (math) and 415 (read).

**Feature schema**: `pais` (string), `math` (int), `read` (int), `pisa_group` (string), `is_real` (int).

**JOIN strategies**:
- JOIN on `pais` with informalidad, recaudación, or other country-keyed macro datasets to build multi-dimensional country profiles.
- Use `pisa_group` for GROUP BY comparisons (e.g. OECD average vs LatAm).
- Map Mexico's PISA scores into `investment-analysis` as a human-capital discount factor for long-run growth projections.

**What it can do**:
- Proxy for aggregate human capital quality at the national level.
- Compare Mexico's educational outcomes against OECD peers to quantify skill gaps.
- Feed models that adjust long-run productivity and growth assumptions based on human capital endowments.

**What it cannot do**:
- Does not capture sub-national or within-country variation in educational outcomes.
- Single cross-section (2022) — not suitable for trend analysis.
- PISA covers 15-year-olds only; does not reflect adult skill distributions.