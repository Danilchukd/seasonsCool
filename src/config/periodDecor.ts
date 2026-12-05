import type { SeasonPeriod } from '../types/media';

/** Decoration follows the same effective sub-season as the scenery. */
export interface PeriodDecoration {
  symbol: string;
  caption: string;
  detail: string;
}

export const PERIOD_DECOR: Record<SeasonPeriod, PeriodDecoration> = {
  winter_early: {
    symbol: '❄',
    caption: 'Первые снегопады',
    detail: 'Морозные узоры и тихие фонари',
  },
  winter_pre_new_year: {
    symbol: '✦',
    caption: 'В ожидании праздника',
    detail: 'Гирлянды, еловые ветви и огни',
  },
  winter_holidays: {
    symbol: '★',
    caption: 'Праздничные каникулы',
    detail: 'Игрушки, звёзды и золотые ленты',
  },
  winter_post_new_year: {
    symbol: '❅',
    caption: 'Январская тишина',
    detail: 'Иней, свечи и спокойный снег',
  },
  spring_early: {
    symbol: '❀',
    caption: 'Первые проталины',
    detail: 'Почки, ручьи и свежий воздух',
  },
  spring_bloom: {
    symbol: '✿',
    caption: 'Время цветения',
    detail: 'Цветущие ветви и нежные лепестки',
  },
  spring_late: {
    symbol: '✾',
    caption: 'Солнечный май',
    detail: 'Зелёные листья и цветы',
  },
  summer_early: {
    symbol: '☼',
    caption: 'Первые летние дни',
    detail: 'Полевые цветы и утренний свет',
  },
  summer_peak: {
    symbol: '☀',
    caption: 'Середина лета',
    detail: 'Солнце, зелень и золотые лучи',
  },
  summer_late: {
    symbol: '✺',
    caption: 'Августовский вечер',
    detail: 'Золотые колосья и тёплые искры',
  },
  autumn_early: {
    symbol: '❧',
    caption: 'Первый листопад',
    detail: 'Первые янтарные листья',
  },
  autumn_golden: {
    symbol: '✦',
    caption: 'Золотая осень',
    detail: 'Кленовые листья, фонарь и тыквы',
  },
  autumn_late: {
    symbol: '☂',
    caption: 'Ноябрьские сумерки',
    detail: 'Капли дождя и тёплые окна',
  },
};
