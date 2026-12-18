import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SOLAR_SHOW, solarShow, solarYearLine } from "./solar-show.ts";
import { moonAgeDays, moonPhaseLine } from "./moon.ts";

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

  it("opens the year with a different sentence", () => {
    for (const id of ["me", "ve", "ea", "ma", "sa", "ur", "ne"]) {
      const year = solarYearLine(id, "ru");
      assert.ok(year.length > 8);
      assert.notEqual(year, solarShow(id, "ru"));
    }
    assert.match(solarYearLine("me", "ru"), /Два года/);
    assert.match(solarYearLine("ve", "ru"), /117/);
    assert.match(solarYearLine("ea", "ru"), /севере зима|равноденствие/i);
    assert.equal(solarYearLine("ju", "ru"), "");
  });

  it("does not call Saturn's rings face-on", () => {
    assert.doesNotMatch(solarShow("sa", "ru"), /плашмя/);
    assert.match(solarShow("sa", "ru"), /тоньше километра/);
    assert.match(solarShow("ur", "en"), /Tap again/);
    assert.match(solarShow("lu", "ru"), /384 400/);
    assert.match(solarShow("lu", "en"), /30 Earths/);
    assert.ok(solarShow("lu", "en").length < 110);
  });

  it("counts the Moon from the mean new moon, not a picture", () => {
    const epoch = new Date(Date.UTC(2000, 0, 6, 18, 14));
    assert.ok(moonAgeDays(epoch) < 0.05);
    const full = new Date(epoch.getTime() + 14.765 * 86400000);
    assert.match(moonPhaseLine(full, "ru"), /полнолуние/);
    assert.match(moonPhaseLine(full, "en"), /full/);
    assert.match(moonPhaseLine(epoch, "ru"), /среднему месяцу/);
  });
});
