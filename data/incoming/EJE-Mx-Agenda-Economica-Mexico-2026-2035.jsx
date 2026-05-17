import { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, ReferenceLine, AreaChart, Area,
  ScatterChart, Scatter, ZAxis, Cell, CartesianGrid, Legend
} from "recharts";

const INFOGRAFIA_URL = "https://claude.ai/public/artifacts/fc211b36-13c1-4a9e-a9d5-69469fd8f96d";

/* ─── DATA ─────────────────────────────────────────────────────── */
const informalidadData = [
  { pais:"México",     inf:54.8, color:"#c3101a" },
  { pais:"Colombia",   inf:61.2, color:"#c87941" },
  { pais:"Perú",       inf:69.1, color:"#c87941" },
  { pais:"Brasil",     inf:38.7, color:"#5b8fa8" },
  { pais:"Chile",      inf:27.9, color:"#5b8fa8" },
  { pais:"OCDE prom.", inf:16.4, color:"#2a5080" },
  { pais:"Dinamarca",  inf: 8.3, color:"#2a5080" },
];

const convergenciaData = [
  {año:1993,sigma:0.510},{año:1995,sigma:0.508},{año:1997,sigma:0.503},
  {año:1999,sigma:0.505},{año:2001,sigma:0.511},{año:2003,sigma:0.518},
  {año:2005,sigma:0.521},{año:2007,sigma:0.525},{año:2009,sigma:0.528},
  {año:2011,sigma:0.531},{año:2013,sigma:0.538},{año:2015,sigma:0.541},
  {año:2017,sigma:0.544},{año:2019,sigma:0.548},{año:2021,sigma:0.552},
  {año:2023,sigma:0.560},
];

const costoEjesData = [
  { eje:"Clima\n& Energía",   costo:8.05, opp:2.80, color:"#1b6b6b" },
  { eje:"Finanzas\nPúblicas", costo:7.00, opp:4.38, color:"#6b4b8a" },
  { eje:"Dualidad\nInformal", costo:3.15, opp:3.15, color:"#c3101a" },
  { eje:"Bienestar\nSocial",  costo:4.38, opp:2.25, color:"#2a6b4a" },
  { eje:"Innovación\n& PTF",  costo:4.38, opp:2.63, color:"#b85c00" },
  { eje:"Cap.\nHumano",       costo:2.80, opp:1.05, color:"#14a0a6" },
  { eje:"Economía\nEspacial", costo:2.28, opp:3.15, color:"#5b3a8a" },
  { eje:"Instituciones",      costo:3.50, opp:2.28, color:"#8a3a3a" },
  { eje:"Macro &\nExterno",   costo:0.53, opp:6.30, color:"#1b6b3a" },
  { eje:"Medición\nEstadist.",costo:0.53, opp:2.25, color:"#0d7377" },
];

const pisaData = [
  { pais:"Corea del Sur", math:527, read:515, color:"#2a5080" },
  { pais:"OCDE prom.",    math:472, read:476, color:"#5b8fa8" },
  { pais:"Chile",         math:412, read:448, color:"#5b8fa8" },
  { pais:"Brasil",        math:379, read:410, color:"#c87941" },
  { pais:"México",        math:395, read:415, color:"#c3101a" },
  { pais:"Colombia",      math:383, read:408, color:"#c87941" },
];

const carbonoData = [
  { sector:"Eléctrico\n(renovables)", mac:12,  color:"#1b6b6b" },
  { sector:"Industrial\nmedio",       mac:55,  color:"#c87941" },
  { sector:"Industria\npesada",       mac:80,  color:"#b85c00" },
  { sector:"Transporte",              mac:95,  color:"#c3101a" },
  { sector:"Construcción",            mac:110, color:"#8a3a3a" },
];

const recaudacionData = [
  { pais:"Dinamarca",   pct:46.9 }, { pais:"Francia",    pct:45.4 },
  { pais:"OCDE prom.", pct:33.8 }, { pais:"Brasil",     pct:31.6 },
  { pais:"Colombia",   pct:19.8 }, { pais:"Chile",      pct:19.5 },
  { pais:"México",     pct:17.3, highlight:true },
];

const nearshoreData = [
  {año:2018,ied:30},{año:2019,ied:29},{año:2020,ied:27},{año:2021,ied:32},
  {año:2022,ied:36},{año:2023,ied:36},{año:2024,ied:37},
  {año:2025,ied:40,proj:true},{año:2026,ied:44,proj:true},
  {año:2027,ied:49,proj:true},{año:2028,ied:55,proj:true},
  {año:2029,ied:62,proj:true},{año:2030,ied:70,proj:true},
];
