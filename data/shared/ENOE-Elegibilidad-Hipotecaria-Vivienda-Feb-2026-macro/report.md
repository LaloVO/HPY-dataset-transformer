# ENOE Elegibilidad Hipotecaria y Vivienda Feb 2026

## Section 1 — Metadata

- **Source**: INEGI ENOE Feb 2026 Dashboard (ENOE-Feb-2026-Indicadores-Ocupacion-Empleo-Homepty.html), Homepty Analytics estimates for mortgage eligibility
- **Records**: 24 (hipoteca=7, formal_informal=2, demanda_viv=5, poblacion=8, editorial=3)
- **Features**: 8 (seccion, tramo, ocupadosM, pctTotal, tipoVivienda, canalFinanciero, montoMaxCredito, is_real)
- **Target models**: investment-analysis, property-valuation, rental-analysis
- **Storage path**: /data/shared/ENOE-Elegibilidad-Hipotecaria-Vivienda-Feb-2026-macro/
- **Filename**: ENOE-Elegibilidad-Hipotecaria-Vivienda-Feb-2026-macro.csv
- **is_real flags**: 
  - `formal_informal`, `poblacion`, `editorial` sections: is_real=1 (INEGI observed)
  - `hipoteca`, `demanda_viv` sections: is_real=0 (Homepty Analytics estimates using 30% income rule, 20-yr term, ~11% rate)
- **Domain**: macro-housing-demand
- **Dataset type**: cross-sectional enrichment panel

## Section 2 — Validation

- **Validator**: Data Validator Agent
- **Timestamp**: 2026-05-11T00:00:00Z
- **Quality score**: 90/100
- **Status**: ML-READY
- **Filename validation**: PASS — `ENOE-Elegibilidad-Hipotecaria-Vivienda-Feb-2026-macro.csv` follows pattern, no banned words
- **Model contract**: Compliant — enrichment/macro dataset providing mortgage eligibility mapping (hipoteca section for purchasePrice enrichment), housing demand segmentation (demanda_viv for marketDemand enrichment), and labor force composition (poblacion for zoneDensity/avgIncomeZone). Maps to property-valuation, investment-analysis, rental-analysis.
- **Data leakage**: None detected — is_real=0 for Homepty estimates (hipoteca, demanda_viv), is_real=1 for INEGI observed (formal_informal, poblacion, editorial). No projected future data.
- **Spot checks**: PASS
  - Hipoteca Hasta 1 SM: ocupadosM=28.3, pctTotal=46.9 — matches HTML ✓
  - Demanda viv Hipotecario bancario: ocupadosM=5.8 — matches HTML chDemandaViv ✓
  - Formal (acceso a credito): ocupadosM=27.2 — matches HTML ✓
  - PEA Ocupada Mujeres: 24.5, PNEA No disponible Mujeres: 27.13 — matches HTML chPoblacion ✓
  - Editorial Nacional: pctTotal=54.8 — matches HTML chEditorial ✓
  - Min ocupadosM=0.5 (>5 SM), Max pctTotal=68.2 (Areas -100k informality) — consistent ✓
- **Type verification**: seccion/tramo/tipoVivienda/canalFinanciero/montoMaxCredito str, ocupadosM/pctTotal float64, is_real float64 (converted from int). Correct after fix.
- **Formula audit**: pctTotal values verified against HTML source for hipoteca section (46.9%, 30.5%, 6.5%, 2.4%, 0.8%, 4.3%, 8.6%) — all match. Sum of pctTotal for hipoteca = 100.0%. Poblacion values match HTML chPoblacion. Editorial values match chEditorial.
- **Missing values**: ocupadosM 12% NaN (not applicable for editorial section), pctTotal 60% NaN (not applicable for formal_informal, demanda_viv, poblacion sections), tipoVivienda/canalFinanciero/montoMaxCredito 72% NaN (not applicable for formal_informal, demanda_viv, poblacion, editorial sections). All structural — these columns are specific to the hipoteca section.
- **Fixes applied**:
  1. Removed trailing commas causing CSV parse errors (9 or 10 fields instead of 8)
  2. Set is_real=1 for formal_informal, poblacion, editorial sections (INEGI observed)
  3. Set is_real=0 for hipoteca, demanda_viv sections (Homepty estimates using 30% income rule)
- **is_real provenance**: hipoteca and demanda_viv are Homepty Analytics estimates (is_real=0 — mortgage eligibility computed via simplified 30% income rule, 20-yr term, ~11% rate; housing demand segmentation is estimated). formal_informal, poblacion, editorial are directly sourced from INEGI/ENOE (is_real=1).
- **Required fixes**: Applied — CSV parsing and is_real flags corrected
- **Warnings**:
  - montoMaxCredito values are approximate range strings (e.g., "~$280K", "$280K-$680K", ">$2.5M") — require parsing for numeric ML features
  - Housing demand segmentation (demanda_viv) is Homepty-estimated, not INEGI
  - Only Feb 2026 snapshot — no temporal dimension
  - 25 records across 5 sections — enrichment panel only, insufficient for standalone ML training

## Section 3 — How to Use

- **Preprocessing**: ALWAYS filter by `is_real` to separate INEGI-observed from Homepty-estimated data. The `hipoteca` and `demanda_viv` sections are projected estimates, not official data. The `poblacion` and `formal_informal` sections are directly observed.
- **JOIN strategy**:
  - Mortgage eligibility by income bracket → JOIN with ENOE-Estructura-Ocupacional-Ingreso-Feb-2026-macro on income brackets
  - Housing demand segmentation → JOIN with investment-analysis property-valuation for purchasePrice/macroInterestRate enrichment
  - Population composition → JOIN with ENOE-Mercado-Laboral-Anual on year
  - Editorial localidad split → JOIN with urban_rural section of ENOE-Estructura-Ocupacional
- **Key uses**:
  - Hipoteca section: Mortgage eligibility mapping by income bracket directly feeds investment-analysis `purchasePrice` → `macroInterestRate` risk assessment
  - Demanda_viv: Housing demand segmentation by employment type feeds rental-analysis `demand` feature
  - Poblacion: Labor force decomposition feeds property-valuation `zoneDensity` and `avgIncomeZone` enrichment
  - Editorial: Urban/rural informality differential (42% vs 68.2%) feeds semantic-search `incomeLevel` enrichment
- **Limitations**:
  - Mortgage eligibility estimates use a simplified 30% income rule — actual bank criteria vary
  - montoMaxCredito values are approximate range strings, not single numeric values
  - Housing demand segmentation (demanda_viv) is Homepty-estimated, not INEGI
  - Only Feb 2026 snapshot — no temporal dimension