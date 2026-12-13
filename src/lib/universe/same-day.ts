/**
 * The same Earth date on the two worlds that have seasons you can see.
 * December 2026: winter in Earth's north, spring in Mars's north.
 */

import { earthNow, earthSeason } from "./earth.ts";
import { marsLs, marsNow } from "./mars.ts";

function marsNorth(ls: number, lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const key = ls > 352 || ls < 90 ? "spring" : ls < 180 ? "summer" : ls < 270 ? "autumn" : "winter";
  if (be) {
    if (key === "spring") return "вясна";
    if (key === "summer") return "лета";
    if (key === "autumn") return "восень";
    return "зіма";
  }
  if (ru) {
    if (key === "spring") return "весна";
    if (key === "summer") return "лето";
    if (key === "autumn") return "осень";
    return "зима";
  }
  if (key === "spring") return "spring";
  if (key === "summer") return "summer";
  if (key === "autumn") return "autumn";
  return "winter";
}

function earthNorth(lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  const pole = earthSeason(earthNow()).pole;
  if (pole === "equator") {
    if (be) return "раўнадзенства";
    if (ru) return "равноденствие";
    return "equinox";
  }
  const winter = pole === "south";
  if (be) return winter ? "зіма" : "лета";
  if (ru) return winter ? "зима" : "лето";
  return winter ? "winter" : "summer";
}

/** One line about the other world, for today, not for the dragged year. */
export function besideToday(home: "ea" | "ma", lang: string): string {
  const be = lang.startsWith("be");
  const ru = be || lang.startsWith("ru");
  if (home === "ea") {
    const word = marsNorth(marsLs(marsNow()), lang);
    if (be) return `Марс сёння: на поўначы ${word}.`;
    if (ru) return `Марс сегодня: на севере ${word}.`;
    return `Mars today: ${word} in the north.`;
  }
  const word = earthNorth(lang);
  if (be) return `Зямля сёння: на поўначы ${word}.`;
  if (ru) return `Земля сегодня: на севере ${word}.`;
  return `Earth today: ${word} in the north.`;
}
