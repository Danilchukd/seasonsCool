import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { MediaRecord } from '../types/media';
import type { GameTechNote } from '../types/gameTechNote';

interface GameTechNotesProps {
  media: MediaRecord;
  onClose: () => void;
}

interface NoteDraft {
  title: string;
  problem: string;
  solution: string;
  configuration: string;
  verifiedAt: string;
}

const EMPTY_DRAFT: NoteDraft = {
  title: '',
  problem: '',
  solution: '',
  configuration: '',
  verifiedAt: '',
};

function formatDate(value: string): string {
  const parts = value.split('-');
  return parts.length === 3
    ? parts[2] + '.' + parts[1] + '.' + parts[0]
    : value;
}

export default function GameTechNotes({ media, onClose }: GameTechNotesProps) {
  const [notes, setNotes] = useState<GameTechNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<NoteDraft>({ ...EMPTY_DRAFT });
  const [error, setError] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    window.electronAPI.getGameTechNotes(media.id)
      .then((result) => {
        if (active) {
          setNotes(result);
        }
      })
      .catch((reason: unknown) => {
        console.error('Unable to load game technical notes', reason);
        if (active) {
          setError('Не удалось загрузить технические заметки.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [media.id]);

  useEffect(() => {
    if (!editorOpen) {
      addButtonRef.current?.focus();
    }
  }, [editorOpen]);

  const updateDraft = (field: keyof NoteDraft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const startCreate = () => {
    setEditingId(null);
    setDraft({ ...EMPTY_DRAFT });
    setConfirmDeleteId(null);
    setEditorOpen(true);
    setError(null);
  };

  const startEdit = (note: GameTechNote) => {
    setEditingId(note.id);
    setDraft({
      title: note.title,
      problem: note.problem,
      solution: note.solution,
      configuration: note.configuration,
      verifiedAt: note.verifiedAt ?? '',
    });
    setConfirmDeleteId(null);
    setEditorOpen(true);
    setError(null);
  };

  const closeEditor = () => {
    setEditorOpen(false);
    setEditingId(null);
    setDraft({ ...EMPTY_DRAFT });
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (saving || !draft.title.trim() || !draft.solution.trim()) {
      return;
    }

    setSaving(true);
    setError(null);

    const fields = {
      title: draft.title.trim(),
      problem: draft.problem.trim(),
      solution: draft.solution.trim(),
      configuration: draft.configuration.trim(),
      verifiedAt: draft.verifiedAt || null,
    };

    try {
      if (editingId === null) {
        await window.electronAPI.createGameTechNote({
          mediaId: media.id,
          ...fields,
        });
      } else {
        const updated = await window.electronAPI.updateGameTechNote({
          id: editingId,
          ...fields,
        });

        if (!updated) {
          throw new Error('Technical note not found');
        }
      }

      // Refresh only the note list, leaving the rest of the media screen intact.
      const updatedNotes = await window.electronAPI.getGameTechNotes(media.id);
      setNotes(updatedNotes);
      closeEditor();
    } catch (reason) {
      console.error('Unable to save game technical note', reason);
      setError('Не удалось сохранить заметку. Проверь данные и попробуй снова.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (deletingId !== null) {
      return;
    }

    setDeletingId(id);
    setError(null);

    try {
      const deleted = await window.electronAPI.deleteGameTechNote(id);

      if (!deleted) {
        throw new Error('Technical note not found');
      }

      setNotes((current) => current.filter((note) => note.id !== id));
      setConfirmDeleteId(null);
      (addButtonRef.current ?? closeButtonRef.current)?.focus();

      if (editingId === id) {
        closeEditor();
      }
    } catch (reason) {
      console.error('Unable to delete game technical note', reason);
      setError('Не удалось удалить заметку.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="game-notes-overlay">
      <section
        className="game-notes-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={'game-notes-heading-' + media.id}
      >
        <header className="game-notes-header">
          <div>
            <span className="game-notes-eyebrow">Личный технический архив</span>
            <h2 id={'game-notes-heading-' + media.id}>
              {media.title}
            </h2>
            <p>Проверенные исправления, настройки запуска и содержимое конфигов.</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="game-notes-close"
            onClick={onClose}
            aria-label="Закрыть технические заметки"
          >
            ×
          </button>
        </header>

        <div className="game-notes-body">
          <div className="game-notes-toolbar">
            <div>
              <strong>Технические заметки</strong>
              {!loading && <span>{notes.length}</span>}
            </div>
            {!editorOpen && (
              <button ref={addButtonRef} type="button" className="game-notes-primary" onClick={startCreate}>
                + Добавить заметку
              </button>
            )}
          </div>

          {error && <p className="game-notes-error" role="alert">{error}</p>}

          {editorOpen && (
            <form className="game-notes-editor" onSubmit={(event) => void handleSave(event)}>
              <div className="game-notes-editor-heading">
                <h3>{editingId === null ? 'Новая заметка' : 'Редактирование заметки'}</h3>
                <span>Файлы здесь не изменяются — сохраняется только текст</span>
              </div>

              <label>
                Название *
                <input
                  autoFocus
                  type="text"
                  maxLength={160}
                  value={draft.title}
                  onChange={(event) => updateDraft('title', event.target.value)}
                  placeholder="Например, исправление катсцен"
                  required
                  disabled={saving}
                />
              </label>

              <label>
                Проблема
                <textarea
                  rows={3}
                  maxLength={5000}
                  value={draft.problem}
                  onChange={(event) => updateDraft('problem', event.target.value)}
                  placeholder="Что именно не работало?"
                  disabled={saving}
                />
              </label>

              <label>
                Рабочее решение *
                <textarea
                  rows={5}
                  maxLength={16000}
                  value={draft.solution}
                  onChange={(event) => updateDraft('solution', event.target.value)}
                  placeholder="Опиши действия, после которых игра заработала"
                  required
                  disabled={saving}
                />
              </label>

              <label>
                Файлы и параметры конфигурации
                <textarea
                  rows={7}
                  className="game-notes-code-input"
                  maxLength={16000}
                  value={draft.configuration}
                  onChange={(event) => updateDraft('configuration', event.target.value)}
                  placeholder={'dxwrapper.ini\nEnableD3d9Wrapper=1\nEnableWindowMode=1'}
                  spellCheck={false}
                  disabled={saving}
                />
              </label>

              <label className="game-notes-date-field">
                Дата последней проверки
                <input
                  type="date"
                  value={draft.verifiedAt}
                  onChange={(event) => updateDraft('verifiedAt', event.target.value)}
                  disabled={saving}
                />
              </label>

              <div className="game-notes-editor-actions">
                <button
                  type="submit"
                  className="game-notes-primary"
                  disabled={saving || !draft.title.trim() || !draft.solution.trim()}
                >
                  {saving ? 'Сохранение…' : 'Сохранить заметку'}
                </button>
                <button type="button" onClick={closeEditor} disabled={saving}>
                  Отмена
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <p className="game-notes-placeholder">Загрузка заметок…</p>
          ) : notes.length === 0 && !editorOpen ? (
            <div className="game-notes-empty">
              <strong>Здесь пока нет заметок</strong>
              <p>Сохрани рабочую конфигурацию, чтобы не искать решение заново перед следующим прохождением.</p>
            </div>
          ) : (
            <div className="game-notes-list">
              {notes.map((note) => (
                <article key={note.id} className="game-notes-entry">
                  <div className="game-notes-entry-header">
                    <div>
                      <h3>{note.title}</h3>
                      {note.verifiedAt && (
                        <span className="game-notes-verified">
                          Проверено: {formatDate(note.verifiedAt)}
                        </span>
                      )}
                    </div>
                    <div className="game-notes-entry-actions">
                      {confirmDeleteId === note.id ? (
                        <>
                          <span>Удалить заметку?</span>
                          <button
                            type="button"
                            disabled={deletingId === note.id}
                            onClick={() => void handleDelete(note.id)}
                          >
                            Да, удалить
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === note.id}
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Отмена
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => startEdit(note)}
                            disabled={saving || deletingId !== null}
                          >
                            Изменить
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(note.id)}
                            disabled={saving || deletingId !== null}
                          >
                            Удалить
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  {note.problem && (
                    <div className="game-notes-entry-section">
                      <h4>Проблема</h4>
                      <p>{note.problem}</p>
                    </div>
                  )}
                  <div className="game-notes-entry-section">
                    <h4>Рабочее решение</h4>
                    <p>{note.solution}</p>
                  </div>
                  {note.configuration && (
                    <div className="game-notes-entry-section">
                      <h4>Файлы и параметры</h4>
                      <pre className="game-notes-config">{note.configuration}</pre>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
