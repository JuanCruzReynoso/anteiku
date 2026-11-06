"use client";

import { useRef, useEffect, useCallback } from "react";
import type { GameEngine } from "../lib/game-engine";
import { SpriteLoader } from "../lib/sprite-loader";

interface GameCanvasProps {
  engine: GameEngine;
  isActive: boolean;
}

export function GameCanvas({ engine, isActive }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const spriteLoaderRef = useRef<SpriteLoader | null>(null);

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

  // SpriteLoader initialization and preloading
  useEffect(() => {
    // Create sprite path map
    const sprites: Record<string, string> = {
      "run": "/mascot/game/run-sheet.png",
      "jump": "/mascot/game/jump.png",
      "duck": "/mascot/game/duck.png",
      "dead": "/mascot/game/dead.png",
      "coffee-bean": "/mascot/items/coffee-bean.png",
      "coffee-bag": "/mascot/items/coffee-bag.png",
      "merch-box": "/mascot/items/merch-box.png",
    };
    const sheets = {
      "run": { frameCount: 4, frameWidth: 80, frameHeight: 64 },
    };
    const loader = new SpriteLoader(sprites, sheets);
    spriteLoaderRef.current = loader;
    engine.setSpriteLoader(loader);
    loader.preload().catch(() => {
      // Graceful failure: engine will fallback procedurally
    });
    return () => {
      spriteLoaderRef.current = null;
    };
  }, [engine]);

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

    // Delay loop start to allow sprite preloading (max 500ms)
    const startLoop = () => {
      rafRef.current = requestAnimationFrame(loop);
    };
    const timeoutId = setTimeout(startLoop, 500);

    return () => {
      clearTimeout(timeoutId);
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
