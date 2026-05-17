# HPY-dataset-transformer — Resumen Ejecutivo

**Fecha**: 2026-05-09
**Estado**: ✅ OPERACIONAL — Sistema Multi-Agente funcionando, archivos fantasmas eliminados

---

## Qué es este proyecto

Sistema Multi-Agente (MAS) que transforma artefactos no estructurados (HTML, JSON, PDF, Markdown, JS const blocks, etc.) en datasets ML-ready para **Homepty Brain v1**.

**NO es una aplicación CLI. NO hay scripts. Los agentes hacen todo el trabajo.**

---

## Cómo usarlo

1. Proporciona un archivo de datos (cualquier formato).
2. Di: *"Transforma este artefacto en datasets para Homepty Brain."*
3. El sistema coordina agentes automáticamente.

**No ejecutes ningún comando.** No existe `python3 orchestrator.py`. No existe `scripts/transform.py`. Cualquier referencia a estos en documentación vieja es un fantasma — ignórala.

---

## Agentes del Sistema

| Agente | Archivo | Rol |
|--------|---------|-----|
| **Data Archaeologist** | `agents/data-archaeologist.md` | Extrae TODO dato del artefacto, cualquier formato |
| **Feature Architect** | `agents/feature-architect.md` | Diseña schema, mapea a modelos Brain v1, organiza filesystem |
| **Data Validator** | `agents/data-validator.md` | Valida contratos, quality score, rechaza si es necesario |

**Flujo:** `Data Archaeologist` → `Feature Architect` → `Data Validator`

---

## Estructura de Salida

```
/data/
├── /shared/                          ← Datasets multi-modelo (enrichment)
├── /ml_property-valuation/            ← Datasets para Property Valuation
├── /ml_investment-analysis/           ← Datasets para Investment Analysis
├── /ml_rental-analysis/               ← Datasets para Rental Analysis
├── /ml_recommendation/                ← Datasets para Recommendation
├── /ml_semantic-search/               ← Datasets para Semantic Search
└── /incoming/                         ← Handoff temporal + rechazados
```

Cada dataset vive en su propia carpeta con:
- `*.csv` (o `.json` / `.jsonl`)
- `report.md` (metadata + validación + cómo usar)

---

## Registro Maestro

`agent-memory/data_index.json` — índice unificado de todos los datasets con:
- `dataset_id`, `storage_path`, `target_models`, `quality_score`, `status`
- Arrays `by_model` y `by_status` para búsqueda rápida

---

## Referencias Clave

| Documento | Propósito |
|-----------|-----------|
| `CLAUDE.md` | Convenciones del proyecto y cómo procesar artifacts |
| `AGENTS.md` | Registro de agentes y responsabilidades del filesystem |
| `SKILL.md` (en `.claude/skills/artifact-to-dataset/`) | Trigger conditions, naming rules, filosofía sin límites |
| `agent-memory/homepty_brain_model_requirements.md` | Catálogo de 5 modelos Brain v1 con features requeridas |

---

## Version
- **Actual**: 3.1 — Agente-driven, Organizado por modelo, Fantasmas eliminados
- **Anterior**: 3.0 — Agente-driven, Sin scripts externos
- **Más viejo**: 2.0 — Multi-dominio genérico (17 dominios, usaba scripts)
- **Original**: 1.0 — Solo macroeconómico (hardcoded)
