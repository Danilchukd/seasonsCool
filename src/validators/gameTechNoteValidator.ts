import type {
  CreateGameTechNoteInput,
  UpdateGameTechNoteInput,
} from '../types/gameTechNote';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateGameTechNoteId(value: unknown): number {
  if (
    typeof value !== 'number' ||
    !Number.isSafeInteger(value) ||
    value <= 0
  ) {
    throw new Error('Invalid game note or media id');
  }
  return value;
}

function readText(
  value: unknown,
  field: string,
  maxLength: number,
  required: boolean,
): string {
  if (typeof value !== 'string') {
    throw new Error(field + ' must be a string');
  }

  const text = value.trim();

  if ((required && !text) || text.length > maxLength) {
    throw new Error(field + ' must have ' + (required ? '1 to ' : 'up to ') + maxLength + ' characters');
  }

  return text;
}

function readVerifiedAt(value: unknown): string | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error('Invalid verification date');
  }

  const date = new Date(value + 'T00:00:00.000Z');
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error('Invalid verification date');
  }

  return value;
}

function readFields(input: Record<string, unknown>) {
  return {
    title: readText(input.title, 'Title', 160, true),
    problem: readText(input.problem, 'Problem', 5000, false),
    solution: readText(input.solution, 'Solution', 16000, true),
    configuration: readText(input.configuration, 'Configuration', 16000, false),
    verifiedAt: readVerifiedAt(input.verifiedAt),
  };
}

export function validateCreateGameTechNote(
  input: unknown,
): CreateGameTechNoteInput {
  if (!isRecord(input)) {
    throw new Error('Game note input must be an object');
  }

  return {
    mediaId: validateGameTechNoteId(input.mediaId),
    ...readFields(input),
  };
}

export function validateUpdateGameTechNote(
  input: unknown,
): UpdateGameTechNoteInput {
  if (!isRecord(input)) {
    throw new Error('Game note input must be an object');
  }

  return {
    id: validateGameTechNoteId(input.id),
    ...readFields(input),
  };
}
