"use client";

import { useGameStore } from "../lib/game-store";

export function GameHUD() {
  const score = useGameStore((s) => s.score);
  const highScore = useGameStore((s) => s.highScore);

  return (
    <div className="flex items-center justify-between w-full px-1 py-2 text-xs font-mono">
      <div className="flex items-center gap-4">
        <span className="text-muted-foreground">
          Puntos: <span className="text-foreground font-semibold">{score}</span>
        </span>
        <span className="text-muted-foreground">
          Record: <span className="text-foreground font-semibold">{highScore}</span>
        </span>
      </div>
      <span className="text-muted-foreground hidden sm:inline">
        Espacio para saltar
      </span>
    </div>
  );
}
