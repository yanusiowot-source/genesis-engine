import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NEPTUNE_RETURN, neptuneCaption, neptuneNow } from "./neptune.ts";

describe("neptune lap", () => {
  it("closes the first orbit in 2011 and is on the second by December 2026", () => {
    assert.ok(Math.floor(NEPTUNE_RETURN) === 2011);
    const now = neptuneNow(new Date(Date.UTC(2026, 11, 13)));
    const line = neptuneCaption(now, "ru");
    assert.match(line, /2026/);
    assert.match(line, /второй круг/);
    assert.doesNotMatch(line, /зима|лето|север/);
  });

  it("starts at the night it was found, not at a made-up season", () => {
    const line = neptuneCaption(neptuneNow(new Date(Date.UTC(1846, 8, 23))), "ru");
    assert.match(line, /1846/);
    assert.match(line, /расчёту/);
    assert.match(neptuneCaption(NEPTUNE_RETURN, "en"), /first lap/);
  });
});
