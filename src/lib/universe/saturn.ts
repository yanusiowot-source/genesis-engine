/**
 * Saturn's rings, as the Sun sees them.
 * Equinox: 6 May 2025. The rings were edge-on, then the south face began to light.
 * Obliquity 26.73°: a solstice opens the rings by about 27°, not flat toward the Sun.
 * One orbit is 29.457 years. A season is a quarter of that.
 */

import { seasonYearFromT, seasonYearT, sunSeason, type RingSeason } from "./ring-season.ts";

export const SATURN_YEAR_YR = 29.457;
export const SATURN_OBLIQUITY_DEG = 26.73;
/** 6 May, day 126 of 2025. Day 1 is January 1. */
export const SATURN_EQUINOX_YEAR = 2025 + 125 / 365;

export const SATURN_NORTH_SOLSTICE = SATURN_EQUINOX_YEAR - SATURN_YEAR_YR / 4;
export const SATURN_SOUTH_SOLSTICE = SATURN_EQUINOX_YEAR + SATURN_YEAR_YR / 4;

export function saturnSeason(year: number): RingSeason {
  const north = sunSeason(year, SATURN_EQUINOX_YEAR, SATURN_YEAR_YR, SATURN_OBLIQUITY_DEG, 2);
  const pole = north.pole === "equator" ? "equator" : north.pole === "north" ? "south" : "north";
  return { year, subsolarDeg: -north.subsolarDeg, opening: -north.opening, pole };
}

export function saturnYearFromT(t: number): number {
  return seasonYearFromT(t, SATURN_NORTH_SOLSTICE, SATURN_SOUTH_SOLSTICE);
}

export function saturnYearT(year: number): number {
  return seasonYearT(year, SATURN_NORTH_SOLSTICE, SATURN_SOUTH_SOLSTICE);
}

/** The clock's year. December 2026 sits just after the equinox, south face opening. */
export function saturnNow(date = new Date()): number {
  const y = date.getUTCFullYear();
  const start = Date.UTC(y, 0, 1);
  const day = (Date.UTC(y, date.getUTCMonth(), date.getUTCDate()) - start) / 86400000;
  const year = y + day / 365;
  return Math.min(SATURN_SOUTH_SOLSTICE, Math.max(SATURN_NORTH_SOLSTICE, year));
}

export function saturnCaption(season: RingSeason, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const y = Math.floor(season.year + 1e-9);
  const deg = Math.max(1, Math.round(Math.abs(season.subsolarDeg)));
  if (season.pole === "equator") {
    if (be) return `${y}. Раўнадзенства. Кольцы рабром да Сонца.`;
    if (ru) return `${y}. Равноденствие. Кольца ребром к Солнцу.`;
    return `${y}. Equinox. The rings are edge-on to the Sun.`;
  }
  if (season.pole === "south") {
    if (be) return `${y}. Поўдзень асветлены. Кольцы раскрыты на ${deg}°.`;
    if (ru) return `${y}. Юг освещён. Кольца раскрыты на ${deg}°.`;
    return `${y}. The south is lit. The rings are open ${deg}°.`;
  }
  if (be) return `${y}. Поўнач асветлена. Кольцы раскрыты на ${deg}°.`;
  if (ru) return `${y}. Север освещён. Кольца раскрыты на ${deg}°.`;
  return `${y}. The north is lit. The rings are open ${deg}°.`;
}
