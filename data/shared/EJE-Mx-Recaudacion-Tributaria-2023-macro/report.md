# EJE-Mx-Recaudacion-Tributaria-2023-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Recaudacion-Tributaria-2023-macro |
| **Records** | 7 |
| **Features** | 3 |
| **Domain** | macro-fiscal |
| **Target Models** | investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Recaudacion-Tributaria-2023-macro/ |
| **Filename** | EJE-Mx-Recaudacion-Tributaria-2023-macro.csv |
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

This dataset enriches `investment-analysis` models in the **macro context and propertyTaxRate** enrichment path. It provides tax revenue as % of GDP for selected countries in 2023. Mexico at 17.3% vs OECD average 33.8%, representing a gap of 16–24 pp of GDP.

**Feature schema**: `pais` (string), `recaudacion_pct_pib` (float), `is_real` (int).

**JOIN strategies**:
- JOIN on `pais` with informalidad, PISA, or other country-keyed macro datasets to build fiscal capacity profiles.
- Map Mexico's `recaudacion_pct_pib` into `investment-analysis` as a `propertyTaxRate` anchor — low tax revenue implies potential future tax increases.
- Compute the fiscal gap (OEDE_avg − Mexico) as a macro policy-risk variable.

**What it can do**:
- Quantify Mexico's fiscal capacity gap relative to OECD peers.
- Feed `investment-analysis` models that project future tax policy risk (probability of tax reform increasing property or income taxes).
- Benchmark fiscal space for public investment that could affect real estate demand.

**What it cannot do**:
- Does not break down revenue by tax type (income, VAT, property, etc.).
- Single-year snapshot (2023) — no time series for trend analysis.
- Does not capture tax expenditure or effective vs statutory rates.