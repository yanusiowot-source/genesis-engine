import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { VENUS_STAR_DAYS, VENUS_SUNRISE_DAYS, VENUS_YEAR_DAYS, venusCaption } from "./venus.ts";

describe("venus days", () => {
  it("keeps the sunrise day shorter than the year, and the star turn longer", () => {
    assert.ok(VENUS_SUNRISE_DAYS < VENUS_YEAR_DAYS);
    assert.ok(VENUS_YEAR_DAYS < VENUS_STAR_DAYS);
    const sunrise = venusCaption(VENUS_SUNRISE_DAYS, "ru");
    const year = venusCaption(VENUS_YEAR_DAYS, "ru");
    const star = venusCaption(VENUS_STAR_DAYS, "ru");
    assert.match(sunrise, /117/);
    assert.match(sunrise, /западе/);
    assert.match(year, /нет/);
    assert.doesNotMatch(year, /оборот прошёл|длиннее года/);
    assert.match(star, /назад/);
  });
});
