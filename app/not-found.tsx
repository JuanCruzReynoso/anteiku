"use client";

import { useState, useCallback } from "react";
import { GlitchTitle } from "@/components/glitch-title";
import { DamienGame } from "@/features/not-found/ui/damien-game";

export default function NotFound() {
  const [gameActive, setGameActive] = useState(false);

  const handleActivate = useCallback(() => {
    setGameActive(true);
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-[800px] flex flex-col items-center gap-6">
        {/* 404 number — large, editorial, low opacity */}
        <p className="text-[10rem] font-bold leading-none text-foreground/[0.04] select-none tracking-tighter">
          404
        </p>

        {/* GlitchTitle — clickable to activate game */}
        <GlitchTitle
          className="text-5xl sm:text-6xl font-bold cursor-pointer select-none"
          onClick={handleActivate}
        />

        <p className="text-muted-foreground text-center max-w-sm text-sm leading-relaxed">
          La página que buscás no existe. Pero podemos divertirnos un rato.
        </p>

        {/* Game area */}
        <DamienGame isActive={gameActive} />

        {/* Fallback link — always visible */}
        {!gameActive && (
          <a
            href="/shop"
            className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-10 text-sm font-medium text-background hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Volver a la tienda
          </a>
        )}
      </div>
    </div>
  );
}
