// src/types/quiz.ts

export type Syllable = {
  id: number;
  symbol: string;
  tone: string;
  consonantClass: string;
  vowelLength: string;
  endingType: string;
  word: { symbol: string } | null;
  toneMark: string | null; // Add toneMark as a string
};

export type Item = {
  id: number;
  symbol: string;
  consonantClass: string;
};

export type QuizItem = Syllable | Item;
