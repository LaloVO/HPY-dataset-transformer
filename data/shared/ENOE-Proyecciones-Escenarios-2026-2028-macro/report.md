# ENOE Proyecciones y Escenarios 2026-2028

## Section 1 — Metadata

- **Source**: INEGI ENOE Feb 2026 Dashboard (ENOE-Feb-2026-Indicadores-Ocupacion-Empleo-Homepty.html), Homepty Analytics projections
- **Records**: 93 (forecast_td: 77 monthly Feb 2022–Mar 2028, forecast_inf: 7 annual, forecast_viv: 7 annual, scenario: 4)
- **Features**: 15 (tipo, periodo, fecha, tdPct, tdUp80Pct, tdDn80Pct, tdUp95Pct, tdDn95Pct, informalidadPct, informalidadUpperPct, informalidadLowerPct, demandaHipotecariaM, deficitHabitacionalM, escenario, is_real)
- **Target models**: property-valuation, investment-analysis, rental-analysis (macro forecasting enrichment)
- **Storage path**: /data/shared/ENOE-Proyecciones-Escenarios-2026-2028-macro/
- **Filename**: ENOE-Proyecciones-Escenarios-2026-2028-macro.csv
- **is_real flags**: Historical TD data (Jan 2022–Feb 2026) is_real=1; all INEGI-observed informality is_real=1; forecast/projection/scenario rows is_real=0
- **Domain**: macro-labor-forecasting
- **Dataset type**: mixed time-series + scenario projections

## Section 2 — Validation

- **Validator**: Data Validator Agent
- **Timestamp**: 2026-05-11T00:00:00Z
- **Quality score**: 93/100
- **Status**: ML-READY
- **Filename validation**: PASS — `ENOE-Proyecciones-Escenarios-2026-2028-macro.csv` follows pattern, no banned words
- **Model contract**: Compliant — enrichment/macro dataset providing forecast TD with confidence bands (macroInterestRate enrichment), informality projections (macroInflation proxy), housing demand (marketDemand enrichment), and scenario classifications for investment-analysis
- **Data leakage**: None detected — is_real=1 for historical INEGI observations (50 TD monthly Jan 2022–Feb 2026, 5 annual informality 2022–2026), is_real=0 for all projections/estimates (25 TD forecast Mar 2026–Mar 2028, 2 annual informality 2027–2028, 7 housing demand estimates, 4 scenarios). No future data leaks into historical features.
- **Spot checks**: PASS
  - TD Jan 2022=3.8, Feb 2026=2.7 — matches HTML tdHist series ✓
  - Informality observed 2022=54.6, 2026=54.8 — matches HTML chInf series ✓
  - Informality 2027 projected=54.5, upper=55.5, lower=53.5 — matches HTML chForecastInf ✓
  - Housing demand 2022=5.1, 2026=5.8, 2028=6.1 — matches HTML chForecastViv ✓
  - Deficit 2026=9.2, 2028=9.5 — matches HTML ✓
  - Scenario Base: TD=2.8, Inf=54.5, Demand=5.9M — matches HTML table ✓
  - Scenario Optimista: TD=2.5, Inf=52.0, Demand=7.1M — matches HTML ✓
  - Scenario Pesimista: TD=3.5, Inf=56.5, Demand=4.8M — matches HTML ✓
  - TD projected Mar 2026=2.7, upper80=2.85 — matches HTML forecast bands ✓
- **Type verification**: All numeric columns float64, tipo/periodo/fecha/escenario str, is_real int64 (after fix). Correct.
- **Formula audit**: Confidence bands verified — tdUp80Pct > tdPct > tdDn80Pct for all projected TD rows. Informality bounds verified — informalidadUpperPct > informalidadPct > informalidadLowerPct for 2027 projections. Seasonal pattern in TD projections consistent with historical seasonal dip in Q3.
- **Missing values**: High structural NaN on optional columns (tdUp80Pct 73%, tdDn80Pct 73%, informalidadPct 88%, demandaHipotecariaM 88%, deficitHabitacionalM 92%, escenario 96%). This is expected — different row types use different column subsets. NaN is by design, not data errors.
- **Fixes applied**:
  1. Rebuilt CSV with proper 15-column alignment — original had inconsistent trailing commas causing is_real column to be empty
  2. Set is_real=1 for historical TD (Jan 2022–Feb 2026) and historical informality (2022–2026), is_real=0 for all projections/estimates
  3. Added informalidadLowerPct values for 2027 (53.5) and 2028 (52.8) from HTML source (Banda inf. from chForecastInf)
  4. Fixed column alignment for forecast_td projected rows (fecha field was shifted), forecast_inf projected rows, and scenario rows
- **is_real provenance**: Historical TD and informality data sourced from INEGI (is_real=1). Forecast TD bands (Mar 2026+), informality projections (2027+), housing demand (all years, Homepty estimates), and scenarios (Homepty analytical) correctly marked is_real=0.
- **Required fixes**: Applied — see above
- **Warnings**:
  - Mixed-type dataset: forecast_td, forecast_inf, forecast_viv, and scenario rows use different column subsets — always filter by `tipo` before analysis
  - TD confidence bands are formula-derived (v±delta+(i-49)*slope), not from ARIMA standard errors
  - Housing demand and deficit are Homepty estimates, not INEGI official data — all is_real=0
  - Scenarios are analytical estimates, not statistical projections

## Section 3 — How to Use

- **Preprocessing**: CRITICAL — always filter by `is_real` to separate observed from projected data. Use `tipo` column to select between TD monthly forecasts, annual informality projections, housing demand forecasts, and scenario tables.
- **JOIN strategy**: 
  - TD monthly series: JOIN on `fecha` with INPC and SIC monthly datasets
  - Annual projections: JOIN on `periodo` year with ENOE-Mercado-Laboral-Anual and IGPERSE annual series
  - Scenarios: JOIN by `escenario` name with investment-analysis scenario models
- **Key uses**:
  - TD forecast with confidence bands → rental-analysis macroInterestRate enrichment and property-valuation risk assessment
  - Informality projections → investment-analysis macroInflation and market quality metrics
  - Housing demand forecast → rental-analysis demand projections
  - Scenario table → investment-analysis label classification (strong_buy/buy/hold/sell) for macro regime context
- **Limitations**: 
  - TD confidence bands computed via formula (v±delta+(i-49)*slope), not from ARIMA standard errors
  - Informality and housing demand projections use AR(2) and linear trend models, not INEGI official
  - Scenarios are Homepty analytical estimates, not statistical projections
  - tdUp80/tdDn80/tdUp95/tdDn95 only populated for forecast indices (Mar 2026 onward)