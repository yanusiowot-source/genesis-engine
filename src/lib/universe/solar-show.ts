/**
 * One planetarium line per world. Short enough for two rows on a phone.
 * The second tap on Saturn and Uranus still opens the year.
 * solarYearLine is that second sentence, the one the year view opens on.
 */

import { earthCaption, earthNow, earthSeason } from "./earth.ts";
import { marsCaption, marsNow } from "./mars.ts";
import { MERCURY_ORBITS, mercuryCaption } from "./mercury.ts";
import { neptuneCaption, neptuneNow } from "./neptune.ts";
import { saturnCaption, saturnNow, saturnSeason } from "./saturn.ts";
import { uranusCaption, uranusSeason, URANUS_VOYAGER_YEAR } from "./uranus.ts";
import { VENUS_SUNRISE_DAYS, venusCaption } from "./venus.ts";

export type ShowTongue = "ru" | "be" | "en";

export const SOLAR_SHOW: Record<string, Record<ShowTongue, string>> = {
  me: {
    ru: "День длиннее года: 88 и 176 дней. Ещё раз — два оборота.",
    be: "Дзень даўжэйшы за год: 88 і 176 дзён. Яшчэ раз — два абароты.",
    en: "The day outlasts the year: 88 and 176 days. Tap again for two orbits.",
  },
  ve: {
    ru: "Газ держит тепло. Солнце встаёт на западе. Ещё раз — 117, не 243.",
    be: "Газ трымае цяпло. Сонца ўстае на захадзе. Яшчэ раз — 117, не 243.",
    en: "The gas holds the heat. The Sun rises in the west. Tap again for 117, not 243.",
  },
  ea: {
    ru: "Дождь доходит до камня. Ещё раз — почему сейчас зима.",
    be: "Дождж даходзіць да каменя. Яшчэ раз — чаму цяпер зіма.",
    en: "Rain reaches the rock. Tap again for why it is winter.",
  },
  ma: {
    ru: "Олимп больше чем вдвое выше Эвереста. Ещё раз — какой там сезон.",
    be: "Алімп больш чым удвая вышэйшы за Эверэст. Яшчэ раз — які там сезон.",
    en: "Olympus Mons is more than twice Everest. Tap again for the season.",
  },
  ju: {
    ru: "Пятно — буря шире Земли. Наклон 3°: времён года почти нет.",
    be: "Пляма — бура шырэйшая за Зямлю. Нахіл 3°: пор года амаль няма.",
    en: "The spot is a storm wider than Earth. Tilt is 3°: almost no seasons.",
  },
  sa: {
    ru: "Кольца из льда, тоньше километра. Ещё раз — их год.",
    be: "Кольцы з лёду, танчэйшыя за кіламетр. Яшчэ раз — іх год.",
    en: "Rings of ice, thinner than a kilometre. Tap again for their year.",
  },
  ur: {
    ru: "Полюс встречает Солнце десятки лет подряд. Ещё раз — этот год.",
    be: "Полюс сустракае Сонца дзясяткі гадоў запар. Яшчэ раз — гэты год.",
    en: "One pole faces the Sun for decades. Tap again for that year.",
  },
  ne: {
    ru: "Тритон идёт назад. Ещё раз — круг с 1846.",
    be: "Трытон ідзе назад. Яшчэ раз — круг з 1846.",
    en: "Triton orbits backwards. Tap again for the lap since 1846.",
  },
  lu: {
    ru: "До неё 384 400 км: около 30 Земель в ряд. Ещё раз — фаза сегодня.",
    be: "Да яе 384 400 км: каля 30 Зямель у рад. Яшчэ раз — фаза сёння.",
    en: "384,400 km away: about 30 Earths in a row. Tap again for today's phase.",
  },
  su: {
    ru: "Это звезда. Под каждым миром — сколько идёт свет, в среднем.",
    be: "Гэта зорка. Пад кожным светам — колькі ідзе святло, у сярэднім.",
    en: "This is a star. Under each world: how long the light takes, on average.",
  },
};

export function solarShow(id: string, lang: string): string {
  const line = SOLAR_SHOW[id];
  if (!line) return "";
  if (lang.startsWith("be")) return line.be;
  if (lang.startsWith("ru")) return line.ru;
  return line.en;
}

const WORLD_NAME: Record<string, Record<ShowTongue, string>> = {
  su: { ru: "Солнце", be: "Сонца", en: "Sun" },
  me: { ru: "Меркурий", be: "Меркурый", en: "Mercury" },
  ve: { ru: "Венера", be: "Венера", en: "Venus" },
  ea: { ru: "Земля", be: "Зямля", en: "Earth" },
  ma: { ru: "Марс", be: "Марс", en: "Mars" },
  ju: { ru: "Юпитер", be: "Юпітэр", en: "Jupiter" },
  sa: { ru: "Сатурн", be: "Сатурн", en: "Saturn" },
  ur: { ru: "Уран", be: "Уран", en: "Uranus" },
  ne: { ru: "Нептун", be: "Нептун", en: "Neptune" },
  lu: { ru: "Луна", be: "Месяц", en: "Moon" },
};

export function worldName(id: string, lang: string): string {
  const row = WORLD_NAME[id];
  if (!row) return "";
  if (lang.startsWith("be")) return row.be;
  if (lang.startsWith("ru")) return row.ru;
  return row.en;
}

export function namedLine(id: string, line: string, lang: string): string {
  const name = worldName(id, lang);
  if (!name || !line || line.startsWith(name)) return line;
  return `${name}. ${line}`;
}

/** The sentence the year view opens on. Same clock the picture uses. */
export function solarYearLine(id: string, lang: string): string {
  if (id === "me") return mercuryCaption(MERCURY_ORBITS, lang);
  if (id === "ve") return venusCaption(VENUS_SUNRISE_DAYS, lang);
  if (id === "ea") return earthCaption(earthSeason(earthNow()), lang);
  if (id === "ma") return marsCaption(marsNow(), lang);
  if (id === "sa") return saturnCaption(saturnSeason(saturnNow()), lang);
  if (id === "ur") return uranusCaption(uranusSeason(URANUS_VOYAGER_YEAR), lang);
  if (id === "ne") return neptuneCaption(neptuneNow(), lang);
  return "";
}
