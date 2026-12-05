import { getDatabase } from './databaseService';
import type {
  CreateGameTechNoteInput,
  GameTechNote,
  UpdateGameTechNoteInput,
} from '../types/gameTechNote';

interface NoteDatabaseRow {
  id: number;
  media_id: number;
  title: string;
  problem: string;
  solution: string;
  configuration: string;
  verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export function getGameTechNotes(mediaId: number): GameTechNote[] {
  const rows = getDatabase().prepare(`
    SELECT
      n.id, n.media_id, n.title, n.problem, n.solution,
      n.configuration, n.verified_at, n.created_at, n.updated_at
    FROM game_tech_notes n
    INNER JOIN media m ON m.id = n.media_id AND m.type = 'game'
    WHERE n.media_id = ?
    ORDER BY n.id DESC
  `).all(mediaId) as NoteDatabaseRow[];

  return rows.map((row) => ({
    id: row.id,
    mediaId: row.media_id,
    title: row.title,
    problem: row.problem,
    solution: row.solution,
    configuration: row.configuration,
    verifiedAt: row.verified_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export function createGameTechNote(input: CreateGameTechNoteInput): number {
  const db = getDatabase();
  const game = db.prepare(`SELECT id FROM media WHERE id = ? AND type = 'game'`)
    .get(input.mediaId);

  if (!game) {
    throw new Error('Technical notes can only be attached to a game');
  }

  const result = db.prepare(`
    INSERT INTO game_tech_notes (
      media_id, title, problem, solution, configuration, verified_at
    ) VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    input.mediaId,
    input.title,
    input.problem,
    input.solution,
    input.configuration,
    input.verifiedAt,
  );

  return Number(result.lastInsertRowid);
}

export function updateGameTechNote(input: UpdateGameTechNoteInput): boolean {
  const result = getDatabase().prepare(`
    UPDATE game_tech_notes
    SET title = ?, problem = ?, solution = ?,
        configuration = ?, verified_at = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    input.title,
    input.problem,
    input.solution,
    input.configuration,
    input.verifiedAt,
    input.id,
  );

  return result.changes > 0;
}

export function deleteGameTechNote(id: number): boolean {
  return getDatabase().prepare(`
    DELETE FROM game_tech_notes WHERE id = ?
  `).run(id).changes > 0;
}
