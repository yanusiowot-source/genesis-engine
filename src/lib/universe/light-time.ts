/**
 * Minutes for sunlight at the mean distance. Not where the planet is today.
 * 1 AU is 8.3 minutes; the labels round that.
 * Mercury 0.39, Venus 0.72, Earth 1, Mars 1.52, Jupiter 5.2,
 * Saturn 9.6, Uranus 19.2, Neptune 30.
 */

const MINUTES: Record<string, number> = {
  me: 3,
  ve: 6,
  ea: 8,
  ma: 13,
  ju: 43,
  sa: 79,
  ur: 160,
  ne: 250,
};

export const LIGHT_ORDER = ["me", "ve", "ea", "ma", "ju", "sa", "ur", "ne"] as const;

export function lightMinutes(id: string): number {
  return MINUTES[id] ?? 0;
}

export function lightLabel(id: string, lang: string): string {
  const min = MINUTES[id];
  if (!min) return "";
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (min < 90) return ru ? `${min} мин` : `${min} min`;
  const hours = Math.round((min / 60) * 10) / 10;
  if (be) return `${hours} гадз`;
  if (ru) return `${hours} ч`;
  return `${hours} h`;
}
