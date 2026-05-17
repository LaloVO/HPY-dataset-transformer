# HPY-Dataset-Transformer → Homepty Brain v1 Connection Bridge

**Path**: `agent-memory/homepty_brain_connection_bridge.md`  
**Purpose**: Connect HPY-dataset-transformer output with Homepty Brain v1 ML model inputs  
**Date**: 2026-05-08  

---

## Dataset Routing Matrix

| HPY Output Dataset Pattern | Target Model | Feature Store Table | Min Samples | Quality Threshold |
|---------------------------|-------------|-------------------|------------|-------------------|
| `*-Valuation-*` | Property Valuation | `propertyFeatures` | 500 | R² >= 0.60 |
| `*-Investment-*` | Investment Analysis | `propertyFeatures` + `marketFeatures` | 80 | Accuracy >= 0.70 |
| `*-Rental-*` | Rental Analysis | `propertyFeatures` (time-series) | 24 periods | MAPE <= 20% |
| `*-Recommendation-*` | Recommendation | `userFeatures` + `propertyFeatures` | 2 users + 5 props | NDCG >= 0.65 |
| `*-Semantic-*` | Semantic Search | `propertyFeatures` | N/A | Cosine sim >= 0.80 |
| `*-Macroeconomic-*` / `*Macro*` | ALL models | `marketFeatures` + `macroIndicators` | 166 series | Consistency |

---

## Transformation Rules for Agents

### Rule 1: File Naming (CRITICAL)
```
[Content-Description]-[Temporal-Context]-[Target-Model].csv
```

### Rule 2: Schema Alignment
- Read `homepty_brain_model_requirements.md` before transforming
- Include ALL required columns for the target model
- Use identical column names to Brain schemas

### Rule 3: Feature Store Integration
- Map columns to `propertyFeatures`, `userFeatures`, or `marketFeatures`
- Include `is_real` flag
- Include `timestamp` column for time-series

### Rule 4: Quality Gates
- Validate minimum sample counts BEFORE saving
- Run Data Validator agent on output
- Quality score must be >= 80/100

### Rule 5: Model Registry Update
- Log dataset in `modelRegistry` table
- Set `trainingDatasetId` to filename
- Update `featureVersions` for reproducibility

---

## Connection Points

### Path 1: ETL Pipeline (`etlService.ts`)
```typescript
this.dataSources.set("hpy-macro", {
  name: "HPY-Macro-Dashboards",
  url: "/Users/eduardovo/HPY-dataset-transformer/data/*.csv",
  frequency: "quarterly",
  enabled: true
});
```

### Path 2: Continuous Training (`continuousTrainingService.ts`)
```typescript
async trainPropertyValuation(): Promise<TrainingResult> {
  const hpyDataset = await db.select()
    .from(modelRegistry)
    .where(like(modelRegistry.trainingDatasetId, '%Valuation%'))
    .orderBy(desc(modelRegistry.trainingDate))
    .limit(1);
  
  return this.trainWithDataset('property-valuation', hpyDataset);
}
```

### Path 3: Feature Store (`featureStore.ts`)
```typescript
async saveMarketFeatures(data: MarketFeaturesData): Promise<void> {
  // HPY datasets feed into marketFeatures table
  await db.insert(marketFeatures).values({
    zoneId: data.zoneId,
    avgPricePerSqm: data.avgPricePerSqm,
    priceTrend30d: data.priceTrend30d,
    inflationRate: data.inflationRate,
    // ... from HPY dataset
  });
}
```

---

## Artifact Flow

```
HTML Artifact (Homepty Research)
    ↓
Data Archaeologist (extract series)
    ↓
Feature Architect (design schema)
    ↓
Transformer (generate CSV)
    ↓
[Content]-[Temporal]-[Model].csv
    ↓
Feature Store (PostgreSQL + Redis)
    ↓
Continuous Training (retrain models)
    ↓
Model Registry (version + metrics)
    ↓
Predictions (via API)
```

---

## Quick Reference: Model Data Requirements

### Property Valuation
- **Input**: `PropertyFeatures` interface (19 features)
- **Target**: `actualPrice` or `confirmedPrice`
- **Minimum**: 500 samples per zone
- **Required columns**: propertyId, zoneId, areaM2, bedrooms, bathrooms, locationScore, amenitiesScore

### Investment Analysis
- **Input**: `InvestmentFeatures` interface (15 features)
- **Target**: `label` (strong_buy|buy|hold|sell)
- **Minimum**: 80 samples, stratified
- **Required columns**: purchasePrice, monthlyRent, vacancyRate, zoneAppreciation, macroInflation

### Rental Analysis
- **Input**: `RentalTimeSeries` interface
- **Target**: `rentalPrice` forecast
- **Minimum**: 24 months per property type/zone
- **Required columns**: timestamp, propertyId, zoneId, rentalPrice, occupancyRate, demand

### Recommendation
- **Input**: `UserProfile` + `PropertyProfile`
- **Target**: interaction score / ranking
- **Minimum**: 100 users with 5+ interactions
- **Required columns**: userId, propertyId, interactionType, timestamp, searchHistory

### Semantic Search
- **Input**: Property/Zone features
- **Target**: 32-dim embedding vector
- **Minimum**: Full inventory
- **Required columns**: propertyId, zoneId, locationScore, amenitiesScore, investmentPotential

---

## Appendix: File Locations

| Component | Absolute Path |
|-----------|--------------|
| HPY-transformed datasets | `/Users/eduardovo/HPY-dataset-transformer/data/` |
| Brain model requirements | `agent-memory/homepty_brain_model_requirements.md` |
| This bridge document | `agent-memory/homepty_brain_connection_bridge.md` |
| Brain service directory | `~/Developer/homepty-brain-v1/server/services/` |
| Brain schema | `~/Developer/homepty-brain-v1/drizzle/schema.ts` |
| Brain ETL | `~/Developer/homepty-brain-v1/server/services/etlService.ts` |

