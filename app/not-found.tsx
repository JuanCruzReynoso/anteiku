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
        <div className="group cursor-pointer" onClick={handleActivate}>
          <GlitchTitle className="text-5xl sm:text-6xl font-bold select-none group-hover:opacity-80 transition-opacity" />
          <p className="text-xs text-muted-foreground mt-2 text-center opacity-60 group-hover:opacity-100 transition-opacity">
            tocá para jugar
          </p>
        </div>

        <p className="text-muted-foreground text-center max-w-sm text-sm leading-relaxed">
          La página que buscás no existe. Pero podemos divertirnos un rato.
        </p>

        {/* Game area */}
        <DamienGame isActive={gameActive} />

        {/* Always-visible shop link */}
        <a
          href="/shop"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-10 text-sm font-medium text-background hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Volver a la tienda
        </a>
      </div>
    </div>
  );
}
