/**
 * Earth's year, as the Sun sees the tilt.
 * March equinox 2026, day 79. Obliquity 23.44°.
 * A season is a quarter of one year. North of the equator, December is winter.
 */

import { seasonYearFromT, seasonYearT, sunSeason, type RingSeason } from "./ring-season.ts";

export const EARTH_YEAR_YR = 1;
export const EARTH_OBLIQUITY_DEG = 23.44;
/** 20 March 2026. Day 1 is January 1, so the offset is 78 days. */
export const EARTH_MARCH = 2026 + 78 / 365;
export const EARTH_JUNE = EARTH_MARCH + 0.25;
export const EARTH_DECEMBER = EARTH_MARCH + 0.75;
export const EARTH_NEXT = EARTH_MARCH + 1;

export function earthSeason(year: number): RingSeason {
  return sunSeason(year, EARTH_MARCH, EARTH_YEAR_YR, EARTH_OBLIQUITY_DEG, 2);
}

export function earthYearFromT(t: number): number {
  return seasonYearFromT(t, EARTH_MARCH, EARTH_NEXT);
}

export function earthYearT(year: number): number {
  return seasonYearT(year, EARTH_MARCH, EARTH_NEXT);
}

/** The clock's year. 13 December 2026 is late autumn, south face lit. */
export function earthNow(date = new Date()): number {
  const y = date.getUTCFullYear();
  const start = Date.UTC(y, 0, 1);
  const day = (Date.UTC(y, date.getUTCMonth(), date.getUTCDate()) - start) / 86400000;
  const year = y + day / 365;
  return Math.min(EARTH_NEXT, Math.max(EARTH_MARCH, year));
}

export function earthCaption(season: RingSeason, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const y = Math.floor(season.year + 1e-9);
  const deg = Math.max(1, Math.round(Math.abs(season.subsolarDeg)));
  if (season.pole === "equator") {
    if (be) return `${y}. Раўнадзенства. Дзень роўны ночы.`;
    if (ru) return `${y}. Равноденствие. День равен ночи.`;
    return `${y}. Equinox. Day and night are equal.`;
  }
  if (season.pole === "south") {
    if (be) return `${y}. Поўдзень асветлены, ${deg}°. На поўначы зіма.`;
    if (ru) return `${y}. Юг освещён, ${deg}°. На севере зима.`;
    return `${y}. The south is lit, ${deg}°. Winter in the north.`;
  }
  if (be) return `${y}. Поўнач асветлена, ${deg}°. На поўначы лета.`;
  if (ru) return `${y}. Север освещён, ${deg}°. На севере лето.`;
  return `${y}. The north is lit, ${deg}°. Summer in the north.`;
}
