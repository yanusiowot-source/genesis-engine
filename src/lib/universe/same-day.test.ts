import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { besideToday } from "./same-day.ts";

describe("same day", () => {
  it("does not pretend Earth and Mars share a season in December 2026", () => {
    const earth = besideToday("ea", "ru");
    const mars = besideToday("ma", "ru");
    assert.match(earth, /Марс сегодня: на севере весна/);
    assert.match(mars, /Земля сегодня: на севере зима/);
    assert.doesNotMatch(earth, /зима/);
    assert.doesNotMatch(mars, /весна/);
  });
});
