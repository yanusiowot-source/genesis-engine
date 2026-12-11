import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SATURN_EQUINOX_YEAR,
  SATURN_NORTH_SOLSTICE,
  SATURN_OBLIQUITY_DEG,
  SATURN_SOUTH_SOLSTICE,
  saturnCaption,
  saturnNow,
  saturnSeason,
  saturnYearT,
} from "./saturn.ts";

describe("saturn rings", () => {
  it("puts the rings edge-on on 6 May 2025", () => {
    const season = saturnSeason(SATURN_EQUINOX_YEAR);
    assert.ok(Math.abs(season.subsolarDeg) < 0.05);
    assert.equal(season.pole, "equator");
  });

  it("lights the south face after that equinox, and never claims the rings are face-on", () => {
    const now = saturnSeason(2026 + 344 / 365);
    assert.equal(now.pole, "south");
    assert.ok(now.subsolarDeg < -4 && now.subsolarDeg > -16);
    assert.match(saturnCaption(now, "ru"), /Юг освещён/);
    assert.doesNotMatch(saturnCaption(now, "ru"), /плашмя/);
    const wide = saturnSeason(SATURN_SOUTH_SOLSTICE);
    assert.equal(wide.pole, "south");
    assert.ok(Math.abs(Math.abs(wide.subsolarDeg) - SATURN_OBLIQUITY_DEG) < 0.05);
    assert.match(saturnCaption(wide, "ru"), /27°/);
  });

  it("keeps the northern solstice before 2025 and the southern one after", () => {
    assert.ok(SATURN_NORTH_SOLSTICE < SATURN_EQUINOX_YEAR);
    assert.ok(SATURN_SOUTH_SOLSTICE > SATURN_EQUINOX_YEAR);
    assert.equal(saturnSeason(SATURN_NORTH_SOLSTICE).pole, "north");
    assert.ok(saturnYearT(SATURN_EQUINOX_YEAR) > 0.45 && saturnYearT(SATURN_EQUINOX_YEAR) < 0.55);
  });

  it("parks December 2026 on the slider, just after the equinox", () => {
    const year = saturnNow(new Date(Date.UTC(2026, 11, 11)));
    assert.ok(year > SATURN_EQUINOX_YEAR);
    assert.ok(year < SATURN_EQUINOX_YEAR + 2);
  });
});
