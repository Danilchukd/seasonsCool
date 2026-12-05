import { ipcMain } from 'electron';
import {
  createGameTechNote,
  deleteGameTechNote,
  getGameTechNotes,
  updateGameTechNote,
} from '../services/gameTechNoteService';
import {
  validateCreateGameTechNote,
  validateGameTechNoteId,
  validateUpdateGameTechNote,
} from '../validators/gameTechNoteValidator';

export function registerGameTechNoteHandlers(): void {
  ipcMain.handle('gameNotes:list', async (_event, input: unknown) =>
    getGameTechNotes(validateGameTechNoteId(input)),
  );

  ipcMain.handle('gameNotes:create', async (_event, input: unknown) =>
    createGameTechNote(validateCreateGameTechNote(input)),
  );

  ipcMain.handle('gameNotes:update', async (_event, input: unknown) =>
    updateGameTechNote(validateUpdateGameTechNote(input)),
  );

  ipcMain.handle('gameNotes:delete', async (_event, input: unknown) =>
    deleteGameTechNote(validateGameTechNoteId(input)),
  );
}
