import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MOON_EARTHS, moonGap } from "./moon.ts";

describe("moon gap", () => {
  it("is about thirty Earths, not a distance the row can draw", () => {
    const earths = 384400 / 12742;
    assert.ok(Math.abs(earths - MOON_EARTHS) < 1);
    assert.match(moonGap("ru"), /около 30/);
    assert.doesNotMatch(moonGap("ru"), /точно|рядом/);
  });
});
