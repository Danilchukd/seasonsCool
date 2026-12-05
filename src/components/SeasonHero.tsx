import { SEASON_CONFIG } from '../config/seasons';

import type { Season } from '../types/media';

interface SeasonHeroProps {
  season: Season;
  mediaCount: number;
  isCurrentSeason: boolean;
}

export default function SeasonHero({
  season,
  mediaCount,
  isCurrentSeason,
}: SeasonHeroProps) {
  const config = SEASON_CONFIG[season];
  const isDecember = season === 'winter' && isCurrentSeason && new Date().getMonth() === 11;
  const title = isDecember ? 'Тихий декабрь' : config.title;
  const description = isDecember
    ? 'Время уютных историй, больших планов и маленьких зимних традиций.'
    : config.subtitle;

  return (
    <div
      className="season-hero"
      data-season={season}
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(20, 12, 8, 0.65) 0%,
            rgba(17, 12, 9, 0.34) 55%,
            rgba(9, 11, 16, 0.48) 100%
          ),
          url(${config.background})
        `,
      }}
    >
      <div className="season-hero-content">
        <div className="season-hero-top">
          <span className="season-hero-eyebrow">
            {config.eyebrow}
          </span>

          {isCurrentSeason && (
            <span className="season-hero-current">
              Сейчас
            </span>
          )}
        </div>

        <h2 className="season-hero-title">
          {title}
        </h2>

        <p className="season-hero-description">
          {description}
        </p>

        <div className="season-hero-ornament" aria-hidden="true">✧ ❄ ✧</div>

        <div className="season-hero-meta">
          {mediaCount === 0
            ? 'Пока нет материалов'
            : `Материалов: ${mediaCount}`}
        </div>
      </div>
    </div>
  );
}