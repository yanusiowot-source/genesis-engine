import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SOLAR_SHOW, solarShow } from "./solar-show.ts";

const IDS = ["me", "ve", "ea", "ma", "ju", "sa", "ur", "ne"];

describe("planetarium show", () => {
  it("gives every planet one short line in Russian, Belarusian, and English", () => {
    for (const id of IDS) {
      for (const tongue of ["ru", "be", "en"] as const) {
        const line = SOLAR_SHOW[id][tongue];
        assert.ok(line.length > 12);
        assert.ok(line.length < 110);
      }
    }
    assert.match(solarShow("me", "ru"), /длиннее года/);
    assert.match(solarShow("ve", "ru"), /на западе/);
    assert.match(solarShow("ju", "ru"), /шире Земли/);
    assert.match(solarShow("ju", "ru"), /3°/);
    assert.doesNotMatch(solarShow("ju", "ru"), /Ещё раз/);
    assert.match(solarShow("ma", "ru"), /вдвое/);
    assert.equal(solarShow("ne", "be").includes("Трытон"), true);
    assert.match(solarShow("su", "ru"), /в среднем/);
    assert.doesNotMatch(solarShow("su", "ru"), /Ещё раз|сегодня/);
    assert.ok(solarShow("su", "en").length < 110);
  });

  it("does not call Saturn's rings face-on", () => {
    assert.doesNotMatch(solarShow("sa", "ru"), /плашмя/);
    assert.match(solarShow("sa", "ru"), /тоньше километра/);
    assert.match(solarShow("ur", "en"), /Tap again/);
  });
});
