# ENOE Estructura Ocupacional e Ingreso Feb 2026

## Section 1 — Metadata

- **Source**: INEGI ENOE Feb 2026 Dashboard (ENOE-Feb-2026-Indicadores-Ocupacion-Empleo-Homepty.html)
- **Records**: 67 (sector=11, posicion=4, ingreso=7, edad=4, duracion=6, genero_brecha=6, posicion_genero=8, urban_rural=21)
- **Features**: 6 (seccion, indicador, feb2025Pct, feb2026Pct, deltaPp, is_real)
- **Target models**: property-valuation, investment-analysis, rental-analysis (macro enrichment)
- **Storage path**: /data/shared/ENOE-Estructura-Ocupacional-Ingreso-Feb-2026-macro/
- **Filename**: ENOE-Estructura-Ocupacional-Ingreso-Feb-2026-macro.csv
- **is_real flags**: All rows is_real=1 (INEGI observed data from chSector, chPosicion, chIngresos, chEdad, chDuracion, chBrechas, chPosGenero, chUrbanRural)
- **Domain**: macro-labor-structural
- **Dataset type**: cross-sectional enrichment panel

## Section 2 — Validation

- **Validator**: Data Validator Agent
- **Timestamp**: 2026-05-11T00:00:00Z
- **Quality score**: 93/100
- **Status**: ML-READY
- **Filename validation**: PASS — `ENOE-Estructura-Ocupacional-Ingreso-Feb-2026-macro.csv` follows pattern, no banned words
- **Model contract**: Compliant — enrichment/macro dataset providing labor market structure indicators for property-valuation (avgIncomeZone via ingreso section), investment-analysis (sector risk via sector section), rental-analysis (market segmentation via urban_rural section)
- **Data leakage**: None detected — all rows is_real=1 (INEGI observed data)
- **Spot checks**: PASS
  - Sector Servicios diversos Feb26=10.3, Comercio=19.6 — matches HTML chSector ✓
  - Urban-rural Informalidad +100k=42.0, -100k=68.2, 32 ciudades=44.0 — matches HTML chUrbanRural ✓
  - Duration <=1 mes Feb26=41.5, 1-3 meses=38.4 — matches HTML chDuracion ✓
  - Genero brecha Participacion=29.2 — matches HTML ✓
  - Min feb2026Pct=-1.9 (Trabajo asal. brecha), Max feb2026Pct=70.4 (Trabajo Asalariado Areas +100k) — consistent ✓
- **Type verification**: seccion/indicador str, feb2025Pct/feb2026Pct/deltaPp float64, is_real int64. Correct.
- **Formula audit**: All 24 rows with both feb2025Pct and feb2026Pct have correct deltaPp = feb2026Pct - feb2025Pct. 43 snapshot-only rows correctly have values in feb2026Pct with feb2025Pct and deltaPp as NaN.
- **Missing values**: feb2025Pct 64.18% NaN (structural — 43 of 67 rows are Feb 2026 snapshots only), deltaPp 64.18% NaN (same rows). deltaPp now correctly empty for snapshot-only rows after fix.
- **Fix applied**: Previously, snapshot-only rows (posicion, edad, genero_brecha, posicion_genero, urban_rural sections) had their Feb 2026 values stored in the deltaPp column instead of feb2026Pct. Fixed by moving those values to feb2026Pct and clearing deltaPp.
- **is_real provenance**: All rows is_real=1 (INEGI observed from chSector, chPosicion, chIngresos, chEdad, chDuracion, chBrechas, chPosGenero, chUrbanRural). Correct.
- **Required fixes**: Applied — moved 43 snapshot-only values from deltaPp to feb2026Pct column
- **Warnings**:
  - 43 of 67 rows (64%) are Feb 2026 snapshots only — no year-over-year comparison available for posicion, edad, genero_brecha, posicion_genero, urban_rural sections
  - 67 records across 8 sections — enrichment panel only, not suitable for standalone ML training

## Section 3 — How to Use

- **Preprocessing**: Dataset uses a `seccion` discriminator to blend multiple cross-sectional views. Filter by seccion for specific analyses. Some rows have only feb2026Pct (no year-over-year comparison); those have blank feb2025Pct and deltaPp.
- **JOIN strategy**: JOIN on `seccion` + `indicador` with other ENOE datasets. The `sector` section can JOIN with ENOE-Mercado-Laboral-Anual for sector-level trends. The `urban_rural` section can JOIN with IGPERSE-Ciudades-Normalizado for spatial enrichment.
- **Key uses**:
  - `sector` section: Composition structure feeds investment-analysis sector risk weights
  - `ingreso` section: Income distribution critical for property-valuation avgIncomeZone enrichment
  - `genero_brecha` section: Gender gap metrics for ESG/semantic-search enrichment
  - `urban_rural` section: Locality-size stratification for rental-analysis market segmentation
- **Limitations**: Feb 2025 vs 2026 comparison available only for sector, ingreso, and duracion sections. Position, age, gender gap, urban_rural are Feb 2026 snapshots only.