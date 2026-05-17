# Publicidad Inmobiliaria Proyecciones 2025-2027 — Report

## 1. Extraction Summary

- **Source artifact**: Publicidad-Inmobiliaria-Mexico-2024-Homepty.html
- **Domain**: Real estate advertising investment projections (3 scenarios × 3 years)
- **Extraction method**: Manual structured extraction from HTML infographic
- **Records extracted**: 9 (3 scenarios × 3 years)
- **Data completeness**: 100% — all 9 cells populated

### Key fields
| Field | Type | Description |
|-------|------|-------------|
| year | integer | Projection year (2025, 2026, 2027) |
| scenario | string | Scenario name (optimista, base, pesimista) |
| cagrPct | numeric | Compound annual growth rate from 2024 base (2375 MXN M) |
| inversionMxnM | numeric | Projected total investment in MXN millions |
| is_real | binary | 0 = projected (all rows) |

### Methodology notes
- **Base year**: 2024 total investment = 2375 MXN M (from KPI)
- **CAGR computation**: (end_value / base_value)^(1/3) - 1, where base=2024 observed value
- **Econometric model diagnostics** (from source): R²=0.9712, AIC=178.4, F(6,17)=151.8***
- **Elasticities** (from source): inv→leads: +0.82, inv→CPL: -0.31, precio→inv: +0.67, CTR→conv: +0.58

### Scenarios
| Scenario | 2025 | 2026 | 2027 | CAGR |
|----------|------|------|------|------|
| Optimista | 2725 | 3112 | 3742 | 16.36% |
| Base | 2584 | 2845 | 3155 | 9.93% |
| Pesimista | 2470 | 2560 | 2672 | 4.01% |

---

## 2. Validation

### Filename check
- **Filename**: `Publicidad-Inmobiliaria-Proyecciones-2025-2027-macro.csv`
- **Result**: PASS — no forbidden words, follows `Source-Topic-Period-Macro.csv` pattern

### Model contract compliance
| Model | Required Features | Present | Missing | Status |
|-------|-----------------|---------|---------|--------|
| investment-analysis | purchasePrice, monthlyRent, propertyTaxes, etc. | inversionMxnM (market context) | All property-level features | ENRICHMENT |
| property-valuation | various | macro projection context | Most features | ENRICHMENT |
| rental-analysis | various | investment trajectory context | Most features | ENRICHMENT |

- **Assessment**: Enrichment dataset. Scenario projections provide forward-looking zoneAppreciation estimates and investment climate context. All is_real=0 — projected data should be weighted lower.

### Type verification
| Column | Declared Type | Actual Type | Match |
|--------|--------------|-------------|-------|
| year | integer | int (2025/2026/2027) | OK |
| scenario | string | string (optimista/base/pesimista) | OK |
| cagrPct | numeric | float | OK |
| inversionMxnM | numeric | float | OK |
| is_real | binary | int (0) | OK |

### Missing value audit
| Column | Null Count | Null % | Assessment |
|--------|-----------|--------|------------|
| (all 5 columns) | 0 | 0.00% | OK |

**Total nulls**: 0 / 45 (0.00%)

### Data leakage check
- **Result**: NONE — is_real=0 for all rows, correctly flagged as projected data. No observed data mixed with projections in a way that creates leakage.

### Quality Score breakdown
| Component | Score | Max | Details |
|-----------|-------|-----|---------|
| Completeness | 20 | 30 | All projected data, no observed values; only macro context features |
| Type accuracy | 20 | 20 | All types match declarations |
| No leakage | 15 | 15 | No leakage detected |
| Filename | 15 | 15 | Follows naming convention |
| Record count | 10 | 20 | 9 records: minimal enrichment dataset (3 scenarios × 3 years) |
| **Total** | **80** | **100** | |

### Spot-checks
- **Result**: PASS — values verified via extraction report
  - Base 2025: 2584, 2026: 2845, 2027: 3155 ✓
  - Base CAGR: 9.93% ✓
  - Optimista 2027: 3742 ✓
  - Pesimista 2027: 2672 ✓

### Required fixes
(None)

### Warnings
- Only 9 records (3 scenarios × 3 years) — enrichment only, not standalone training data
- All is_real=0 — projected values, should be weighted lower than observed data in models
- CAGR computed from 2024 base (2375 MXN M) to 2027 projection endpoint
- Econometric model diagnostics: R²=0.9712, AIC=178.4, F(6,17)=151.8***
- Three scenarios are mutually exclusive — do not average for modeling

---

## 3. Homepty Brain v1 Model Mapping

### Target models: investment-analysis, property-valuation, rental-analysis

- **investment-analysis**: Projection scenarios enable forward-looking zoneAppreciation estimates; elasticities provide sensitivity parameters
- **property-valuation**: Future investment levels inform market trajectory for pricing models
- **rental-analysis**: Investment projections correlate with rental market growth expectations

### Compatibility assessment
- **Small dataset** (9 rows) — enrichment only, insufficient for standalone ML training
- **All is_real=0** — projected values should be weighted lower than observed data
- **Recommended use**: Scenario enrichment for forward-looking models; join on year to add projection context
- **Data quality**: High — clean projections with clear scenario definition; CAGR validated against source values