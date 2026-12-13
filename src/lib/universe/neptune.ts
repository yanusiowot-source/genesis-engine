/**
 * Neptune's lap since it was found, not a guessed season.
 * Galle saw it on 23 September 1846, on the first night, where the maths said.
 * One orbit is 164.8 Earth years. That first lap closed in 2011.
 * The tilt is 28°, so seasons exist, but this clock does not name the lit pole.
 */

export const NEPTUNE_YEAR_YR = 164.8;
export const NEPTUNE_OBLIQUITY_DEG = 28.32;
/** 23 September 1846. Day 1 is January 1, so the offset is 265 days. */
export const NEPTUNE_FOUND = 1846 + 265 / 365;
export const NEPTUNE_RETURN = NEPTUNE_FOUND + NEPTUNE_YEAR_YR;
export const NEPTUNE_END = NEPTUNE_FOUND + NEPTUNE_YEAR_YR * 1.2;

export function neptuneYearFromT(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return NEPTUNE_FOUND + (NEPTUNE_END - NEPTUNE_FOUND) * x;
}

export function neptuneYearT(year: number): number {
  return Math.min(1, Math.max(0, (year - NEPTUNE_FOUND) / (NEPTUNE_END - NEPTUNE_FOUND)));
}

export function neptuneNow(date = new Date()): number {
  const y = date.getUTCFullYear();
  const start = Date.UTC(y, 0, 1);
  const day = (Date.UTC(y, date.getUTCMonth(), date.getUTCDate()) - start) / 86400000;
  return Math.min(NEPTUNE_END, Math.max(NEPTUNE_FOUND, y + day / 365));
}

export function neptuneCaption(year: number, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const y = Math.floor(year + 1e-9);
  if (year < NEPTUNE_FOUND + 2) {
    if (be) return `${y}. Знайшлі па разліку, у першую ноч.`;
    if (ru) return `${y}. Нашли по расчёту, в первую ночь.`;
    return `${y}. Found by calculation, on the first night.`;
  }
  if (Math.abs(year - NEPTUNE_RETURN) < 1.5) {
    if (be) return `${y}. Першае кола з адкрыцця замкнулася.`;
    if (ru) return `${y}. Первый круг с открытия замкнулся.`;
    return `${y}. The first lap since discovery closed.`;
  }
  if (year > NEPTUNE_RETURN) {
    if (be) return `${y}. Ужо другое кола.`;
    if (ru) return `${y}. Уже второй круг.`;
    return `${y}. Already on the second lap.`;
  }
  if (be) return `${y}. Першае кола яшчэ ідзе.`;
  if (ru) return `${y}. Первый круг ещё идёт.`;
  return `${y}. The first lap is still going.`;
}

export function neptuneAside(lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (be) return "Нахіл 28°. Адзін сезон — дзясяткі гадоў.";
  if (ru) return "Наклон 28°. Один сезон — десятки лет.";
  return "Tilt is 28°. One season lasts decades.";
}
