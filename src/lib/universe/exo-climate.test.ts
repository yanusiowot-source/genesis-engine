import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXO_CLIMATES, exoFact, exoTitle } from "./exo-climate.ts";

describe("exoplanet climates", () => {
  it("keeps five climates and does not announce life", () => {
    assert.deepEqual(
      EXO_CLIMATES.map((world) => world.id),
      ["peg", "wasp", "trap", "k218", "cne"],
    );
    for (const world of EXO_CLIMATES) {
      for (const tongue of ["ru", "be", "en"] as const) {
        const line = world.fact[tongue];
        assert.ok(line.length > 20 && line.length < 140);
        assert.doesNotMatch(line, /найдена жизнь|life was found|знойдзена жыццё/i);
      }
    }
  });

  it("says the life hint was methane, and iron rain is only a spectrum", () => {
    assert.match(exoFact("k218", "ru"), /метаном/);
    assert.match(exoFact("wasp", "ru"), /не снимок/);
    assert.match(exoFact("trap", "ru"), /не доказан/);
    assert.match(exoFact("cne", "en"), /lava/);
    assert.equal(EXO_CLIMATES.find((world) => world.id === "wasp")?.face, "locked");
    assert.equal(EXO_CLIMATES.find((world) => world.id === "cne")?.face, "locked");
    assert.equal(EXO_CLIMATES.find((world) => world.id === "trap")?.face, "locked");
    assert.equal(EXO_CLIMATES.find((world) => world.id === "k218")?.face, "shared");
    assert.equal(EXO_CLIMATES.find((world) => world.id === "peg")?.face, "shared");
    assert.match(exoTitle("ru"), /Не наша система/);
  });
});
