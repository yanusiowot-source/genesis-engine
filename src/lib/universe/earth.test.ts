import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { earthCaption, earthNow, earthSeason } from "./earth.ts";

describe("earth year", () => {
  it("is winter in the north on 13 December 2026, not for the whole planet", () => {
    const now = earthNow(new Date(Date.UTC(2026, 11, 13)));
    const season = earthSeason(now);
    assert.equal(season.pole, "south");
    assert.ok(season.subsolarDeg < -20 && season.subsolarDeg > -24);
    assert.match(earthCaption(season, "ru"), /На севере зима/);
    assert.doesNotMatch(earthCaption(season, "ru"), /вся Земля/);
  });

  it("is equinox in March and summer in the north in June", () => {
    const march = earthSeason(earthNow(new Date(Date.UTC(2026, 2, 20))));
    const june = earthSeason(earthNow(new Date(Date.UTC(2026, 5, 21))));
    assert.equal(march.pole, "equator");
    assert.equal(june.pole, "north");
    assert.ok(june.subsolarDeg > 22 && june.subsolarDeg < 24);
    assert.match(earthCaption(june, "ru"), /лето/);
    assert.match(earthCaption(march, "en"), /equal/);
  });
});
