import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { marsCaption, marsLs, marsNow, marsSubsolar } from "./mars.ts";

describe("mars year", () => {
  it("is northern spring on 13 December 2026, not winter", () => {
    const now = marsNow(new Date(Date.UTC(2026, 11, 13)));
    const ls = marsLs(now);
    assert.ok(ls > 25 && ls < 45, String(ls));
    assert.ok(marsSubsolar(ls) > 10 && marsSubsolar(ls) < 20);
    const line = marsCaption(now, "ru");
    assert.match(line, /весна/);
    assert.doesNotMatch(line, /зима|лето/);
  });

  it("hits the published solstice and does not space the seasons evenly", () => {
    const spring = marsNow(new Date(Date.UTC(2026, 8, 30)));
    const summer = marsNow(new Date(Date.UTC(2027, 3, 16)));
    const winter = marsNow(new Date(Date.UTC(2028, 2, 12)));
    assert.ok(marsLs(spring) < 1);
    assert.ok(Math.abs(marsLs(summer) - 90) < 1);
    assert.ok(Math.abs(marsLs(winter) - 270) < 1);
    assert.ok(marsSubsolar(marsLs(summer)) > 24);
    assert.match(marsCaption(summer, "ru"), /лето/);
    assert.match(marsCaption(winter, "en"), /winter/);
    const springSpan = summer - spring;
    const towardWinter = winter - marsNow(new Date(Date.UTC(2027, 9, 17)));
    assert.ok(springSpan > towardWinter);
  });
});
