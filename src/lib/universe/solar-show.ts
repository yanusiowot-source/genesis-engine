/**
 * One planetarium line per world. Short enough for two rows on a phone.
 * The second tap on Saturn and Uranus still opens the year.
 */

export type ShowTongue = "ru" | "be" | "en";

export const SOLAR_SHOW: Record<string, Record<ShowTongue, string>> = {
  me: {
    ru: "День длиннее года: 88 и 176 дней. Ещё раз — два оборота.",
    be: "Дзень даўжэйшы за год: 88 і 176 дзён. Яшчэ раз — два абароты.",
    en: "The day outlasts the year: 88 and 176 days. Tap again for two orbits.",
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
};

export function solarShow(id: string, lang: string): string {
  const line = SOLAR_SHOW[id];
  if (!line) return "";
  if (lang.startsWith("be")) return line.be;
  if (lang.startsWith("ru")) return line.ru;
  return line.en;
}
