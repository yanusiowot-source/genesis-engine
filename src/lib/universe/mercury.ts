/**
 * Mercury's solar day is two orbits.
 * A year is 88 Earth days. A sunrise-to-sunrise day is 176.
 * After one loop the Sun is not back. After two loops, it is.
 */

export const MERCURY_YEAR_DAYS = 88;
export const MERCURY_DAY_DAYS = 176;
export const MERCURY_ORBITS = 2;

export function mercuryOrbitsFromT(t: number): number {
  return Math.min(MERCURY_ORBITS, Math.max(0, t)) * MERCURY_ORBITS;
}

export function mercuryOrbitsT(orbits: number): number {
  return Math.min(1, Math.max(0, orbits / MERCURY_ORBITS));
}

export function mercuryCaption(orbits: number, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (orbits < 0.2) {
    if (be) return "Пачатак сутак.";
    if (ru) return "Начало суток.";
    return "The start of one day.";
  }
  if (Math.abs(orbits - 1) < 0.15) {
    if (be) return "Год прайшоў. Суткі — не.";
    if (ru) return "Год прошёл. Сутки — нет.";
    return "A year has passed. The day has not.";
  }
  if (orbits > 1.85) {
    if (be) return "Два гады. Адні суткі.";
    if (ru) return "Два года. Одни сутки.";
    return "Two years. One day.";
  }
  if (be) return "Суткі яшчэ ідуць.";
  if (ru) return "Сутки ещё идут.";
  return "The day is still going.";
}

export function mercuryAside(lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (be) return "88 і 176 зямных дзён.";
  if (ru) return "88 и 176 земных дней.";
  return "88 and 176 Earth days.";
}
