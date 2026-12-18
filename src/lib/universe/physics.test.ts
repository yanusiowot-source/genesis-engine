import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mulberry32 } from "./rng.ts";
import {
  DESERT_EPOCH,
  ETERNAL_CORRIDOR,
  HIGHWAY_CORRIDOR,
  BELT_CORRIDOR,
  CLUSTER_SKY,
  DWARF_SKY,
  OUR_UNIVERSE,
  RIP_SKY,
  isClusterSky,
  isDwarfSky,
  knownPlate,
  PARAM_META,
  SILICON_CORRIDOR,
  SWARM_CORRIDOR,
  derivedAstro,
  eternalDossier,
  evaluate,
  friedmannAgeGyr,
  darkMatterFraction,
  omegaBaryon,
  randomParams,
  refine,
  siliconDossier,
  snapParams,
  survey,
} from "./physics.ts";

describe("evaluate", () => {
  it("puts our universe in the carbon Goldilocks, not silicon, and vetoes eternity", () => {
    const ev = evaluate(OUR_UNIVERSE);
    assert.equal(ev.fate, "habitable");
    assert.ok(ev.lifeProb > 0.4 && ev.lifeProb < 0.55);
    assert.ok(ev.siliconProb < 0.05);
    assert.equal(ev.siliconNiche, "impossible");
    assert.ok(ev.eternalProb < 0.03);
    assert.equal(ev.eternalNiche, "closed");
    assert.ok(ev.swarmProb < 0.18);
    assert.equal(ev.swarmNiche, "seed");
    assert.equal(ev.morphology, "spiral");
    assert.ok(ev.environmentDensity > 0.28 && ev.environmentDensity < 0.4);
    assert.ok(ev.hubbleMix.spiral > ev.hubbleMix.elliptical);
    assert.ok(Math.abs(ev.darkMatterFraction - 0.85) < 0.05);
    assert.ok(ev.timeToStarsGyr > 0.15 && ev.timeToStarsGyr < 0.5);
    assert.ok(ev.recollapseRisk < 0.05);
  });

  it("tears the sky apart at the rip edge, with no life left", () => {
    const ev = evaluate(RIP_SKY);
    assert.equal(ev.fate, "rip");
    assert.ok(ev.lifeProb < 0.05);
  });

  it("pins a cluster elliptical and a dwarf irregular as known plates", () => {
    assert.equal(evaluate(CLUSTER_SKY).morphology, "elliptical");
    assert.equal(evaluate(DWARF_SKY).morphology, "scattered");
    assert.equal(isClusterSky(CLUSTER_SKY), true);
    assert.equal(isDwarfSky(DWARF_SKY), true);
    assert.equal(isClusterSky(OUR_UNIVERSE), false);
    assert.equal(knownPlate(CLUSTER_SKY), "cluster");
    assert.equal(knownPlate(DWARF_SKY), "dwarf");
    assert.equal(knownPlate(SILICON_CORRIDOR), "silicon");
    assert.equal(knownPlate(OUR_UNIVERSE), "ours");
  });

  it("gives the silicon corridor high Si and low carbon", () => {
    const ev = evaluate(SILICON_CORRIDOR);
    assert.ok(ev.siliconProb > 0.45);
    assert.ok(ev.lifeProb < 0.12);
    assert.ok(ev.siliconNiche === "favored" || ev.siliconNiche === "viable");
    assert.ok(ev.eternalProb < 0.05);
    assert.ok(ev.swarmProb < 0.05);
  });

  it("opens a von Neumann tide when disks stay close and metals seed", () => {
    const ev = evaluate(SWARM_CORRIDOR);
    assert.ok(ev.swarmProb > 0.45);
    assert.equal(ev.swarmNiche, "tide");
    assert.ok(ev.lifeProb > 0.18);
    assert.ok(ev.eternalProb < 0.05);
  });

  it("opens the Dyson corridor when Λ is near zero and remnants survive", () => {
    const ev = evaluate(ETERNAL_CORRIDOR);
    assert.equal(ev.fate, "enduring");
    assert.ok(ev.eternalProb > 0.45);
    assert.equal(ev.eternalNiche, "dyson");
    assert.ok(ev.lifeProb < 0.12);
    assert.ok(ev.siliconProb < 0.08);
    assert.ok(ev.remnantStructure > 0.7);
    assert.ok(ev.recollapseRisk < 0.1);
    assert.ok(ev.runawayRisk < 0.1);
  });

  it("makes the desert epoch empty of all four envelopes", () => {
    const ev = evaluate(DESERT_EPOCH);
    assert.ok(ev.lifeProb < 0.08);
    assert.ok(ev.siliconProb < 0.12);
    assert.ok(ev.eternalProb < 0.05);
    assert.ok(ev.swarmProb < 0.05);
  });

  it("keeps the long road empty of towns", () => {
    const ev = evaluate(HIGHWAY_CORRIDOR);
    assert.ok(ev.lifeProb < 0.12);
    assert.ok(ev.swarmProb < 0.05);
    assert.ok(ev.fate === "sterile" || ev.fate === "fog");
  });

  it("leaves the ice belt thin, not a fleet", () => {
    const ev = evaluate(BELT_CORRIDOR);
    assert.ok(ev.lifeProb > 0.12 && ev.lifeProb < 0.4);
    assert.ok(ev.swarmProb < 0.12);
    assert.ok(ev.structure > 0.2);
  });

  it("lets matter raise the halo at fixed baryons", () => {
    const ours = darkMatterFraction(OUR_UNIVERSE);
    assert.ok(Math.abs(ours - 0.84) < 0.05);
    assert.ok(Math.abs(omegaBaryon(OUR_UNIVERSE) - 0.049) < 0.004);
    const heavy = darkMatterFraction({ ...OUR_UNIVERSE, matter: 0.9 });
    const thin = darkMatterFraction({ ...OUR_UNIVERSE, matter: 0.12 });
    assert.ok(heavy > ours);
    assert.ok(thin < ours);
    const baryonRich = darkMatterFraction({ ...OUR_UNIVERSE, complexity: 1 });
    assert.ok(baryonRich < ours);
  });

  it("keeps outputs in [0,1] for random draws", () => {
    const rng = mulberry32(42);
    for (let i = 0; i < 48; i++) {
      const ev = evaluate(randomParams(rng));
      assert.ok(ev.lifeProb >= 0 && ev.lifeProb <= 1);
      assert.ok(ev.siliconProb >= 0 && ev.siliconProb <= 1);
      assert.ok(ev.eternalProb >= 0 && ev.eternalProb <= 1);
      assert.ok(ev.swarmProb >= 0 && ev.swarmProb <= 1);
      assert.ok(ev.structure >= 0 && ev.structure <= 1);
      assert.ok(ev.remnantStructure >= 0 && ev.remnantStructure <= 1);
    }
  });

  it("keeps randomParams inside slider ranges", () => {
    const rng = mulberry32(7);
    for (let i = 0; i < 32; i++) {
      const p = randomParams(rng);
      for (const meta of PARAM_META) {
        assert.ok(p[meta.key] >= meta.min && p[meta.key] <= meta.max);
      }
    }
  });

  it("closes eternity as soon as a de Sitter horizon lights", () => {
    const open = evaluate(ETERNAL_CORRIDOR);
    const closed = evaluate({ ...ETERNAL_CORRIDOR, darkEnergy: 0.69 });
    assert.ok(open.eternalProb > 0.4);
    assert.ok(closed.eternalProb < 0.05);
  });
});

describe("snapParams", () => {
  it("quantizes to the slider grid", () => {
    const snapped = snapParams({
      gravity: 1.019999,
      expansion: 0.991,
      darkEnergy: 0.694,
      matter: 0.311,
      complexity: 0.3666,
      quantumNoise: 0.1011,
    });
    for (const meta of PARAM_META) {
      const digits = meta.step < 0.01 ? 3 : 2;
      const v = snapped[meta.key];
      assert.equal(v, Number(v.toFixed(digits)));
      assert.ok(v >= meta.min && v <= meta.max);
    }
  });
});

describe("refine", () => {
  it("is deterministic for a seed and does not lower the target", () => {
    const before = evaluate(OUR_UNIVERSE).lifeProb;
    const a = refine(OUR_UNIVERSE, 99, "carbon");
    const b = refine(OUR_UNIVERSE, 99, "carbon");
    assert.deepEqual(a, b);
    assert.ok(evaluate(a).lifeProb >= before - 1e-9);
  });

  it("does not lower silicon score on the silicon target", () => {
    const before = evaluate(SILICON_CORRIDOR).siliconProb;
    const next = refine(SILICON_CORRIDOR, 12, "silicon");
    assert.ok(evaluate(next).siliconProb >= before - 1e-9);
  });

  it("does not lower eternal score on the eternal target", () => {
    const before = evaluate(ETERNAL_CORRIDOR).eternalProb;
    const next = refine(ETERNAL_CORRIDOR, 21, "eternal");
    assert.ok(evaluate(next).eternalProb >= before - 1e-9);
  });
});

describe("derivedAstro", () => {
  it("lands near Planck / Milky Way ballparks for our universe", () => {
    const d = derivedAstro(OUR_UNIVERSE, evaluate(OUR_UNIVERSE));
    assert.ok(Math.abs(d.hubble - 67.4) < 0.2);
    assert.ok(Math.abs(d.ageGyr - 13.8) < 0.2);
    assert.ok(d.galaxyKpc > 10 && d.galaxyKpc < 30);
    assert.ok(d.sfr > 0.4 && d.sfr < 4);
    assert.ok(Math.abs(d.omegaK) < 0.01);
    assert.ok(Math.abs(d.rhoCrit - 8.54e-27) / 8.54e-27 < 0.05);
  });

  it("gives Einstein–de Sitter a shorter age than ΛCDM at the same H0", () => {
    const eds = friedmannAgeGyr({ ...OUR_UNIVERSE, matter: 1, darkEnergy: 0 });
    assert.ok(eds > 8 && eds < 11);
    assert.ok(eds < friedmannAgeGyr(OUR_UNIVERSE) - 2);
  });
});

describe("recollapse", () => {
  it("flags a closed high-Ωm sky even when H0 is ours", () => {
    const params = {
      ...OUR_UNIVERSE,
      matter: 1.2,
      darkEnergy: 0.05,
      expansion: 1,
    };
    const ev = evaluate(params);
    assert.ok(ev.recollapseRisk > 0.4);
    assert.ok(derivedAstro(params, ev).omegaK < -0.1);
  });
});

describe("siliconDossier", () => {
  it("marks our sky as a water world with a Sun-like star", () => {
    const d = siliconDossier(OUR_UNIVERSE, evaluate(OUR_UNIVERSE));
    assert.equal(d.starTempK, 5772);
    assert.equal(d.surfaceG, 1);
    assert.equal(d.solvent, "water");
    assert.ok(d.oxygenSink > 0.9);
  });

  it("gives the silicon corridor a hot reducing or molten solvent", () => {
    const d = siliconDossier(SILICON_CORRIDOR, evaluate(SILICON_CORRIDOR));
    assert.ok(d.starTempK > 7000);
    assert.ok(d.solvent === "reducing" || d.solvent === "molten");
    assert.ok(d.oxygenSink < 0.2);
  });
});

describe("eternalDossier", () => {
  it("vetoes our de Sitter sky and leaves the Dyson corridor unbounded", () => {
    const ours = eternalDossier(OUR_UNIVERSE, evaluate(OUR_UNIVERSE));
    assert.equal(ours.subjective, "finite");
    assert.equal(ours.horizonOpen, false);
    assert.ok(ours.blockers.includes("horizon"));
    const open = eternalDossier(ETERNAL_CORRIDOR, evaluate(ETERNAL_CORRIDOR));
    assert.equal(open.subjective, "unbounded");
    assert.equal(open.horizonOpen, true);
    assert.equal(open.blockers.length, 0);
  });
});

describe("survey", () => {
  it("mixes carbon, silicon, eternal and tide corridors for a fixed seed", () => {
    const rows = survey(64, 1);
    assert.equal(rows.length, 64);
    assert.ok(rows.some((r) => r.evaluation.lifeProb > 0.2));
    assert.ok(rows.some((r) => r.evaluation.siliconProb > 0.3));
    assert.ok(rows.some((r) => r.evaluation.eternalProb > 0.3));
    assert.ok(rows.some((r) => r.evaluation.swarmProb > 0.3));
    const bestSilicon = Math.max(...rows.map((r) => r.evaluation.siliconProb));
    const staked = survey(64, 1, "silicon");
    assert.equal(staked[0]?.evaluation.siliconProb, bestSilicon);
  });
});
