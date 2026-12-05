import type { Season, SeasonPeriod } from '../types/media';
import { getPeriodLabel } from '../utils/seasonPeriods';
import SeasonWindow, { resolveScenePeriod } from './SeasonWindow';

interface SeasonHeroProps {
  season: Season;
  mediaCount: number;
  isCurrentSeason: boolean;
  selectedPeriod: SeasonPeriod | null;
}

const PERIOD_STORIES: Record<SeasonPeriod, { title: string; description: string }> = {
  winter_early: {
    title: 'Первые снежинки',
    description: 'Первые морозы, свет в окнах и тихие зимние вечера.',
  },
  winter_pre_new_year: {
    title: 'Тихий декабрь',
    description: 'Нарядная ёлка, каток, золотые огни и ожидание маленького чуда.',
  },
  winter_holidays: {
    title: 'Волшебные каникулы',
    description: 'Город светится, каток полон людей — и впереди целая ночь.',
  },
  winter_post_new_year: {
    title: 'После огней',
    description: 'Праздники позади. За окном спокойный снежный рассвет.',
  },
  spring_early: {
    title: 'Первые проталины',
    description: 'Свет становится мягче, а зима незаметно уступает место весне.',
  },
  spring_bloom: {
    title: 'Когда всё цветёт',
    description: 'Тёплый воздух, цветущие деревья и открытые окна.',
  },
  spring_late: {
    title: 'Майский свет',
    description: 'Долгие прогулки, зелень и ощущение близкого лета.',
  },
  summer_early: {
    title: 'Первые длинные дни',
    description: 'Светлое небо, молодая зелень и планы на лето.',
  },
  summer_peak: {
    title: 'В разгаре лета',
    description: 'Солнечный берег, спокойная вода и никуда не нужно спешить.',
  },
  summer_late: {
    title: 'Августовский вечер',
    description: 'Последние тёплые закаты, стрекот сверчков и огни у воды.',
  },
  autumn_early: {
    title: 'Первый холодок',
    description: 'Воздух стал прозрачнее, а листья только начинают желтеть.',
  },
  autumn_golden: {
    title: 'Золотой октябрь',
    description: 'Шорох листвы, свет фонарей и уютные осенние традиции.',
  },
  autumn_late: {
    title: 'Ноябрьские сумерки',
    description: 'Дождь по стеклу, прохладный воздух и тепло по ту сторону окна.',
  },
};

export default function SeasonHero({
  season,
  mediaCount,
  isCurrentSeason,
  selectedPeriod,
}: SeasonHeroProps) {
  // The chosen period controls the illustration. With "Весь сезон", use
  // a representative scene or infer the current sub-season from the date.
  const scenePeriod = selectedPeriod ?? resolveScenePeriod(season, isCurrentSeason);
  const story = PERIOD_STORIES[scenePeriod];
  const isCurrentPeriod = isCurrentSeason && scenePeriod === resolveScenePeriod(season, true);

  return (
    <section className="season-hero" data-season={season} data-period={scenePeriod}>
      <div className="season-hero-content">
        <div className="season-hero-top">
          <span className="season-hero-eyebrow">{getPeriodLabel(scenePeriod)}</span>
          {isCurrentPeriod && (
            <span className="season-hero-current">Сейчас</span>
          )}
        </div>

        <h2 className="season-hero-title">{story.title}</h2>
        <p className="season-hero-description">{story.description}</p>
        <div className="season-hero-ornament" aria-hidden="true">✧ ✦ ✧</div>
        <div className="season-hero-meta">
          {mediaCount === 0
            ? 'В коллекции пока нет материалов этого сезона'
            : 'В коллекции: ' + mediaCount}
        </div>
      </div>

      <SeasonWindow period={scenePeriod} />
    </section>
  );
}
