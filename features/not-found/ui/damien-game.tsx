"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { GameEngine } from "../lib/game-engine";
import { InputHandler } from "../lib/input-handler";
import { useGameStore } from "../lib/game-store";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { GameCanvas } from "./game-canvas";
import { GameHUD } from "./game-hud";
import { GameOverOverlay } from "./game-over-overlay";

type GamePhase = "idle" | "playing" | "game-over" | "paused";

interface DamienGameProps {
  isActive: boolean;
}

export function DamienGame({ isActive }: DamienGameProps) {
  const engineRef = useRef<GameEngine | null>(null);
  const inputRef = useRef<InputHandler | null>(null);
  const restartButtonRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [finalScore, setFinalScore] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const setScore = useGameStore((s) => s.setScore);
  const resetScore = useGameStore((s) => s.resetScore);
  const updateHighScore = useGameStore((s) => s.updateHighScore);
  const highScore = useGameStore((s) => s.highScore);
  const currentScore = useGameStore((s) => s.score);

  // Initialize engine when activated
  useEffect(() => {
    if (!isActive) return;

    resetScore();
    setPhase("idle");

    const engine = new GameEngine(
      {},
      {
        onScoreChange: (score) => setScore(score),
        onGameOver: (score) => {
          setFinalScore(score);
          updateHighScore();
          setPhase("game-over");
        },
        onStateChange: (state) => {
          if (state === "playing") setPhase("playing");
        },
      },
    );

    engineRef.current = engine;

    const input = new InputHandler({
      onJump: () => engine.jump(),
      onDuck: () => engine.duck(),
      onRelease: () => engine.release(),
    });

    inputRef.current = input;
    input.attach();

    return () => {
      input.destroy();
      engine.destroy();
      engineRef.current = null;
      inputRef.current = null;
    };
  }, [isActive, resetScore, setScore, updateHighScore]);

  // T23: Pause game when prefers-reduced-motion is set
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || !prefersReducedMotion) return;

    if (phase === "playing") {
      engine.stop();
      setPhase("paused");
    }
  }, [prefersReducedMotion, phase]);

  const handleStart = useCallback(() => {
    const engine = engineRef.current;
    if (!engine || phase !== "idle") return;
    resetScore();
    engine.start();
  }, [phase, resetScore]);

  const handleRestart = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    resetScore();
    engine.reset();
    setPhase("idle");
  }, [resetScore]);

  const handleResume = useCallback(() => {
    const engine = engineRef.current;
    if (!engine || phase !== "paused") return;
    engine.start();
  }, [phase]);

  // Space/Enter to start from idle
  useEffect(() => {
    if (!isActive || phase !== "idle") return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        handleStart();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isActive, phase, handleStart]);

  // Restart from game-over with Space/Enter
  useEffect(() => {
    if (!isActive || phase !== "game-over") return;

    // T22: Focus the restart button when game ends
    restartButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        handleRestart();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isActive, phase, handleRestart]);

  if (!isActive) return null;

  const isNewRecord = phase === "game-over" && finalScore > 0 && finalScore >= highScore;

  return (
    <div
      role="application"
      aria-label="Damien Runner - Mini juego"
      className="w-full max-w-[800px] mx-auto animate-fade-in"
    >
      <div className="relative">
        {/* Idle state — click to start */}
        {phase === "idle" && (
          <button
            onClick={handleStart}
            aria-label="Empezar juego"
            className="w-full flex flex-col items-center justify-center gap-2 py-16 rounded-sm border border-transparent bg-muted/30 hover:bg-muted/50 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <p className="text-lg font-bold text-foreground">
              ¡Salvá a Damien!
            </p>
            <p className="text-sm text-muted-foreground">
              Hacé click para empezar
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Espacio / ↑ para saltar · ↓ para agacharse
            </p>
          </button>
        )}

        {/* Paused state overlay */}
        {phase === "paused" && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-background/60 z-10 cursor-pointer"
            onClick={handleResume}
            role="button"
            aria-label="Continuar juego"
          >
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">Pausado</p>
              <p className="text-sm text-muted-foreground">Tocá para continuar</p>
            </div>
          </div>
        )}

        {/* Playing / Game Over */}
        {(phase === "playing" || phase === "game-over") && (
          <>
            <GameCanvas
              engine={engineRef.current!}
              isActive={phase === "playing"}
            />
            <GameHUD />
            {/* T22: aria-live for score announcements */}
            <div aria-live="polite" className="sr-only">
              {phase === "playing" && `Puntos: ${currentScore}`}
              {phase === "game-over" && `Juego terminado. Puntos: ${finalScore}`}
            </div>
            {phase === "game-over" && (
              <GameOverOverlay
                finalScore={finalScore}
                highScore={highScore}
                isNewRecord={isNewRecord}
                onRestart={handleRestart}
                restartRef={restartButtonRef}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
