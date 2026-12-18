/**
 * Mean Moon distance is 384,400 km. Earth's diameter is 12,742 km.
 * That is about 30 Earths. The drawing puts the Moon next to the disk.
 *
 * The phase is the mean synodic age, not an almanac.
 * Epoch: new moon, 6 January 2000, 18:14 UTC. Month: 29.530588853 days.
 */

export const MOON_EARTHS = 30;
const MOON_EPOCH = Date.UTC(2000, 0, 6, 18, 14);
const MOON_MONTH = 29.530588853;

export function moonGap(lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (be) return "каля 30 Зямель";
  if (ru) return "около 30 Земель";
  return "about 30 Earths";
}

/** Days since the mean new moon. 0 is new, about 14.8 is full. */
export function moonAgeDays(date = new Date()): number {
  const days = (date.getTime() - MOON_EPOCH) / 86400000;
  return ((days % MOON_MONTH) + MOON_MONTH) % MOON_MONTH;
}

function phaseName(age: number, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const young = age < 1 || age > MOON_MONTH - 1;
  if (young) return be ? "маладзік" : ru ? "новолуние" : "new";
  if (age < 6) return be ? "рослы серп" : ru ? "растущий серп" : "a waxing crescent";
  if (age < 8.5) return be ? "першая чвэрць" : ru ? "первая четверть" : "the first quarter";
  if (age < 13.5) return be ? "растучы" : ru ? "растущая" : "waxing";
  if (age < 16.2) return be ? "поўня" : ru ? "полнолуние" : "full";
  if (age < 21.5) return be ? "змяншальны" : ru ? "убывающая" : "waning";
  if (age < 23.8) return be ? "апошняя чвэрць" : ru ? "последняя четверть" : "the last quarter";
  return be ? "стары серп" : ru ? "убывающий серп" : "a waning crescent";
}

/** One honest line. The day count is the mean month, not a timed ephemeris. */
export function moonPhaseLine(date: Date, lang: string): string {
  const age = moonAgeDays(date);
  const day = Math.max(1, Math.round(age === 0 ? 1 : age));
  const name = phaseName(age, lang);
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (be) return `Па сярэднім месяцы — ${name}, дзень ${day}.`;
  if (ru) return `По среднему месяцу — ${name}, день ${day}.`;
  return `By the mean month — ${name}, day ${day}.`;
}
