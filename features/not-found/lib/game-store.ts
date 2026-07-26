import { create } from "zustand";
import { persist } from "zustand/middleware";

// ─── Types ──────────────────────────────────────────────

interface GameScoreState {
  score: number;
  highScore: number;
  setScore: (score: number) => void;
  incrementScore: (amount?: number) => void;
  updateHighScore: () => void;
  resetScore: () => void;
}

// ─── Store ──────────────────────────────────────────────

export const useGameStore = create<GameScoreState>()(
  persist(
    (set, get) => ({
      score: 0,
      highScore: 0,

      setScore: (score) => set({ score }),

      incrementScore: (amount = 1) =>
        set((state) => ({ score: state.score + amount })),

      updateHighScore: () => {
        const { score, highScore } = get();
        if (score > highScore) {
          set({ highScore: score });
        }
      },

      resetScore: () => set({ score: 0 }),
    }),
    {
      name: "damien-high-score",
      // Only persist highScore — current score is ephemeral
      partialize: (state) => ({ highScore: state.highScore }),
    }
  )
);
