/**
 * Uranus's seasons, as the Sun sees them.
 * Equinox: 7 December 2007, rings edge-on to the Sun.
 * Obliquity 97.77°: the pole tips 7.77° past the orbital plane,
 * so a solstice opens the rings to about 82°, not a perfect circle.
 * One orbit is 84.0205 years. A season is a quarter of that.
 */

const DEG = Math.PI / 180;

export const URANUS_YEAR_YR = 84.0205;
export const URANUS_OBLIQUITY_DEG = 97.77;
/** 7 December, day 341 of 2007. Day 1 is January 1. */
export const URANUS_EQUINOX_YEAR = 2007 + 340 / 365;
/** 24 January 1986. Voyager 2. A little before the southern solstice. */
export const URANUS_VOYAGER_YEAR = 1986 + 23 / 365;

export const URANUS_SOUTH_SOLSTICE = URANUS_EQUINOX_YEAR - URANUS_YEAR_YR / 4;
export const URANUS_NORTH_SOLSTICE = URANUS_EQUINOX_YEAR + URANUS_YEAR_YR / 4;

export type UranusPole = "north" | "south" | "equator";

export type UranusSeason = {
  year: number;
  /** Subsolar latitude in degrees. North is positive. */
  subsolarDeg: number;
  /** Ring opening from the Sun. 0 is edge-on, ±1 would be face-on. North is positive. */
  opening: number;
  pole: UranusPole;
};

export function uranusSeason(year: number): UranusSeason {
  const turn = ((year - URANUS_EQUINOX_YEAR) / URANUS_YEAR_YR) * Math.PI * 2;
  const sub = Math.asin(Math.sin(URANUS_OBLIQUITY_DEG * DEG) * Math.sin(turn));
  const subsolarDeg = sub / DEG;
  const pole: UranusPole = Math.abs(subsolarDeg) < 8 ? "equator" : subsolarDeg > 0 ? "north" : "south";
  return { year, subsolarDeg, opening: Math.sin(sub), pole };
}

/** Slider position. 0 is the southern solstice, 1 is the next northern one. */
export function uranusYearFromT(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return URANUS_SOUTH_SOLSTICE + (URANUS_NORTH_SOLSTICE - URANUS_SOUTH_SOLSTICE) * x;
}

export function uranusYearT(year: number): number {
  const span = URANUS_NORTH_SOLSTICE - URANUS_SOUTH_SOLSTICE;
  return Math.min(1, Math.max(0, (year - URANUS_SOUTH_SOLSTICE) / span));
}

export function uranusCaption(season: UranusSeason, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const y = Math.round(season.year);
  if (season.pole === "equator") {
    if (be) return `${y}. Раўнадзенства. Кольцы рабром да Сонца.`;
    if (ru) return `${y}. Равноденствие. Кольца ребром к Солнцу.`;
    return `${y}. Equinox. The rings are edge-on to the Sun.`;
  }
  if (season.pole === "south") {
    if (be) return `${y}. Паўднёвае лета. Кольцы амаль плашмя да Сонца.`;
    if (ru) return `${y}. Южное лето. Кольца почти плашмя к Солнцу.`;
    return `${y}. Southern summer. The rings are nearly face-on to the Sun.`;
  }
  if (be) return `${y}. Паўночнае лета. Кольцы амаль плашмя да Сонца.`;
  if (ru) return `${y}. Северное лето. Кольца почти плашмя к Солнцу.`;
  return `${y}. Northern summer. The rings are nearly face-on to the Sun.`;
}
