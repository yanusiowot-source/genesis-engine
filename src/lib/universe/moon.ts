/**
 * Mean Moon distance is 384,400 km. Earth's diameter is 12,742 km.
 * That is about 30 Earths. The drawing puts the Moon next to the disk.
 */

export const MOON_EARTHS = 30;

export function moonGap(lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (be) return "каля 30 Зямель";
  if (ru) return "около 30 Земель";
  return "about 30 Earths";
}
