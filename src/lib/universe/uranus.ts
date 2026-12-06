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

/** Five large moons. Distances are Uranus radii. They share the ring plane. */
export const URANUS_MOONS = [
  {
    id: "miranda",
    radii: 5.08,
    days: 1.413,
    name: { ru: "Миранда", be: "Міранда", en: "Miranda" },
    fact: {
      ru: "Ближняя из пяти. Поверхность разломана.",
      be: "Бліжэйшая з пяці. Паверхня разломаная.",
      en: "Innermost of the five. The surface is broken.",
    },
  },
  {
    id: "ariel",
    radii: 7.53,
    days: 2.52,
    name: { ru: "Ариэль", be: "Арыэль", en: "Ariel" },
    fact: {
      ru: "Самая светлая. Каньоны моложе соседних.",
      be: "Самая светлая. Каньёны маладзейшыя.",
      en: "The brightest. Younger canyons than its neighbors.",
    },
  },
  {
    id: "umbriel",
    radii: 10.49,
    days: 4.144,
    name: { ru: "Умбриэль", be: "Умбрыэль", en: "Umbriel" },
    fact: {
      ru: "Самая тёмная. Светлое кольцо Вунда.",
      be: "Самая цёмная. Светлае кольца Вунда.",
      en: "The darkest. The bright ring Wunda.",
    },
  },
  {
    id: "titania",
    radii: 17.19,
    days: 8.706,
    name: { ru: "Титания", be: "Тытанія", en: "Titania" },
    fact: {
      ru: "Самая большая. Длинные каньоны.",
      be: "Самая вялікая. Доўгія каньёны.",
      en: "The largest. Long canyons.",
    },
  },
  {
    id: "oberon",
    radii: 23.01,
    days: 13.463,
    name: { ru: "Оберон", be: "Аберон", en: "Oberon" },
    fact: {
      ru: "Дальняя из пяти. Старые кратеры.",
      be: "Дальняя з пяці. Старыя кратары.",
      en: "Outermost of the five. Old craters.",
    },
  },
] as const;

export type UranusMoonId = (typeof URANUS_MOONS)[number]["id"];

/** Screen offset in the ring plane. Opening 0 pins every moon to the upright line. */
export function uranusMoonOffset(
  radii: number,
  days: number,
  opening: number,
  t: number,
  phase: number,
): { x: number; y: number } {
  const ang = phase + t / days;
  const open = Math.min(1, Math.abs(opening));
  return { x: Math.cos(ang) * radii * open, y: Math.sin(ang) * radii };
}

