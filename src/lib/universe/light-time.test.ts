import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LIGHT_ORDER, lightLabel, lightMinutes } from "./light-time.ts";

describe("sunlight travel", () => {
  it("grows with distance and does not pretend Earth is the only clock", () => {
    for (let i = 1; i < LIGHT_ORDER.length; i++) {
      assert.ok(lightMinutes(LIGHT_ORDER[i]) > lightMinutes(LIGHT_ORDER[i - 1]));
    }
    assert.equal(lightMinutes("ea"), 8);
    assert.match(lightLabel("ea", "ru"), /8 мин/);
    assert.match(lightLabel("ne", "ru"), /ч/);
    assert.doesNotMatch(lightLabel("ju", "en"), /today/);
  });
});
