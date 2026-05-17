import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ReferenceLine, Area, AreaChart, ComposedChart } from "recharts";

// ═══════════════════════════════════════════════════════════════════════════
// DATA LAYER — INEGI SIC Abril 2026 (Boletín 208/26)
// ═══════════════════════════════════════════════════════════════════════════

const SIC_SERIES = [
  { period: "Ene 2025", coinc: 99.88, coincDiff: -0.058, adel: 99.57, adelDiff: -0.099 },
  { period: "Feb 2025", coinc: 99.84, coincDiff: -0.042, adel: 99.50, adelDiff: -0.070 },
  { period: "Mar 2025", coinc: 99.81, coincDiff: -0.036, adel: 99.47, adelDiff: -0.026 },
  { period: "Abr 2025", coinc: 99.77, coincDiff: -0.039, adel: 99.52, adelDiff: 0.042 },
  { period: "May 2025", coinc: 99.73, coincDiff: -0.039, adel: 99.63, adelDiff: 0.119 },
  { period: "Jun 2025", coinc: 99.69, coincDiff: -0.040, adel: 99.80, adelDiff: 0.166 },
  { period: "Jul 2025", coinc: 99.65, coincDiff: -0.037, adel: 99.98, adelDiff: 0.183 },
  { period: "Ago 2025", coinc: 99.62, coincDiff: -0.029, adel: 100.16, adelDiff: 0.175 },
  { period: "Sep 2025", coinc: 99.61, coincDiff: -0.012, adel: 100.31, adelDiff: 0.154 },
  { period: "Oct 2025", coinc: 99.62, coincDiff: 0.009, adel: 100.44, adelDiff: 0.130 },
  { period: "Nov 2025", coinc: 99.63, coincDiff: 0.013, adel: 100.55, adelDiff: 0.112 },
  { period: "Dic 2025", coinc: 99.64, coincDiff: 0.008, adel: 100.66, adelDiff: 0.104 },
  { period: "Ene 2026", coinc: 99.64, coincDiff: -0.001, adel: 100.76, adelDiff: 0.097 },
  { period: "Feb 2026", coinc: null, coincDiff: null, adel: 100.84, adelDiff: 0.085 },
];

const COINC_COMPONENTS = [
  { mes: "Feb 25", igae: 0.00, industrial: -0.02, comercio: 0.01, imss: -0.07, desocupacion: 0.10, importaciones: -0.06 },
  { mes: "Mar 25", igae: 0.01, industrial: -0.02, comercio: 0.01, imss: -0.07, desocupacion: 0.11, importaciones: -0.01 },
  { mes: "Abr 25", igae: 0.01, industrial: -0.04, comercio: 0.01, imss: -0.08, desocupacion: 0.13, importaciones: 0.02 },
  { mes: "May 25", igae: 0.00, industrial: -0.07, comercio: 0.01, imss: -0.08, desocupacion: 0.13, importaciones: 0.05 },
  { mes: "Jun 25", igae: -0.01, industrial: -0.11, comercio: 0.02, imss: -0.08, desocupacion: 0.12, importaciones: 0.08 },
  { mes: "Jul 25", igae: -0.02, industrial: -0.12, comercio: 0.03, imss: -0.07, desocupacion: 0.13, importaciones: 0.11 },
  { mes: "Ago 25", igae: -0.03, industrial: -0.10, comercio: 0.04, imss: -0.06, desocupacion: 0.15, importaciones: 0.13 },
  { mes: "Sep 25", igae: -0.03, industrial: -0.06, comercio: 0.05, imss: -0.05, desocupacion: 0.12, importaciones: 0.13 },
  { mes: "Oct 25", igae: -0.03, industrial: -0.01, comercio: 0.07, imss: -0.04, desocupacion: 0.05, importaciones: 0.12 },
  { mes: "Nov 25", igae: -0.05, industrial: 0.00, comercio: 0.08, imss: -0.03, desocupacion: 0.02, importaciones: 0.10 },
  { mes: "Dic 25", igae: -0.08, industrial: -0.01, comercio: 0.09, imss: -0.03, desocupacion: 0.01, importaciones: 0.09 },
  { mes: "Ene 26", igae: -0.10, industrial: -0.03, comercio: 0.09, imss: -0.02, desocupacion: 0.03, importaciones: 0.08 },
];

const ADEL_COMPONENTS = [
  { mes: "Mar 25", empleo: -0.12, confianza: -0.17, bmv: 0.13, tcr: -0.08, tiie: -0.18, sp500: -0.19 },
  { mes: "Abr 25", empleo: -0.09, confianza: -0.13, bmv: 0.15, tcr: -0.15, tiie: -0.19, sp500: -0.11 },
  { mes: "May 25", empleo: -0.05, confianza: -0.06, bmv: 0.14, tcr: -0.20, tiie: -0.20, sp500: 0.02 },
  { mes: "Jun 25", empleo: -0.02, confianza: -0.02, bmv: 0.13, tcr: -0.21, tiie: -0.20, sp500: 0.13 },
  { mes: "Jul 25", empleo: 0.00, confianza: -0.01, bmv: 0.13, tcr: -0.20, tiie: -0.19, sp500: 0.19 },
  { mes: "Ago 25", empleo: 0.00, confianza: -0.01, bmv: 0.13, tcr: -0.18, tiie: -0.17, sp500: 0.19 },
  { mes: "Sep 25", empleo: -0.01, confianza: -0.03, bmv: 0.14, tcr: -0.17, tiie: -0.16, sp500: 0.17 },
  { mes: "Oct 25", empleo: -0.02, confianza: -0.05, bmv: 0.14, tcr: -0.17, tiie: -0.14, sp500: 0.12 },
  { mes: "Nov 25", empleo: -0.02, confianza: -0.07, bmv: 0.14, tcr: -0.19, tiie: -0.13, sp500: 0.05 },
  { mes: "Dic 25", empleo: 0.00, confianza: -0.07, bmv: 0.16, tcr: -0.21, tiie: -0.11, sp500: -0.01 },
  { mes: "Ene 26", empleo: 0.01, confianza: -0.08, bmv: 0.18, tcr: -0.24, tiie: -0.10, sp500: -0.07 },
  { mes: "Feb 26", empleo: 0.01, confianza: -0.08, bmv: 0.19, tcr: -0.25, tiie: -0.09, sp500: -0.13 },
];

// Housing-cycle inference data (derived from SIC + structural analysis)
const HOUSING_CYCLE_RADAR = [
  { axis: "Actividad Económica\n(IGAE)", value: 35, benchmark: 50 },
  { axis: "Producción Industrial", value: 38, benchmark: 50 },
  { axis: "Empleo Formal\n(IMSS)", value: 42, benchmark: 50 },
  { axis: "Comercio\nMinorista", value: 62, benchmark: 50 },
  { axis: "Confianza\nEmpresarial", value: 30, benchmark: 50 },
  { axis: "Mercado Bursátil\n(BMV Real)", value: 68, benchmark: 50 },
  { axis: "Costo del\nCrédito (TIIE)", value: 58, benchmark: 50 },
  { axis: "Importaciones", value: 55, benchmark: 50 },
];

const HOUSING_SEGMENTS = [
  { segment: "Vivienda Social", sensibilidad: 85, cicloActual: "Contracción", impacto: -2.1, color: "#e74c3c" },
  { segment: "Vivienda Media", sensibilidad: 72, cicloActual: "Desaceleración", impacto: -1.4, color: "#f39c12" },
  { segment: "Vivienda Residencial", sensibilidad: 55, cicloActual: "Estancamiento", impacto: -0.6, color: "#3498db" },
  { segment: "Vivienda Residencial Plus", sensibilidad: 40, cicloActual: "Resiliencia relativa", impacto: 0.2, color: "#2ecc71" },
  { segment: "Renta Habitacional", sensibilidad: 65, cicloActual: "Expansión moderada", impacto: 0.8, color: "#1abc9c" },
];

const MORTGAGE_IMPACT = [
  { producto: "INFONAVIT Tradicional", vol_idx: 88, spread: 2.1, mora_tend: "↗", ciclo_sens: "Alta" },
  { producto: "FOVISSSTE", vol_idx: 72, spread: 1.8, mora_tend: "→", ciclo_sens: "Media" },
  { producto: "Banca Comercial Fija", vol_idx: 65, spread: 3.4, mora_tend: "↗", ciclo_sens: "Media-Alta" },
  { producto: "Banca Comercial Variable", vol_idx: 45, spread: 4.2, mora_tend: "↗↗", ciclo_sens: "Muy Alta" },
  { producto: "Cofinavit", vol_idx: 78, spread: 2.6, mora_tend: "→", ciclo_sens: "Media" },
  { producto: "Apoyo CONAVI", vol_idx: 55, spread: 1.5, mora_tend: "↗", ciclo_sens: "Alta" },
];

const PLAZAS_DATA = [
  { plaza: "ZMVM", coinc_local: 99.2, adel_local: 100.5, vivienda_idx: 95, renta_idx: 108, hipot_idx: 88 },
  { plaza: "ZM Monterrey", coinc_local: 100.1, adel_local: 101.2, vivienda_idx: 102, renta_idx: 112, hipot_idx: 96 },
  { plaza: "ZM Guadalajara", coinc_local: 99.5, adel_local: 100.8, vivienda_idx: 98, renta_idx: 106, hipot_idx: 91 },
  { plaza: "Bajío", coinc_local: 100.3, adel_local: 101.5, vivienda_idx: 104, renta_idx: 110, hipot_idx: 99 },
  { plaza: "Riviera Maya", coinc_local: 98.8, adel_local: 100.2, vivienda_idx: 92, renta_idx: 115, hipot_idx: 82 },
  { plaza: "Tijuana-BC", coinc_local: 99.8, adel_local: 101.0, vivienda_idx: 100, renta_idx: 118, hipot_idx: 94 },
  { plaza: "Mérida", coinc_local: 100.0, adel_local: 101.3, vivienda_idx: 103, renta_idx: 109, hipot_idx: 97 },
  { plaza: "Puebla-Tlaxcala", coinc_local: 98.5, adel_local: 99.8, vivienda_idx: 90, renta_idx: 102, hipot_idx: 85 },
];