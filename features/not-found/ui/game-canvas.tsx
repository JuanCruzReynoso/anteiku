"use client";

import { useRef, useEffect, useCallback } from "react";
import type { GameEngine } from "../lib/game-engine";

interface GameCanvasProps {
  engine: GameEngine;
  isActive: boolean;
}

export function GameCanvas({ engine, isActive }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const getConfig = useCallback(() => engine.getConfig(), [engine]);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const config = getConfig();
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
  }, [getConfig]);

  useEffect(() => {
    if (!isActive) return;

    setupCanvas();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = () => {
      engine.update();
      engine.render(ctx);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isActive, engine, setupCanvas]);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => {
      setupCanvas();
    });
    observer.observe(canvas);

    // T25: Resize canvas on orientation change
    const handleOrientation = () => setupCanvas();
    window.addEventListener("orientationchange", handleOrientation);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", handleOrientation);
    };
  }, [isActive, setupCanvas]);

  const config = getConfig();

  return (
    <canvas
      ref={canvasRef}
      className="w-full rounded-sm border border-transparent"
      style={{
        maxWidth: `${config.CANVAS_WIDTH}px`,
        minWidth: '320px',
        aspectRatio: `${config.CANVAS_WIDTH} / ${config.CANVAS_HEIGHT}`,
      }}
    />
  );
}
