import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mercuryCaption } from "./mercury.ts";

describe("mercury day", () => {
  it("needs two orbits for one sunrise-to-sunrise day", () => {
    assert.match(mercuryCaption(1, "ru"), /Год прошёл/);
    assert.match(mercuryCaption(1, "ru"), /нет/);
    assert.match(mercuryCaption(2, "ru"), /Два года/);
    assert.match(mercuryCaption(2, "en"), /One day/);
    assert.doesNotMatch(mercuryCaption(1, "ru"), /сутки прошли/);
  });
});
