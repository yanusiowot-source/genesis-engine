/**
 * Mars's current year, from the published season dates.
 * Northern spring began 30 September 2026 (Ls 0). The next one is 17 August 2028.
 * The four seasons are not equal quarters, so the clock does not use a sine year.
 * Obliquity 25.19°.
 */

const DEG = Math.PI / 180;

export const MARS_OBLIQUITY_DEG = 25.19;

function decimalYear(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 1);
  const at = Date.UTC(year, month - 1, day);
  return year + (at - start) / 86400000 / 365;
}

/** Planetary Society / Cantor table. Ls is degrees from northern spring. */
export const MARS_ANCHORS = [
  { year: decimalYear(2026, 9, 30), ls: 0 },
  { year: decimalYear(2027, 4, 16), ls: 90 },
  { year: decimalYear(2027, 10, 17), ls: 180 },
  { year: decimalYear(2028, 3, 12), ls: 270 },
  { year: decimalYear(2028, 8, 17), ls: 360 },
] as const;

export const MARS_START = MARS_ANCHORS[0].year;
export const MARS_END = MARS_ANCHORS[4].year;

export function marsLs(year: number): number {
  const y = Math.min(MARS_END, Math.max(MARS_START, year));
  for (let i = 0; i < MARS_ANCHORS.length - 1; i++) {
    const a = MARS_ANCHORS[i];
    const b = MARS_ANCHORS[i + 1];
    if (y <= b.year) {
      const t = (y - a.year) / (b.year - a.year);
      return a.ls + t * (b.ls - a.ls);
    }
  }
  return 360;
}

export function marsSubsolar(ls: number): number {
  return MARS_OBLIQUITY_DEG * Math.sin(ls * DEG);
}

export function marsYearFromT(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return MARS_START + (MARS_END - MARS_START) * x;
}

export function marsYearT(year: number): number {
  return Math.min(1, Math.max(0, (year - MARS_START) / (MARS_END - MARS_START)));
}

export function marsNow(date = new Date()): number {
  const y = date.getUTCFullYear();
  const start = Date.UTC(y, 0, 1);
  const day = (Date.UTC(y, date.getUTCMonth(), date.getUTCDate()) - start) / 86400000;
  return Math.min(MARS_END, Math.max(MARS_START, y + day / 365));
}

export function marsCaption(year: number, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const y = Math.floor(year + 1e-9);
  const ls = marsLs(year);
  const deg = Math.max(1, Math.round(Math.abs(marsSubsolar(ls))));
  if (ls < 8 || ls > 352) {
    if (be) return `${y}. Раўнадзенства. На поўначы вясна.`;
    if (ru) return `${y}. Равноденствие. На севере весна.`;
    return `${y}. Equinox. Spring in the north.`;
  }
  if (Math.abs(ls - 180) < 8) {
    if (be) return `${y}. Раўнадзенства. На поўначы восень.`;
    if (ru) return `${y}. Равноденствие. На севере осень.`;
    return `${y}. Equinox. Autumn in the north.`;
  }
  if (ls < 90) {
    if (be) return `${y}. Паўночная вясна. Сонца на ${deg}° да поўначы.`;
    if (ru) return `${y}. Северная весна. Солнце на ${deg}° к северу.`;
    return `${y}. Northern spring. The Sun is ${deg}° north.`;
  }
  if (ls < 180) {
    if (be) return `${y}. Паўночнае лета. Сонца на ${deg}° да поўначы.`;
    if (ru) return `${y}. Северное лето. Солнце на ${deg}° к северу.`;
    return `${y}. Northern summer. The Sun is ${deg}° north.`;
  }
  if (ls < 270) {
    if (be) return `${y}. Паўночная восень. Сонца на ${deg}° да поўдня.`;
    if (ru) return `${y}. Северная осень. Солнце на ${deg}° к югу.`;
    return `${y}. Northern autumn. The Sun is ${deg}° south.`;
  }
  if (be) return `${y}. Паўночная зіма. Сонца на ${deg}° да поўдня.`;
  if (ru) return `${y}. Северная зима. Солнце на ${deg}° к югу.`;
  return `${y}. Northern winter. The Sun is ${deg}° south.`;
}
