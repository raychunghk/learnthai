// src/stores/quizStore.ts
import { create } from "zustand";

interface QuizState {
  fetchTrigger: number;
  selectedTone: string | null;
  isCorrect: boolean | null;
  correctAnswers: number;
  totalAttempts: number;
  showHint: boolean;
  setFetchTrigger: (trigger: number) => void;
  incrementFetchTrigger: () => void;
  setSelectedTone: (tone: string | null) => void;
  setIsCorrect: (isCorrect: boolean | null) => void;
  incrementScore: (isCorrect: boolean) => void;
  setShowHint: (show: boolean) => void;
  resetQuiz: () => void;
  resetScore: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  fetchTrigger: 0,
  selectedTone: null,
  isCorrect: null,
  correctAnswers: 0,
  totalAttempts: 0,
  showHint: false,
  setFetchTrigger: (trigger) => set({ fetchTrigger: trigger }),
  incrementFetchTrigger: () =>
    set((state) => ({ fetchTrigger: state.fetchTrigger + 1 })),
  setSelectedTone: (tone) => set({ selectedTone: tone }),
  setIsCorrect: (isCorrect) => set({ isCorrect }),
  incrementScore: (isCorrect) =>
    set((state) => ({
      correctAnswers: isCorrect
        ? state.correctAnswers + 1
        : state.correctAnswers,
      totalAttempts: state.totalAttempts + 1,
    })),
  setShowHint: (show) => set({ showHint: show }),
  resetQuiz: () =>
    set({ selectedTone: null, isCorrect: null, showHint: false }),
  resetScore: () => set({ correctAnswers: 0, totalAttempts: 0 }),
}));
