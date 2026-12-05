import type { Season, SeasonPeriod } from '../types/media';

// Optional background illustrations live in src/assets/scenes.
// import.meta.glob allows the app to run even before illustrations are added.
// Place winter_early.webp etc. there, and Vite will bundle them automatically.
const sceneImages = import.meta.glob('../assets/scenes/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

interface SceneContent {
  title: string;
  subtitle: string;
  eyebrow: string;
}

export const PERIOD_SCENES: Record<SeasonPeriod, SceneContent> = {
  winter_early: {
    title: 'Первые снежинки',
    eyebrow: 'Ранняя зима',
    subtitle: 'Тихие улицы, свет фонарей и предчувствие зимней сказки.',
  },
  winter_pre_new_year: {
    title: 'Тихий декабрь',
    eyebrow: 'Предновогодний период',
    subtitle: 'Огоньки на ёлке, вечерний каток и маленькие традиции большого праздника.',
  },
  winter_holidays: {
    title: 'Время чудес',
    eyebrow: 'Новогодние праздники',
    subtitle: 'Праздничные улицы, ярмарки, смех и длинные уютные вечера.',
  },
  winter_post_new_year: {
    title: 'Январская тишина',
    eyebrow: 'После праздников',
    subtitle: 'Свет в далёких окнах, морозный воздух и спокойствие заснеженных пейзажей.',
  },
  spring_early: {
    title: 'Пробуждение',
    eyebrow: 'Ранняя весна',
    subtitle: 'Тает снег, появляются первые ручьи, а воздух обещает перемены.',
  },
  spring_bloom: {
    title: 'Время цветения',
    eyebrow: 'Цветущая весна',
    subtitle: 'Цветущие деревья, мягкое солнце и длинные прогулки.',
  },
  spring_late: {
    title: 'Почти лето',
    eyebrow: 'Поздняя весна',
    subtitle: 'Много зелени, тёплые вечера и ощущение приближающегося лета.',
  },
  summer_early: {
    title: 'Начало лета',
    eyebrow: 'Раннее лето',
    subtitle: 'Свежая зелень, солнечные утра и планы на каникулы.',
  },
  summer_peak: {
    title: 'Бесконечный день',
    eyebrow: 'Разгар лета',
    subtitle: 'Жаркое солнце, прозрачная вода и медленные золотые вечера.',
  },
  summer_late: {
    title: 'Августовский свет',
    eyebrow: 'Конец лета',
    subtitle: 'Последние длинные вечера, тёплый ветер и немного ностальгии.',
  },
  autumn_early: {
    title: 'Первый сентябрь',
    eyebrow: 'Ранняя осень',
    subtitle: 'Воздух становится прохладнее, а города и леса понемногу меняют краски.',
  },
  autumn_golden: {
    title: 'Золотые сумерки',
    eyebrow: 'Золотая осень',
    subtitle: 'Оранжевая листва, фонари и тёплый свет сквозь дождь.',
  },
  autumn_late: {
    title: 'Перед зимой',
    eyebrow: 'Поздняя осень',
    subtitle: 'Туманные улицы, последний листопад и вечера под пледом.',
  },
};

export function getDefaultScenePeriod(season: Season): SeasonPeriod | null {
  if (season !== 'winter') {
    return null;
  }

  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  if (month === 11) return 'winter_pre_new_year';
  if (month === 0 && day <= 10) return 'winter_holidays';
  if (month === 0 || month === 1) return 'winter_post_new_year';

  return 'winter_early';
}

export function getSceneImage(period: SeasonPeriod | null): string | null {
  if (!period) return null;
  return sceneImages[`../assets/scenes/${period}.webp`] || null;
}
