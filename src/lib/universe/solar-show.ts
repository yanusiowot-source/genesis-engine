/**
 * One planetarium line per world. Short enough for two rows on a phone.
 * The second tap on Saturn and Uranus still opens the year.
 */

export type ShowTongue = "ru" | "be" | "en";

export const SOLAR_SHOW: Record<string, Record<ShowTongue, string>> = {
  me: {
    ru: "Год — 88 земных дней, сутки — 176. День длиннее года.",
    be: "Год — 88 зямных дзён, сонечныя суткі — 176. Дзень даўжэйшы за год.",
    en: "A year is 88 Earth days, a day is 176. The day outlasts the year.",
  },
  ve: {
    ru: "Горячее Меркурия: газ не выпускает тепло. Солнце встаёт на западе.",
    be: "Гарачэй за Меркурый: газ трымае цяпло. Сонца ўстае на захадзе.",
    en: "Hotter than Mercury: the gas holds the heat. The Sun rises in the west.",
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
    ru: "Пятно — буря шире Земли. Юпитер тяжелее всех прочих планет вместе.",
    be: "Пляма — бура шырэйшая за Зямлю. Юпітэр цяжэйшы за астатнія разам.",
    en: "The spot is a storm wider than Earth. Jupiter outweighs the other planets together.",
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
    ru: "Самые быстрые ветры в семье. Тритон идёт против общего хода.",
    be: "Самыя хуткія вятры ў сям'і. Трытон ідзе супраць агульнага ходу.",
    en: "The fastest winds in the family. Triton orbits backwards.",
  },
};

export function solarShow(id: string, lang: string): string {
  const line = SOLAR_SHOW[id];
  if (!line) return "";
  if (lang.startsWith("be")) return line.be;
  if (lang.startsWith("ru")) return line.ru;
  return line.en;
}
