# ENOE Indicadores Complementarios Feb 2025-2026

## Section 1 — Metadata

- **Source**: INEGI ENOE Feb 2026 Dashboard (ENOE-Feb-2026-Indicadores-Ocupacion-Empleo-Homepty.html)
- **Records**: 9 (one per complementary indicator)
- **Features**: 5 (indicador, feb2025Pct, feb2026Pct, deltaPp, is_real)
- **Target models**: property-valuation, investment-analysis, rental-analysis (macro enrichment)
- **Storage path**: /data/shared/ENOE-Indicadores-Complementarios-Feb-2025-2026-macro/
- **Filename**: ENOE-Indicadores-Complementarios-Feb-2025-2026-macro.csv
- **is_real flags**: All rows is_real=1 (INEGI observed complementary rates)
- **Domain**: macro-labor
- **Dataset type**: cross-sectional comparison enrichment

## Section 2 — Validation

- **Validator**: Data Validator Agent
- **Timestamp**: 2026-05-11T00:00:00Z
- **Quality score**: 96/100
- **Status**: ML-READY
- **Filename validation**: PASS — `ENOE-Indicadores-Complementarios-Feb-2025-2026-macro.csv` follows pattern, no banned words
- **Model contract**: Compliant — enrichment/macro dataset providing delta indicators (deltaPp) for macroInflation/macroInterestRate enrichment across property-valuation, investment-analysis, rental-analysis
- **Data leakage**: None detected — all rows is_real=1 (INEGI observed complementary indicators)
- **Spot checks**: PASS
  - Participacion Feb25=58.7, Feb26=59.0, delta=+0.3 — matches HTML chComplementarias ✓
  - TD Feb25=2.5, Feb26=2.6, delta=+0.1 — matches HTML ✓
  - Informal. Feb25=54.5, Feb26=54.8, delta=+0.3 — matches HTML ✓
  - Sector Informal Feb25=28.9, Feb26=29.7, delta=+0.8 — matches HTML ✓
  - Min deltaPp=-0.7 (Trabajo Asalar.), Max deltaPp=+0.8 (Sector Informal) — consistent ✓
- **Type verification**: indicador str, feb2025Pct/feb2026Pct/deltaPp float64, is_real int64. Correct.
- **Formula audit**: All 9 deltaPp values = feb2026Pct - feb2025Pct. Verified correct.
- **Missing values**: 0% NaN across all columns. Complete dataset.
- **is_real provenance**: All rows is_real=1 (INEGI observed complementary rates). Correct.
- **Required fixes**: None
- **Warnings**:
  - Only 9 indicators at 2 time points — cross-sectional enrichment only, not suitable for standalone ML training

## Section 3 — How to Use

- **Preprocessing**: Delta columns already computed (deltaPp = feb2026Pct - feb2025Pct). All values in percentage points. No imputation needed.
- **JOIN strategy**: JOIN on `indicador` name or by temporal index (Feb 2026 snapshot) with other ENOE cross-sectional datasets. Compatible with ENOE-Estructura-Ocupacional-Ingreso-Feb-2026-macro for combined macro enrichment.
- **Key uses**:
  - `Trabajo Asalar.` decline (-0.7 pp) signals wage market softening for investment-analysis
  - `Subocup.` rise (+0.7 pp) and `Cond. Criticas` rise (+0.4 pp) are risk factors for mortgage default models
  - `Presion Gral` at 5.4% indicates labor market pressure indicator for property-valuation
- **Limitations**: Only 9 indicators at 2 time points. Cross-sectional enrichment only — not suitable for standalone ML training.