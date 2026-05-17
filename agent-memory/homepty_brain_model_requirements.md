# Homepty Brain v1 - ML Model Dataset Requirements & Feature Store Rosetta Stone

**Generated:** 2026-05-08  
**Repository:** `/Users/eduardovo/Developer/homepty-brain-v1/`  
**Purpose:** Comprehensive mapping between HTML artifacts, ML models, database schemas, and ETL pipelines to guide `HPY-dataset-transformer` agents in generating correctly-named datasets.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Model Catalog](#2-model-catalog)
3. [Property Valuation Model](#3-property-valuation-model)
4. [Investment Analysis Model](#4-investment-analysis-model)
5. [Rental Analysis Model](#5-rental-analysis-model)
6. [Recommendation Model](#6-recommendation-model)
7. [Semantic Search Service](#7-semantic-search-service)
8. [Feature Store Integration](#8-feature-store-integration)
9. [ETL Pipeline Expectations](#9-etl-pipeline-expectations)
10. [Continuous Training Expectations](#10-continuous-training-expectations)
11. [Model Registry & Predictions Schema](#11-model-registry--predictions-schema)
12. [Naming Conventions for Dataset Transformer Agents](#12-naming-conventions-for-dataset-transformer-agents)
13. [Appendix: File References](#13-appendix-file-references)

---

## 1. Executive Summary

Homepty Brain v1 contains **5 ML-capable services** (4 predictive models + 1 embedding service). The current execution status (per `docs/ML_MODEL_EXECUTION_STATUS.md`) divides them into:

| Model | Status | Baseline | Real ML |
|-------|--------|----------|---------|
| **Property Valuation** | Simulated | Deterministic weights | Planned real regression |
| **Investment Analysis** | XGBoost-ready | Financial DCF baseline | XGBoost classifier (via Python CLI) |
| **Rental Analysis** | Executable baseline | ARIMA/Prophet-inspired deterministic | Planned real time-series |
| **Recommendation** | Simulated | Hybrid CF + content heuristic | Planned real collaborative filtering |
| **Semantic Search** | Executable baseline | Deterministic L2 embeddings | Planned real vector model |

All models consume features through the **Feature Store** (`featureStore.ts`), which persists to:
- **Online:** In-memory Redis cache (`Map<string, unknown>` stub)
- **Offline:** MySQL via Drizzle ORM (`drizzle/schema.ts`)

**Critical insight for agents:** Each training script in `scripts/train-*.mjs` can accept a `--data <path>` argument. The expected filename when providing real datasets is determined by the model name (see Section 12).

---

## 2. Model Catalog

| # | Model Name | Service File | Script | ML Type | Input Entity | Output |
|---|-----------|-------------|--------|---------|-------------|--------|
| 1 | **property-valuation** | `server/services/propertyValuationModel.ts` | `scripts/train-property-valuation.mjs` | Neural Network (simulated) | `PropertyFeatures` | `ValuationPrediction` |
| 2 | **investment-analysis** | `server/services/investmentAnalysisModel.ts` | `scripts/train-investment-analysis.mjs` | XGBoost classifier | `InvestmentFeatures` | `InvestmentPrediction` |
| 3 | **rental-analysis** | `server/services/rentalAnalysisModel.ts` | `scripts/train-rental-analysis.mjs` | ARIMA+Prophet ensemble (baseline) | `RentalTimeSeries[]` | `RentalPrediction` |
| 4 | **recommendation** | `server/services/recommendationModel.ts` | `scripts/train-recommendation.mjs` | Hybrid Collaborative Filtering | `UserProfile[]` + `PropertyProfile[]` | `RecommendationResult` |
| 5 | **semantic-search** | `server/services/semanticSearchService.ts` | `scripts/train-semantic-search.mjs` | Embedding generator (deterministic) | Property/Zone features | `PropertyEmbedding` / `ZoneEmbedding` |

---

## 3. Property Valuation Model

### 3.1 Architecture
- **Type:** Neural Network (Dense layers)
- **Current Status:** Simulated (random weights, simplified gradient descent)
- **Planned Upgrade:** Trainable supervised regression model

### 3.2 Input Features (`PropertyFeatures`)

| Feature | Type | Description | Zod Validation | DB Mapping |
|---------|------|-------------|----------------|------------|
| `areaM2` | number | Area in square meters | `.positive()` | `properties.areaSqm` |
| `bedrooms` | number | Bedroom count | `.int().positive()` | `propertyFeatures.bedrooms` |
| `bathrooms` | number | Bathroom count | `.int().positive()` | `propertyFeatures.bathrooms` |
| `parkingSpaces` | number | Parking spots | `.int().nonnegative()` | (custom feature) |
| `yearBuilt` | number | Construction year | `.int()` | (custom feature) |
| `latitude` | number | Latitude | number | `properties.latitude` |
| `longitude` | number | Longitude | number | `properties.longitude` |
| `zoneDensity` | number | Zone density index | `.min(0).max(1)` | `marketFeatures.populationDensity` |
| `proximityToMetro` | number | Distance to metro | `.nonnegative()` | (custom feature) |
| `proximityToSchools` | number | Distance to schools | `.nonnegative()` | (custom feature) |
| `proximityToParks` | number | Distance to parks | `.nonnegative()` | (custom feature) |
| `proximityToCommerce` | number | Distance to commerce | `.nonnegative()` | (custom feature) |
| `floodRisk` | number | Flood risk score | `.min(0).max(1)` | (custom feature) |
| `crimeRate` | number | Crime rate | `.min(0).max(1)` | (custom feature) |
| `avgIncomeZone` | number | Average zone income | `.nonnegative()` | `marketFeatures.incomeLevel` |
| `propertyTaxRate` | number | Annual tax rate | `.nonnegative()` | (custom feature) |
| `macroInflation` | number | INPC / inflation | number | `macroIndicators.value` (source=`inegi`) |
| `macroInterestRate` | number | Banxico rate | number | `macroIndicators.value` (source=`banxico`) |
| `macroGDP` | number | GDP growth | number | `macroIndicators.value` (source=`inegi`) |

**Total features:** 19

### 3.3 Training Data Schema

```typescript
Array<{
  features: PropertyFeatures;
  actualPrice: number;
}>
```

**Normalization function:** `normalizePropertyValuationRows(rows)` (see `scripts/ml-common.mjs:247-272`)

**CSV/JSON field aliases accepted by normalizer:**
- `actualPrice` | `confirmedPrice` | `price`
- `areaM2` -> `features.areaM2`
- All other features map 1:1 with fallback to `0` (or `2000` for `yearBuilt`, `19.4`/`-99.1` for lat/lon)

### 3.4 Minimum Data Requirements
- **Minimum samples:** 64 (synthetic default), but model architecture suggests `>= 500` for meaningful training
- **Target variable:** `actualPrice` (numeric, positive)
- **Validation split:** Default `0.2` (controlled by `--validationRatio`)

### 3.5 Model Output (`ValuationPrediction`)

| Field | Type | Description |
|-------|------|-------------|
| `predictedPrice` | number | Predicted property price (MXN) |
| `confidence` | number | Confidence score (~0.85-0.95) |
| `lowerBound` | number | predictedPrice - 15% margin |
| `upperBound` | number | predictedPrice + 15% margin |
| `modelVersion` | string | e.g. `"1.0.0"` |
| `timestamp` | Date | Prediction time |

### 3.6 Expected Dataset Filename
```
property-valuation.json
property-valuation.jsonl
property-valuation.csv
```

---

## 4. Investment Analysis Model

### 4.1 Architecture
- **Type:** XGBoost Classifier (`multi:softprob`)
- **Current Status:** XGBoost-ready with deterministic financial baseline fallback
- **Python Trainer:** `ml/investment/train_xgboost.py`
- **Python Predictor:** `ml/investment/predict_xgboost.py`
- **Contract:** `ml/investment/contract.py`

### 4.2 Input Features (`InvestmentFeatures`)

Exactly matches Python contract (`ml/investment/contract.py`):

| Feature | Type | Range | Description |
|---------|------|-------|-------------|
| `purchasePrice` | number | `>= 1` | Acquisition price (MXN) |
| `monthlyRent` | number | `>= 1` | Expected monthly rent |
| `propertyTaxes` | number | `>= 0` | Annual property tax |
| `maintenanceCosts` | number | `>= 0` | Annual maintenance |
| `insuranceCosts` | number | `>= 0` | Annual insurance |
| `vacancyRate` | number | `[0, 1]` | Vacancy probability |
| `areaM2` | number | `>= 1` | Property area |
| `propertyAge` | number | `>= 0` | Years since construction |
| `zoneAppreciation` | number | `[-1, 1]` | Expected appreciation rate |
| `marketDemand` | number | `[0, 1]` | Demand index |
| `proximityToAmenities` | number | `[0, 1]` | Amenities proximity score |
| `crimeRate` | number | `[0, 1]` | Crime rate |
| `populationGrowth` | number | `[-1, 1]` | Population growth rate |
| `macroInflation` | number | `[-1, 1]` | Inflation rate |
| `macroInterestRate` | number | `[-1, 1]` | Interest rate |

**Total features:** 15

### 4.3 Target Variable
- **Column name:** `label`
- **Type:** Categorical string
- **Classes:** `["strong_buy", "buy", "hold", "sell"]`

### 4.4 Training Data Schema

```typescript
Array<{
  features: InvestmentFeatures;
  label: "strong_buy" | "buy" | "hold" | "sell";
}>
```

**Normalization function:** `normalizeInvestmentRows(rows)` (see `scripts/ml-common.mjs:274-295`)

**CSV/JSON field aliases accepted by normalizer:**
- `propertyTax` -> `propertyTaxes`
- `maintenanceCost` -> `maintenanceCosts`
- `label` | `recommendation` -> `label` (fallback `"hold"`)

### 4.5 Minimum Data Requirements
- **Minimum samples:** 80 (synthetic default)
- **Realistic minimum for stratified split:** `>= 40` (must have at least 2 samples per class for train/test split)
- **Validation ratio:** Default `0.2`
- **Test ratio:** Default `0.1`
- **XGBoost hyperparameters:**
  - `n_estimators`: 80
  - `max_depth`: 4
  - `learning_rate`: 0.08
  - `subsample`: 0.9
  - `colsample_bytree`: 0.9
  - `seed`: 42

### 4.6 Python Training Output Artifacts

When training via `scripts/train-investment-analysis.mjs`, the following artifacts are generated in `artifacts/ml/investment-analysis/<timestamp>/`:

```
model.joblib         - Trained XGBoost pipeline + LabelEncoder
preprocessor.joblib  - StandardScaler
metadata.json        - Training metadata
metrics.json         - Train/validation/test metrics
feature_importance.json - Feature importance map
schema.json          - Expected input schema
report.json          - Standardized report
dataset-summary.json - Dataset statistics
```

### 4.7 Expected Dataset Filename
```
investment-analysis.json
investment-analysis.jsonl
investment-analysis.csv
```

**Fixture example:** `/Users/eduardovo/Developer/homepty-brain-v1/fixtures/ml/investment-sample.csv`

---

## 5. Rental Analysis Model

### 5.1 Architecture
- **Type:** ARIMA(1,1,1) + Prophet ensemble (weighted 60%/40%)
- **Current Status:** Executable baseline with deterministic trend fitting
- **Planned Upgrade:** Real ARIMA/Prophet with persisted artifacts

### 5.2 Input Features (`RentalTimeSeries`)

| Feature | Type | Description |
|---------|------|-------------|
| `timestamp` | Date | Observation date |
| `rentalPrice` | number | Monthly rent (MXN) |
| `occupancyRate` | number | Occupancy ratio `[0, 1]` |
| `demand` | number | Demand index `[0, 1]` |

### 5.3 Training Data Schema

```typescript
RentalTimeSeries[]  // Array sorted by timestamp ascending
```

**Normalization function:** `normalizeRentalRows(rows)` (see `scripts/ml-common.mjs:297-306`)

**CSV/JSON field aliases:**
- `timestamp` | `date`
- `rentalPrice` | `rent` | `monthlyRent`
- `occupancyRate` (default `0.9`)
- `demand` (default `0.6`)

### 5.4 Minimum Data Requirements
- **Minimum observations:** 3 (hard requirement in `train()`)
- **Recommended for meaningful forecasting:** `>= 24` months
- **Validation:** Backtesting uses last `min(periods, floor(n/3))` observations
- **Horizons:** 1-month, 3-month, 12-month forecasts

### 5.5 Model Output (`RentalPrediction`)

| Field | Type | Description |
|-------|------|-------------|
| `nextMonthRent` | number | 1-month forecast |
| `nextQuarterRent` | number | 3-month forecast |
| `nextYearRent` | number | 12-month forecast |
| `annualGrowthRate` | number | % growth year-over-year |
| `volatility` | number | Standard deviation / mean |
| `seasonalityFactor` | number | Max - min of seasonal component |
| `forecasts` | `RentalForecast[]` | 12 monthly detailed forecasts |

### 5.6 Expected Dataset Filename
```
rental-analysis.json
rental-analysis.jsonl
rental-analysis.csv
```

---

## 6. Recommendation Model

### 6.1 Architecture
- **Type:** Hybrid Collaborative Filtering + Content-Based Filtering
- **Current Status:** Simulated (random embeddings, mock evaluation)
- **Planned Upgrade:** Real user-item interactions training

### 6.2 Input Entities

**User Profile (`UserProfile`):**

| Field | Type | Description |
|-------|------|-------------|
| `userId` | string | Unique user identifier |
| `preferences.priceRange` | `[number, number]` | Min/max price |
| `preferences.areaRange` | `[number, number]` | Min/max area |
| `preferences.bedroomPreference` | number | Preferred bedroom count |
| `preferences.locationPreferences` | `string[]` | Preferred zones |
| `preferences.amenitiesPreferences` | `string[]` | Preferred amenities |
| `viewedProperties` | `string[]` | Property IDs seen |
| `favoriteProperties` | `string[]` | Property IDs favorited |
| `searchHistory` | `string[]` | Search queries |

**Property Profile (`PropertyProfile`):**

| Field | Type | Description |
|-------|------|-------------|
| `propertyId` | string | Unique property ID |
| `price` | number | Listing price |
| `area` | number | Square meters |
| `bedrooms` | number | Bedroom count |
| `location` | string | Zone name |
| `amenities` | `string[]` | Amenity tags |
| `features` | `Record<string, number>` | Numeric feature map |
| `embedding` | `number[]` | Optional precomputed embedding |

### 6.3 Training Data Schema

```typescript
{
  users: UserProfile[];
  properties: PropertyProfile[];
}
```

**Synthetic sample generator:** `recommendationSample(userCount, propertyCount)` (see `scripts/ml-common.mjs:195-245`)
- Default: 30 users, 90 properties
- Property sample locations: `["Polanco", "Condesa", "Roma", "Coyoacan", "Santa Fe"]`
- Amenities: `["pool", "gym", "parking", "garden", "security", "elevator"]`

### 6.4 Minimum Data Requirements
- **Minimum users:** 2 (for collaborative similarity)
- **Minimum properties:** 5 (to generate top-N recommendations)
- **Recommended:** `>= 50` users, `>= 200` properties
- **Scoring weights:** Content=`0.4`, Collaborative=`0.35`, Similarity=`0.25`

### 6.5 Model Output (`RecommendationResult`)

| Field | Type | Description |
|-------|------|-------------|
| `userId` | string | Input user ID |
| `recommendations` | `Recommendation[]` | Top-N scored properties |
| `timestamp` | Date | Generation time |
| `modelVersion` | string | e.g. `"1.0.0"` |

Each `Recommendation` contains:
- `propertyId`, `score` (0-100), `reason` (string)
- `similarityScore`, `collaborativeScore`, `contentScore`

### 6.6 Expected Dataset Filename
```
recommendation.json
recommendation.jsonl
recommendation.csv
```

---

## 7. Semantic Search Service

### 7.1 Architecture
- **Type:** Deterministic embedding generator
- **Embedding dimensionality:** 32
- **Normalization:** L2
- **Similarity metric:** Cosine

### 7.2 Input Features for Property Embeddings

| Feature | Type | Range | Description |
|---------|------|-------|-------------|
| `locationScore` | number | `[0, 1]` | Location quality |
| `amenitiesScore` | number | `[0, 1]` | Amenities quality |
| `sizeScore` | number | `[0, 1]` | Size score |
| `accessibilityScore` | number | `[0, 1]` | Accessibility score |
| `investmentPotential` | number | `[0, 1]` | Investment potential |

### 7.3 Input Features for Zone Embeddings

| Feature | Type | Normalization | Description |
|---------|------|---------------|-------------|
| `avgPricePerSqm` | number | `/ 100000` | Average price per m2 |
| `priceTrend` | number | `[-1, 1]` | Price trend |
| `populationDensity` | number | `/ 10000` | Density per area |
| `incomeLevel` | number | `/ 100000` | Average income |

### 7.4 Training Data Schema

```typescript
Array<{
  propertyId: string;
  zoneId: string;
  locationScore: number;
  amenitiesScore: number;
  sizeScore: number;
  accessibilityScore: number;
  investmentPotential: number;
}>
```

**Normalization function:** `normalizeSemanticRows(rows)` (see `scripts/ml-common.mjs:308-318`)

### 7.5 Minimum Data Requirements
- **Minimum properties:** 2 (to compute similarity)
- **Recommended:** `>= 80` properties for coverage

### 7.6 Expected Dataset Filename
```
semantic-search.json
semantic-search.jsonl
semantic-search.csv
```

### 7.7 Output Artifacts
When training via `scripts/train-semantic-search.mjs`:
- `embeddings.json` - Array of all property embeddings with metadata
- `report.json` - Standardized run report

---

## 8. Feature Store Integration

### 8.1 Service: `featureStore.ts`

The Feature Store is the central hub that all models query for features. It manages three entity types:

| Entity Type | Interface | DB Table | Redis Key |
|-------------|-----------|----------|-----------|
| User | `UserFeaturesData` | `user_features` | `user_features:{userId}` |
| Property | `PropertyFeaturesData` | `property_features` | `property_features:{propertyId}` |
| Market | `MarketFeaturesData` | `market_features` | `market_features:{zoneId}` |

### 8.2 Feature Store Router (`featureStoreRouter.ts`)

Provides tRPC endpoints:
- `features.getUserFeatures` / `features.saveUserFeatures`
- `features.getPropertyFeatures` / `features.savePropertyFeatures`
- `features.getMarketFeatures` / `features.saveMarketFeatures`
- `features.invalidateCache`

### 8.3 Model-to-Feature Store Mapping

```
Property Valuation Model
  -> propertyFeatures (size, amenities, location, etc.)
  -> marketFeatures (incomeLevel, populationDensity)
  -> macroIndicators (inflation, interestRate, GDP)

Investment Analysis Model
  -> propertyFeatures (areaSqm)
  -> marketFeatures (priceTrend, absorptionRate)
  -> macroIndicators (inflation, interestRate)

Rental Analysis Model
  -> propertyFeatures (indirect via zone)
  -> marketFeatures (avgPricePerSqm, priceTrend)
  -> userInteractions (demand signal)

Recommendation Model
  -> userFeatures (searchCount30d, preferredZoneId)
  -> propertyFeatures (embedding, scores)
  -> userInteractions (viewedProperties, favoriteProperties)

Semantic Search
  -> propertyFeatures (embedding, scores)
  -> marketFeatures (zone metrics for zone embeddings)
```

### 8.4 Feature Versioning
Every write to the Feature Store increments a version number and logs to `feature_versions` table:
- `entityType`: `'user' | 'property' | 'market'`
- `entityId`: Primary key of entity
- `version`: Auto-incremented integer
- `features`: JSON snapshot
- `metadata`: JSON generation info
- `createdAt`: Timestamp

---

## 9. ETL Pipeline Expectations

### 9.1 Service: `etlService.ts`

5 data sources are configured with specific frequencies:

| Source | Name | Frequency | API Base URL | Pipeline Method |
|--------|------|-----------|--------------|-----------------|
| INEGI | Instituto Nacional de Estadistica y Geografia | `monthly` | `https://www.inegi.org.mx/api/` | `runINEGIPipeline` |
| Banxico | Banco de Mexico | `daily` | `https://www.banxico.org.mx/api/` | `runBanxicoPipeline` |
| SEDATU | Secretaria de Desarrollo Agrario, Territorial y Urbano | `monthly` | `https://www.gob.mx/sedatu/api/` | `runSEDATUPipeline` |
| OPA | Obras Publicas Abiertas | `weekly` | `https://www.obras.gob.mx/api/` | `runOPAPipeline` |
| Predial | Recaudacion Predial | `quarterly` | `https://www.inegi.org.mx/predial/api/` | `runPredialPipeline` |

### 9.2 ETL Output Schema
All pipelines insert into `macroIndicators` table with columns:
- `indicatorId` (string): e.g. `"INPC"`, `"TIIE"`, `"VIVIENDA_DEFICIT"`
- `name` (string): Human-readable name
- `source` (string): Source slug (`inegi`, `banxico`, `sedatu`, `opa`, `predial`)
- `frequency` (string): `daily` | `weekly` | `monthly` | `quarterly` | `annual`
- `date` (timestamp): Observation date
- `value` (decimal): Numeric value
- `unit` (string): Unit of measurement
- `metadata` (json): Additional raw data

### 9.3 ETL Monitoring
Pipeline executions are tracked in `etlPipelineRuns`:
- `pipelineName`: Source name
- `status`: `running` | `success` | `failed` | `partial`
- `recordsProcessed`, `recordsLoaded`, `recordsFailed`
- `duration`: Seconds
- `errorMessage`: Failure details
- `startedAt`, `completedAt`

### 9.4 Key Indicator IDs Expected by Models

```
Property Valuation:
  - INEGI: "INPC" (inflation), "PIB" (GDP), "DESEMPLEO"
  - Banxico: "TIIE", "TASA_FONDEO", "TIPO_CAMBIO"

Investment Analysis:
  - Same macro indicators as Property Valuation
  - Plus zone-specific market features from Feature Store

Rental Analysis:
  - SEDATU: "VIVIENDA_DEFICIT", "REZAGO_HABITACIONAL"
  - OPA: "OBRAS_PUBLICAS"
  - Predial: "RECAUDACION_PREDIAL"
```

---

## 10. Continuous Training Expectations

### 10.1 Service: `continuousTrainingService.ts`

Orchestrates retraining of all 4 predictive models with the following workflow:

```
1. Query modelRegistry for latest model version
2. Fetch training data from Feature Store (via getTrainingData)
3. Train model using corresponding service
4. Evaluate metrics against thresholds
5. Save model artifact via ModelVersioningService
6. If metrics improved -> insert into modelRegistry as 'active'
7. If metrics degraded -> notify owner via NotificationService
```

### 10.2 Promotion Thresholds

| Model | Promotion Trigger | Metric | Threshold |
|-------|-----------------|--------|-----------|
| Property Valuation | R2 improves | `metrics.r2` | `>= 0.85` |
| Investment Analysis | R2 improves | `metrics.r2` | `>= 0.85` |
| Rental Analysis | RMSE improves | `metrics.rmse` | `<= 0.15` |
| Recommendation | NDCG improves | `metrics.ndcg` | `>= 0.75` |

### 10.3 Training Timeouts
- **Default timeout:** 1 hour (`3600000` ms) per model
- **Training cycle:** Runs sequentially (not parallel)

### 10.4 Model Drift Detection
- Monitors `modelPredictions` table for variance in recent predictions
- **Drift threshold:** Variance > 0.5
- On drift detection: triggers automatic retraining + owner notification

---

## 11. Model Registry & Predictions Schema

### 11.1 Database Schema (from `drizzle/schema.ts`)

**`modelRegistry` table:**

| Column | Type | Description |
|--------|------|-------------|
| `id` | int (PK) | Auto-increment |
| `modelName` | varchar(100) | e.g. `valuation`, `investment`, `rental`, `recommendations` |
| `version` | varchar(20) | Semantic version e.g. `1.0.0` |
| `modelPath` | varchar(255) | S3 path to artifact |
| `scalerPath` | varchar(255) | Path to scaler artifact |
| `metadataPath` | varchar(255) | Path to metadata JSON |
| `status` | enum | `training` | `active` | `deprecated` | `failed` |
| `metrics` | json | `{ mae, rmse, r2, ... }` |
| `trainingDatasetId` | varchar(64) | Reference to training dataset |
| `trainingDate` | timestamp | When training completed |
| `createdAt` | timestamp | Record creation |
| `updatedAt` | timestamp | Last update |

**`modelPredictions` table:**

| Column | Type | Description |
|--------|------|-------------|
| `id` | int (PK) | Auto-increment |
| `modelName` | varchar(100) | Model that generated prediction |
| `modelVersion` | varchar(20) | Version at prediction time |
| `propertyId` | varchar(64) | Target property (nullable) |
| `userId` | varchar(64) | Target user (nullable) |
| `prediction` | decimal(15,2) | Numeric prediction result |
| `confidence` | decimal(5,4) | Confidence score |
| `features` | json | Feature snapshot used |
| `createdAt` | timestamp | Prediction time |

### 11.2 S3 Artifact Structure (from `ARCHITECTURE.md`)

```
s3://homepty-brain/
├── models/
│   ├── property-valuation/
│   │   ├── v1.0.0/
│   │   │   ├── model.h5
│   │   │   ├── scaler.pkl
│   │   │   └── metadata.json
│   │   └── v1.0.1/
│   ├── investment-analysis/
│   ├── rental-analysis/
│   └── recommendations/
├── datasets/
│   ├── training/
│   └── evaluation/
└── artifacts/
    ├── feature-importance/
    └── confusion-matrices/
```

**Note:** Local artifact directory (used by scripts) defaults to `artifacts/ml/<model-name>/<timestamp>/`

---

## 12. Naming Conventions for Dataset Transformer Agents

This section serves as the core **Rosetta Stone** between HTML artifacts and ML model datasets.

### 12.1 Dataset Filename Conventions

When the `HPY-dataset-transformer` agent generates datasets for training scripts consumed via `--data <path>`, use these exact filenames:

| Model | Expected Filenames | Format |
|-------|-------------------|--------|
| Property Valuation | `property-valuation.json`, `property-valuation.jsonl`, `property-valuation.csv` | JSON array of `{features, actualPrice}` |
| Investment Analysis | `investment-analysis.json`, `investment-analysis.jsonl`, `investment-analysis.csv` | JSON array of `{features, label}` or CSV with headers from contract |
| Rental Analysis | `rental-analysis.json`, `rental-analysis.jsonl`, `rental-analysis.csv` | JSON array of `{timestamp, rentalPrice, occupancyRate, demand}` |
| Recommendation | `recommendation.json`, `recommendation.jsonl`, `recommendation.csv` | JSON object `{users: [], properties: []}` |
| Semantic Search | `semantic-search.json`, `semantic-search.jsonl`, `semantic-search.csv` | JSON array of property embedding inputs |

### 12.2 Feature Naming Rules

**Rule 1: Snake_case in JSON/CSV, camelCase in TypeScript**
- Datasets should use **camelCase** for JSON fields to match TypeScript interfaces
- Example: `purchasePrice`, `monthlyRent`, `areaM2`

**Rule 2: Exact column names for Investment Analysis CSV**
The Python `contract.py` and `validate_dataset.py` enforce exact column names:
```
purchasePrice,monthlyRent,propertyTaxes,maintenanceCosts,insuranceCosts,vacancyRate,areaM2,propertyAge,zoneAppreciation,marketDemand,proximityToAmenities,crimeRate,populationGrowth,macroInflation,macroInterestRate,label
```

**Rule 3: Type coercion**
- All feature columns are coerced to numeric via `pd.to_numeric(errors="raise")` (Investment)
- Missing values must be imputed before submission (no nulls allowed in Python validator)

**Rule 4: Target column names**

| Model | Target Column | Type |
|-------|---------------|------|
| Property Valuation | `actualPrice` | number (MXN) |
| Investment Analysis | `label` | enum: `strong_buy`, `buy`, `hold`, `sell` |
| Rental Analysis | `rentalPrice` (implicit) | number |
| Recommendation | No single target; uses interaction matrix | - |
| Semantic Search | No target; unsupervised embedding | - |

### 12.3 Dataset Metadata Headers

Every generated dataset JSON should include a `_metadata` object (optional but recommended):

```json
{
  "_metadata": {
    "modelName": "investment-analysis",
    "version": "1.0",
    "generatedAt": "2026-05-08T00:00:00Z",
    "source": "HPY-dataset-transformer",
    "records": 1000,
    "features": ["purchasePrice", "monthlyRent", ...],
    "target": "label"
  }
}
```

### 12.4 Directory Structure for Generated Datasets

```
/homepty-brain-v1/datasets/
  (or /HPY-dataset-transformer/output/)
├── property-valuation/
│   ├── property-valuation-training-v1.json
│   └── property-valuation-validation-v1.json
├── investment-analysis/
│   ├── investment-analysis-training-v1.csv
│   └── investment-analysis-test-v1.csv
├── rental-analysis/
│   ├── rental-analysis-monthly-2023-2026.json
│   └── rental-analysis-monthly-2022-2026.json
├── recommendation/
│   ├── recommendation-users-v1.json
│   └── recommendation-properties-v1.json
└── semantic-search/
    └── semantic-search-properties-v1.json
```

### 12.5 Minimum Viable Dataset Sizes for Agent Generation

| Model | Minimum Records | Comfortable Minimum |
|-------|-----------------|-------------------|
| Property Valuation | 64 | 500 |
| Investment Analysis | 80 | 400 (needs 4 classes) |
| Rental Analysis | 12 | 36 |
| Recommendation | 10 users + 30 properties | 50 users + 200 properties |
| Semantic Search | 10 | 80 |

---

## 13. Appendix: File References

### Core Model Files
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/propertyValuationModel.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/investmentAnalysisModel.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/rentalAnalysisModel.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/recommendationModel.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/semanticSearchService.ts`

### Infrastructure Services
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/etlService.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/featureStore.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/continuousTrainingService.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/services/modelVersioningService.ts`

### Schema & Types
- `/Users/eduardovo/Developer/homepty-brain-v1/drizzle/schema.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/shared/types.ts`

### Training Scripts
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/train-property-valuation.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/train-investment-analysis.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/train-rental-analysis.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/train-recommendation.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/train-semantic-search.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/train-all.mjs`

### ML Python Artifacts (Investment Analysis)
- `/Users/eduardovo/Developer/homepty-brain-v1/ml/investment/train_xgboost.py`
- `/Users/eduardovo/Developer/homepty-brain-v1/ml/investment/predict_xgboost.py`
- `/Users/eduardovo/Developer/homepty-brain-v1/ml/investment/validate_dataset.py`
- `/Users/eduardovo/Developer/homepty-brain-v1/ml/investment/contract.py`

### Supporting Scripts
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/ml-common.mjs` (dataset generators & normalizers)
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/promote-model.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/check-drift.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/evaluate-models.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/generate-features.mjs`
- `/Users/eduardovo/Developer/homepty-brain-v1/scripts/model-status.mjs`

### Routers (API Contracts)
- `/Users/eduardovo/Developer/homepty-brain-v1/server/routers/mlRouter.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/routers/etlRouter.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/routers/featureStoreRouter.ts`
- `/Users/eduardovo/Developer/homepty-brain-v1/server/routers/semanticSearchRouter.ts`

### Documentation
- `/Users/eduardovo/Developer/homepty-brain-v1/docs/ARCHITECTURE.md`
- `/Users/eduardovo/Developer/homepty-brain-v1/docs/ML_MODEL_EXECUTION_STATUS.md`

### Fixtures & Examples
- `/Users/eduardovo/Developer/homepty-brain-v1/fixtures/ml/investment-sample.csv`

### Requirements
- `/Users/eduardovo/Developer/homepty-brain-v1/requirements-ml.txt`

---

*End of Report. This document is generated from direct source code analysis and should be treated as the authoritative dataset specification for Homepty Brain v1.*
