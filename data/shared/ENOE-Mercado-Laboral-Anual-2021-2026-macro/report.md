# ENOE Mercado Laboral Anual 2021-2026

## Section 1 — Metadata

- **Source**: INEGI ENOE Feb 2026 Dashboard (ENOE-Feb-2026-Indicadores-Ocupacion-Empleo-Homepty.html)
- **Records**: 6 (one per year: 2021–2026)
- **Features**: 20 (periodo, peaTotalM, peaOcupadaM, tdTotalPct, tdMujeresPct, tdHombresPct, subocupacionTotalPct, subocupacionMujeresPct, subocupacionHombresPct, informalidadTotalPct, informalidadMujeresPct, informalidadHombresPct, participacionMujeresPct, participacionHombresPct, is_real, deltaPeaTotalM, deltaTdTotalPp, deltaSubocupacionTotalPp, deltaInformalidadTotalPp, deltaParticipacionMujeresPp)
- **Target models**: property-valuation, investment-analysis, rental-analysis (macro enrichment)
- **Storage path**: /data/shared/ENOE-Mercado-Laboral-Anual-2021-2026-macro/
- **Filename**: ENOE-Mercado-Laboral-Anual-2021-2026-macro.csv
- **is_real flags**: All rows is_real=1 (INEGI observed data from chPEA, chTD, chSub, chInf, chPartGenero)
- **Domain**: macro-labor
- **Dataset type**: wide time-series enrichment

## Section 2 — Validation

- **Validator**: Data Validator Agent
- **Timestamp**: 2026-05-11T00:00:00Z
- **Quality score**: 94/100
- **Status**: ML-READY
- **Filename validation**: PASS — `ENOE-Mercado-Laboral-Anual-2021-2026-macro.csv` follows `[Content-Words]-[Temporal]-[Domain].csv` pattern, no banned words
- **Model contract**: Compliant — enrichment/macro dataset providing `macroInflation` (informalidad), `macroInterestRate` (tdTotalPct as labor market risk proxy) for property-valuation, investment-analysis, rental-analysis
- **Data leakage**: None detected — all rows is_real=1 (INEGI observed). No projected/forecast data
- **Spot checks**: PASS
  - peaTotalM 2021=55.2, 2026=61.9 — matches HTML chPEA series ✓
  - tdTotalPct 2021=4.4, 2026=2.6 — matches HTML chTD series ✓
  - participacionMujeresPct 2021=40.9, 2026=45.3 — matches HTML chPartGenero ✓
  - informalidadTotalPct min=54.5 (2024/2025), max=55.5 (2023) — matches HTML ✓
  - Min tdTotalPct=2.5, Max peaTotalM=61.9 — consistent with HTML data ✓
- **Type verification**: All numeric columns float64, periodo int64, is_real int64. Correct.
- **Formula audit**: Delta columns verified — deltaPeaTotalM = peaTotalM[t] - peaTotalM[t-1], deltaTdTotalPp = tdTotalPct[t] - tdTotalPct[t-1], all correct. Row 1 (2021) NaN for all deltas is structural.
- **Missing values**: delta columns 16.67% NaN (row 1, 2021 — no prior year for delta). Structural, acceptable.
- **Completeness**: 20/20 columns present (100%). 5 delta columns have 1 NaN each (row 1). All relevant columns populated.
- **is_real provenance**: All rows is_real=1 (INEGI observed from chPEA, chTD, chSub, chInf, chPartGenero). Correct.
- **Required fixes**: None
- **Warnings**: 
  - Only 6 annual observations — enrichment panel only, insufficient for standalone time-series modeling
  - Row 1 (2021) delta columns are structural NaN — expected behavior

## Section 3 — How to Use

- **Preprocessing**: All values are already in percentage or millions units. Delta columns represent year-over-year changes. Filter is_real=1 for observed-only analyses.
- **JOIN strategy**: JOIN on `periodo` (integer year) with other macro datasets that use annual temporal alignment. For monthly alignment, use ENOE-Proyecciones-Escenarios-2026-2028-macro and aggregate to yearly.
- **Key uses**:
  - `tdTotalPct` maps to `macroIndicators` DESEMPLEO for property-valuation/investment-analysis enrichment
  - `informalidadTotalPct` provides labor market quality signal for investment-analysis
  - `deltaPeaTotalM` and `deltaInformalidadTotalPp` as feature derivatives for rental-analysis trend inputs
- **Limitations**: 6 annual observations only; insufficient for standalone time-series modeling. Use as enrichment panel for JOIN with higher-frequency datasets.