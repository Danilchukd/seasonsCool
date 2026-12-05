export interface GameTechNote {
  id: number;
  mediaId: number;
  title: string;
  problem: string;
  solution: string;
  configuration: string;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGameTechNoteInput {
  mediaId: number;
  title: string;
  problem: string;
  solution: string;
  configuration: string;
  verifiedAt: string | null;
}

export interface UpdateGameTechNoteInput {
  id: number;
  title: string;
  problem: string;
  solution: string;
  configuration: string;
  verifiedAt: string | null;
}
