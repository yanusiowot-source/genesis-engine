/**
 * Five real climates, not our planets and not a promise of life.
 * K2-18 b: the dimethyl sulfide hint was confused with methane.
 * TRAPPIST-1: that kind of star can forge oxygen and methane with no life.
 */

export type ClimateTongue = "ru" | "be" | "en";

export type ClimateFace = "locked" | "shared";

export type ExoClimate = {
  id: string;
  r: number;
  rgb: readonly [number, number, number];
  /** locked: one face toward the star. shared: a thick wind evens the heat. */
  face: ClimateFace;
  name: Record<ClimateTongue, string>;
  fact: Record<ClimateTongue, string>;
};

export const EXO_CLIMATES: readonly ExoClimate[] = [
  {
    id: "peg",
    r: 7.2,
    rgb: [232, 176, 96],
    face: "shared",
    name: { ru: "51 Пегаса b", be: "51 Пегаса b", en: "51 Pegasi b" },
    fact: {
      ru: "Первый горячий юпитер. День раскалён, тепло разносит ветер.",
      be: "Першы гарачы Юпітэр. Дзень раскалены, цяпло разносіць вецер.",
      en: "The first hot Jupiter. The day is scorched, and wind carries the heat.",
    },
  },
  {
    id: "wasp",
    r: 7.4,
    rgb: [176, 86, 62],
    face: "locked",
    name: { ru: "WASP-76 b", be: "WASP-76 b", en: "WASP-76 b" },
    fact: {
      ru: "На ночной стороне железо может оседать. Это спектр, не снимок дождя.",
      be: "На начным баку жалеза можа асядаць. Гэта спектр, не здымак дажджу.",
      en: "Iron may settle on the night side. That is a spectrum, not a photo of rain.",
    },
  },
  {
    id: "trap",
    r: 4.2,
    rgb: [148, 164, 176],
    face: "locked",
    name: { ru: "TRAPPIST-1 e", be: "TRAPPIST-1 e", en: "TRAPPIST-1 e" },
    fact: {
      ru: "Света меньше, чем у Земли. Воздух не доказан. Такая звезда сама может нарисовать кислород.",
      be: "Святла менш, чым у Зямлі. Паветра не даказана. Такая зорка сама можа намаляваць кісларод.",
      en: "Less light than Earth. No air is proven. A star like this can forge oxygen by itself.",
    },
  },
  {
    id: "k218",
    r: 5.4,
    rgb: [86, 168, 176],
    face: "shared",
    name: { ru: "K2-18 b", be: "K2-18 b", en: "K2-18 b" },
    fact: {
      ru: "Водород сверху. Океан — гипотеза. След жизни спутали с метаном.",
      be: "Вадарод зверху. Акіян — гіпотэза. След жыцця зблыталі з метанам.",
      en: "Hydrogen on top. An ocean is a hypothesis. The hint of life was confused with methane.",
    },
  },
  {
    id: "cne",
    r: 3.8,
    rgb: [214, 92, 56],
    face: "locked",
    name: { ru: "55 Рака e", be: "55 Рака e", en: "55 Cancri e" },
    fact: {
      ru: "Дневная сторона — лава. Если есть воздух, это пар камня.",
      be: "Дзённы бок — лава. Калі ёсць паветра, гэта пара каменя.",
      en: "The day side is lava. If there is air, it is rock vapor.",
    },
  },
];

export function exoFact(id: string, lang: string): string {
  const world = EXO_CLIMATES.find((item) => item.id === id);
  if (!world) return "";
  if (lang.startsWith("be")) return world.fact.be;
  if (lang.startsWith("ru")) return world.fact.ru;
  return world.fact.en;
}

export function exoTitle(lang: string): string {
  if (lang.startsWith("be")) return "Чужыя кліматы. Не наша сістэма.";
  if (lang.startsWith("ru")) return "Чужие климаты. Не наша система.";
  return "Other climates. Not our system.";
}
