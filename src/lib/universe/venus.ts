/**
 * Venus spins backwards. The two "days" are not the same number.
 * Sunrise to sunrise is 117 Earth days, shorter than the 225-day year.
 * One turn relative to the stars is 243 Earth days, and it goes backwards.
 */

export const VENUS_SUNRISE_DAYS = 117;
export const VENUS_YEAR_DAYS = 225;
export const VENUS_STAR_DAYS = 243;

export function venusDaysFromT(t: number): number {
  return Math.min(1, Math.max(0, t)) * VENUS_STAR_DAYS;
}

export function venusDaysT(days: number): number {
  return Math.min(1, Math.max(0, days / VENUS_STAR_DAYS));
}

export function venusCaption(days: number, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (days < 12) {
    if (be) return "Пачатак сутак.";
    if (ru) return "Начало суток.";
    return "The start of one day.";
  }
  if (Math.abs(days - VENUS_SUNRISE_DAYS) < 8) {
    if (be) return "117 дзён. Сонца зноў устае на захадзе.";
    if (ru) return "117 дней. Солнце снова встаёт на западе.";
    return "117 days. The Sun rises in the west again.";
  }
  if (Math.abs(days - VENUS_YEAR_DAYS) < 8) {
    if (be) return "225 дзён. Год прайшоў. Абарот да зорак — не.";
    if (ru) return "225 дней. Год прошёл. Оборот к звёздам — нет.";
    return "225 days. The year is over. The star turn is not.";
  }
  if (days > VENUS_STAR_DAYS - 8) {
    if (be) return "243 дні. Адзін абарот, і ён назад.";
    if (ru) return "243 дня. Один оборот, и он назад.";
    return "243 days. One turn, and it is backwards.";
  }
  if (be) return "Суткі і год ідуць не разам.";
  if (ru) return "Сутки и год идут не вместе.";
  return "The day and the year do not run together.";
}
