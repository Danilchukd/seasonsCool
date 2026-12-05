import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import MediaForm from './components/MediaForm';
import MediaList from './components/MediaList';
import SeasonHero from './components/SeasonHero';
import SeasonPlans from './components/SeasonPlans';
import SeasonPeriodSelector from './components/SeasonPeriodSelector';
import SeasonSelector from './components/SeasonSelector';
import SeasonSuggestion from './components/SeasonSuggestion';
import PeriodOrnament from './components/PeriodOrnament';

import { PERIOD_DECOR } from './config/periodDecor';
import { resolveScenePeriod } from './components/SeasonWindow';

import {
  getCurrentSeason,
  getSeasonLabel,
} from './utils/season';
import { getPeriodLabel } from './utils/seasonPeriods';

import type {
  CreateMediaInput,
  MediaRecord,
  Season,
  SeasonPeriod,
  UpdateMediaInput,
} from './types/media';

export default function App() {
  const [media, setMedia] =
    useState<MediaRecord[]>([]);

  const [isAddFormOpen, setIsAddFormOpen] =
    useState(false);

  const [message, setMessage] =
    useState<string | null>(null);

  const currentSeason = getCurrentSeason();

  const [selectedSeason, setSelectedSeason] =
    useState<Season>(currentSeason);

  const [selectedPeriod, setSelectedPeriod] =
    useState<SeasonPeriod | null>(null);

  const selectedSeasonMedia = useMemo(
    () => media.filter((item) => item.seasons.includes(selectedSeason)),
    [media, selectedSeason],
  );

  const visibleSeasonMedia = useMemo(
    () => selectedPeriod === null
      ? selectedSeasonMedia
      : selectedSeasonMedia.filter((item) =>
          item.periods.includes(selectedPeriod),
        ),
    [selectedSeasonMedia, selectedPeriod],
  );

  const handleSelectSeason = (season: Season) => {
    setSelectedSeason(season);
    setSelectedPeriod(null);
  };

  const loadMedia = useCallback(async () => {
    const result =
      await window.electronAPI.getMedia();

    setMedia(result);
  }, []);

  useEffect(() => {
    void loadMedia();
  }, [loadMedia]);

  const handleAddMedia = async (
    newMedia: CreateMediaInput,
  ) => {
    await window.electronAPI.addMedia(newMedia);

    await loadMedia();

    setMessage(`Добавлено: ${newMedia.title}`);
    setIsAddFormOpen(false);
  };

  const handleDeleteMedia = async (
    id: number,
  ) => {
    const deleted =
      await window.electronAPI.deleteMedia(id);

    if (deleted) {
      await loadMedia();
    }
  };

  const handleUpdateMedia = async (
    updatedMedia: UpdateMediaInput,
  ): Promise<boolean> => {
    const updated =
      await window.electronAPI.updateMedia(
        updatedMedia,
      );

    if (updated) {
      await loadMedia();
    }

    return updated;
  };

  const handleOpenAddForm = () => {
    setMessage(null);
    setIsAddFormOpen(true);
  };

  const activePeriod = selectedPeriod ?? resolveScenePeriod(
    selectedSeason,
    selectedSeason === currentSeason,
  );
  const decoration = PERIOD_DECOR[activePeriod];

  return (
    <div
      className="app-shell"
      data-season={selectedSeason}
      data-period={activePeriod}
    >
      <aside className="app-sidebar" aria-label="Навигация по приложению">
        <div className="sidebar-top-ornament">
          <PeriodOrnament period={activePeriod} />
        </div>
        <a className="sidebar-brand" href="#home">
          <span className="sidebar-brand-symbol" aria-hidden="true">✦</span>
          <span>Seasons<span className="sidebar-brand-accent">Cool</span></span>
        </a>
        <p className="sidebar-tagline">Коллекция любимых времён года</p>
        <div className="sidebar-divider" aria-hidden="true">✧ ✦ ✧</div>
        <div className="sidebar-period-label">
          <span className="sidebar-period-symbol" aria-hidden="true">
            {decoration.symbol}
          </span>
          <div>
            <strong>{decoration.caption}</strong>
            <small>{decoration.detail}</small>
          </div>
        </div>
        <nav className="sidebar-navigation" aria-label="Разделы">
          <a href="#home"><span aria-hidden="true">⌂</span> Главная</a>
          <a href="#periods"><span aria-hidden="true">❖</span> Периоды сезона</a>
          <a href="#plans"><span aria-hidden="true">✓</span> Планы на сезон</a>
          <a href="#selection"><span aria-hidden="true">✧</span> Подборка сезона</a>
          <a href="#library"><span aria-hidden="true">▤</span> Вся медиатека</a>
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-bottom-icon" aria-hidden="true">
            {decoration.symbol}
          </span>
          <span>{getSeasonLabel(selectedSeason)} — время для своих историй</span>
        </div>
      </aside>

      <main className="app" data-season={selectedSeason} data-period={activePeriod}>
        <div className="holiday-lights" aria-hidden="true">
          {Array.from({ length: 11 }, (_, index) => <span key={index} />)}
        </div>
      <header className="app-header" id="home">
        <div>
          <span className="app-eyebrow">Личная сезонная коллекция</span>
          <h1 className="app-title">
            SeasonsCool
          </h1>

          <p className="app-subtitle">
            Сейчас за окном — {getSeasonLabel(currentSeason).toLowerCase()}. Внутри — то, что создаёт настроение.
          </p>
          <div className="app-period-signature">
            <span aria-hidden="true">{decoration.symbol}</span>
            {decoration.caption}
          </div>
        </div>

        <button
          className="add-media-button"
          type="button"
          onClick={handleOpenAddForm}
          disabled={isAddFormOpen}
        >
          ✦ Добавить в коллекцию
        </button>
      </header>

      {isAddFormOpen && (
        <section className="media-form-panel">
          <div className="media-form-header">
            <div>
              <h2>Добавить медиа</h2>

              <p>
                Добавь фильм, сериал, игру,
                клип или другой контент.
              </p>
            </div>

            <button
              className="media-form-close"
              type="button"
              onClick={() =>
                setIsAddFormOpen(false)
              }
              aria-label="Закрыть форму"
            >
              ×
            </button>
          </div>

          <MediaForm
            onAdd={handleAddMedia}
          />
        </section>
      )}

      {message && (
        <div className="app-message" role="status">
          {message}
        </div>
      )}

      <section className="season-section" aria-label="Выбранный сезон">
        <SeasonHero
          season={selectedSeason}
          mediaCount={selectedSeasonMedia.length}
          isCurrentSeason={
            selectedSeason === currentSeason
          }
          selectedPeriod={selectedPeriod}
        />

        <div className="season-picker-panel" id="periods">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Выбери настроение</span>
              <h2>Время года и его настроение</h2>
            </div>
            <span className="heading-ornament" aria-hidden="true">
              <PeriodOrnament period={activePeriod} location="header" />
            </span>
          </div>
        <SeasonSelector
          selectedSeason={selectedSeason}
          onSelect={handleSelectSeason}
        />

        <SeasonPeriodSelector
          season={selectedSeason}
          selectedPeriod={selectedPeriod}
          onSelect={setSelectedPeriod}
        />

        </div>
        <div className="dashboard-grid">
          <div className="dashboard-recommendation">
            <div className="dashboard-section-heading">
              <span className="section-kicker">Идея для вечера</span>
              <h2>Что посмотреть или во что поиграть?</h2>
            </div>
        <SeasonSuggestion
          media={visibleSeasonMedia}
          season={selectedSeason}
          periodLabel={
            selectedPeriod === null ? null : getPeriodLabel(selectedPeriod)
          }
        />

          </div>
          <div className="dashboard-plans" id="plans">
        <SeasonPlans
          key={selectedSeason}
          season={selectedSeason}
          media={selectedSeasonMedia}
        />
          </div>
        </div>

        <div className="season-media-section" id="selection">
          <div className="season-media-header">
            <div>
              <span className="season-media-label">
                {selectedPeriod === null ? 'Подборка сезона' : 'Подборка периода'}
              </span>

              <h2>
                {selectedPeriod === null
                  ? getSeasonLabel(selectedSeason)
                  : getPeriodLabel(selectedPeriod)}
              </h2>
            </div>

            <span className="season-media-count">
              {visibleSeasonMedia.length}
            </span>
          </div>

          <MediaList
            media={visibleSeasonMedia}
            onUpdate={handleUpdateMedia}
            onDelete={handleDeleteMedia}
            emptyMessage={selectedPeriod === null
              ? 'Для этого сезона пока ничего не добавлено.'
              : 'Для этого периода пока нет материалов. Выбери периоды при редактировании медиа.'
            }
          />
        </div>
      </section>

      <section className="library-section" id="library">
        <div className="library-header">
          <div>
            <span className="section-kicker">Все истории в одном месте</span>
            <h2>Вся библиотека</h2>

            <p>
              {media.length === 0
                ? 'Здесь пока ничего нет'
                : `Всего: ${media.length}`}
            </p>
          </div>
        </div>

        <MediaList
          media={media}
          onUpdate={handleUpdateMedia}
          onDelete={handleDeleteMedia}
        />
      </section>
      </main>
    </div>
  );
}