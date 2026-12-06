import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  URANUS_EQUINOX_YEAR,
  URANUS_NORTH_SOLSTICE,
  URANUS_SOUTH_SOLSTICE,
  URANUS_VOYAGER_YEAR,
  uranusCaption,
  uranusSeason,
  uranusYearFromT,
  uranusYearT,
} from "./uranus.ts";

describe("uranus season", () => {
  it("puts the rings edge-on at the 2007 equinox", () => {
    const season = uranusSeason(URANUS_EQUINOX_YEAR);
    assert.ok(Math.abs(season.subsolarDeg) < 0.05);
    assert.ok(Math.abs(season.opening) < 0.001);
    assert.equal(season.pole, "equator");
  });

  it("opens the rings near 82° at each solstice, opposite poles", () => {
    const south = uranusSeason(URANUS_SOUTH_SOLSTICE);
    const north = uranusSeason(URANUS_NORTH_SOLSTICE);
    assert.ok(Math.abs(south.subsolarDeg + 82.23) < 0.05);
    assert.ok(Math.abs(north.subsolarDeg - 82.23) < 0.05);
    assert.equal(south.pole, "south");
    assert.equal(north.pole, "north");
    assert.ok(south.opening < -0.98);
    assert.ok(north.opening > 0.98);
  });

  it("still has the south pole toward the Sun at the Voyager flyby", () => {
    const season = uranusSeason(URANUS_VOYAGER_YEAR);
    assert.ok(URANUS_VOYAGER_YEAR < URANUS_SOUTH_SOLSTICE);
    assert.equal(season.pole, "south");
    assert.ok(season.subsolarDeg < -75);
  });

  it("maps the slider onto one season-to-season span", () => {
    assert.equal(uranusYearFromT(0), URANUS_SOUTH_SOLSTICE);
    assert.equal(uranusYearFromT(1), URANUS_NORTH_SOLSTICE);
    assert.equal(uranusYearFromT(-2), URANUS_SOUTH_SOLSTICE);
    assert.ok(Math.abs(uranusYearT(URANUS_EQUINOX_YEAR) - 0.5) < 1e-9);
  });

  it("says equinox and summer in Russian without inventing a face-on circle", () => {
    assert.match(uranusCaption(uranusSeason(URANUS_EQUINOX_YEAR), "ru"), /Равноденствие/);
    assert.match(uranusCaption(uranusSeason(URANUS_EQUINOX_YEAR), "ru"), /ребром/);
    assert.match(uranusCaption(uranusSeason(URANUS_VOYAGER_YEAR), "ru"), /Южное лето/);
    assert.match(uranusCaption(uranusSeason(URANUS_NORTH_SOLSTICE), "be"), /Паўночнае лета/);
    assert.match(uranusCaption(uranusSeason(URANUS_EQUINOX_YEAR), "en"), /edge-on/);
  });
});
