export type Level = 'A1' | 'A2' | 'B1' | 'B2';

export interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number; // index of correct answer
  difficulty: Level;
}
