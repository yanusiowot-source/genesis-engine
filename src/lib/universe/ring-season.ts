/**
 * How open a planet's rings look from the Sun.
 * Equinox is the year the rings are edge-on.
 * After that zero, the subsolar latitude turns north.
 * Saturn's last equinox is an autumn, so its wrapper flips the sign.
 */

const DEG = Math.PI / 180;

export type RingPole = "north" | "south" | "equator";

export type RingSeason = {
  year: number;
  subsolarDeg: number;
  /** 0 is edge-on. ±1 would be face-on. North is positive. */
  opening: number;
  pole: RingPole;
};

export function sunSeason(
  year: number,
  equinoxYear: number,
  periodYr: number,
  obliquityDeg: number,
  equatorBand = 8,
): RingSeason {
  const turn = ((year - equinoxYear) / periodYr) * Math.PI * 2;
  const sub = Math.asin(Math.sin(obliquityDeg * DEG) * Math.sin(turn));
  const subsolarDeg = sub / DEG;
  const pole: RingPole = Math.abs(subsolarDeg) < equatorBand ? "equator" : subsolarDeg > 0 ? "north" : "south";
  return { year, subsolarDeg, opening: Math.sin(sub), pole };
}

export function seasonYearFromT(t: number, start: number, end: number): number {
  const x = Math.min(1, Math.max(0, t));
  return start + (end - start) * x;
}

export function seasonYearT(year: number, start: number, end: number): number {
  return Math.min(1, Math.max(0, (year - start) / (end - start)));
}
