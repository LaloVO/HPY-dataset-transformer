# EJE-Mx-Nearshoring-FIED-2018-2030-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Nearshoring-FIED-2018-2030-macro |
| **Records** | 13 |
| **Features** | 3 |
| **Domain** | macro-fdi |
| **Target Models** | investment-analysis, rental-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Nearshoring-FIED-2018-2030-macro/ |
| **Filename** | EJE-Mx-Nearshoring-FIED-2018-2030-macro.csv |
| **Format** | csv |
| **is_real** | mixed |
| **Generated At** | 2026-05-10 |

## Section 2 — Validation

- **Filename Check**: PENDING
- **Model Contract Compliance**: PENDING
- **Type Verification**: PENDING
- **Missing Value Audit**: PENDING
- **Data Leakage Check**: PENDING
- **Quality Score**: PENDING

## Section 3 — How to Use

This dataset enriches `investment-analysis` and `rental-analysis` models in the **marketDemand** and **macroGrowth** enrichment zones. It provides Foreign Direct Investment in Mexico (USD billions), with 2018–2024 real figures and 2025–2030 projections under the EJE.Mx base scenario.

**Feature schema**: `año` (int), `ied_usd_b` (float), `is_real` (int — 1 for 2018-2024, 0 for 2025-2030).

**JOIN strategies**:
- JOIN on `año` with year-keyed macro datasets (convergencia, etc.) to add FDI as a demand driver.
- Use `ied_usd_b` in `rental-analysis` as a `marketDemand` input — FDI correlates with industrial/logistics real estate demand.
- Feed `investment-analysis` macroGrowth scenarios by comparing actual FDI trajectory against projected path.

**What it can do**:
- Track FDI trends as a leading indicator of nearshoring-driven real estate demand.
- Feed `investment-analysis` models that project macro growth under different FDI scenarios.
- Support `rental-analysis` models that estimate occupancy and rent growth in FDI-destination markets.

**What it cannot do**:
- Projections (2025–2030) are scenario-dependent and carry significant uncertainty.
- Does not break down FDI by sector, region, or greenfield vs brownfield.
- Does not distinguish between FDI origin countries or nearshoring-specific vs generalized FDI.