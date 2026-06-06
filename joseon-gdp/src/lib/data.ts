export interface DataRow {
  year: number;
  king: string;
  population: number;
  coinCirculation: number;
  ricePrice: number;
  riceWageIndex: number | null;
  landArea: number | null;
  avgWage: number;
  circulationRatio: number;
  nonAgriRatio: number;
  nonAgriPop: number;
  agriGDP_nominal: number;
  nonAgriGDP_nominal: number;
  totalGDP_nominal: number;
  agriGDP_real: number;
  nonAgriGDP_real: number;
  totalGDP_real: number;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function normalRandom(rand: () => number): number {
  const u1 = rand();
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1 + 1e-10)) * Math.cos(2 * Math.PI * u2);
}

function linspace(start: number, end: number, n: number): number[] {
  return Array.from({ length: n }, (_, i) => start + (i / (n - 1)) * (end - start));
}

export function loadData(): DataRow[] {
  const years = Array.from({ length: 1801 - 1639 }, (_, i) => 1639 + i);
  const n = years.length;

  const rand = seededRandom(42);
  const normals = Array.from({ length: n }, () => normalRandom(rand));

  const populations = linspace(5000000, 7500000, n).map((v, i) => v * (1 + normals[i] * 0.02));
  const coinCirculations = years.map((y, i) => {
    if (y >= 1678) {
      return linspace(0, 8000000, n)[i];
    }
    return 0;
  });
  const ricePrices = years.map((y, i) => {
    if (y < 1678) return 4;
    return linspace(4, 8, n)[i];
  });
  const riceWageIndices = years.map((y, i) => {
    if (y >= 1700) return linspace(1, 1.5, n)[i];
    return null;
  });
  const landAreas = years.map((y, i) => {
    if (y >= 1750) return linspace(1200000, 1500000, n)[i];
    return null;
  });

  const MAX_COIN = 10000000;
  const YIELD_PER_GYEOL = 20;
  const BASE_RICE_PRICE = 4;
  const tax_per_gyeol = (16 / 15) * 4;
  const total_tax_gdp = 982000 * tax_per_gyeol;

  const rows: DataRow[] = years.map((year, i) => {
    const pop = populations[i];
    const coin = coinCirculations[i];
    const riceP = ricePrices[i];
    const riceW = riceWageIndices[i];
    const land = landAreas[i];
    const avgWage = 2.5;

    const circulationRatio = Math.max(0, coin / MAX_COIN);
    const logBase = Math.log(2);
    const nonAgriRatio = Math.min(0.08, 0.02 + 0.06 * (Math.log(1 + circulationRatio) / logBase));
    const nonAgriPop = pop * nonAgriRatio;

    let agriGDP_nominal = 0;
    let nonAgriGDP_nominal = 0;
    let agriGDP_real = 0;
    let nonAgriGDP_real = 0;

    if (riceW === null) {
      // Model 1
      agriGDP_nominal = pop * 4 * 2 + total_tax_gdp;
      nonAgriGDP_nominal = nonAgriPop * avgWage * 12;
      agriGDP_real = agriGDP_nominal;
      nonAgriGDP_real = nonAgriGDP_nominal;
    } else if (land === null) {
      // Model 2
      agriGDP_nominal = pop * riceP * 2 + total_tax_gdp;
      nonAgriGDP_nominal = nonAgriPop * riceP * riceW;
      agriGDP_real = pop * BASE_RICE_PRICE * 2 + total_tax_gdp;
      nonAgriGDP_real = nonAgriPop * BASE_RICE_PRICE * riceW;
    } else {
      // Model 3
      agriGDP_nominal = land * 1000 * riceP * YIELD_PER_GYEOL;
      nonAgriGDP_nominal = nonAgriPop * riceP * riceW;
      agriGDP_real = land * 1000 * BASE_RICE_PRICE * YIELD_PER_GYEOL;
      nonAgriGDP_real = nonAgriPop * BASE_RICE_PRICE * riceW;
    }

    let king = '기타';
    if (year <= 1649) king = '인조';
    else if (year <= 1674) king = '효종·현종';
    else if (year <= 1720) king = '숙종';
    else if (year <= 1724) king = '경종';
    else if (year <= 1776) king = '영조';
    else if (year <= 1800) king = '정조';

    return {
      year,
      king,
      population: pop,
      coinCirculation: coin,
      ricePrice: riceP,
      riceWageIndex: riceW,
      landArea: land,
      avgWage,
      circulationRatio,
      nonAgriRatio,
      nonAgriPop,
      agriGDP_nominal,
      nonAgriGDP_nominal,
      totalGDP_nominal: agriGDP_nominal + nonAgriGDP_nominal,
      agriGDP_real,
      nonAgriGDP_real,
      totalGDP_real: agriGDP_real + nonAgriGDP_real,
    };
  });

  return rows;
}

export const ALL_KINGS = ['인조', '효종·현종', '숙종', '경종', '영조', '정조'] as const;
export type King = typeof ALL_KINGS[number];
