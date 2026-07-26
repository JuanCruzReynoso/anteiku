"use client";

import { motion } from "framer-motion";

interface GameOverOverlayProps {
  finalScore: number;
  highScore: number;
  isNewRecord: boolean;
  onRestart: () => void;
  restartRef?: React.RefObject<HTMLButtonElement | null>;
}

export function GameOverOverlay({
  finalScore,
  highScore,
  isNewRecord,
  onRestart,
  restartRef,
}: GameOverOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm rounded-sm z-10"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex flex-col items-center gap-3"
      >
        <h2 className="text-xl font-bold text-[#b91c1c]">Game Over</h2>

        <p className="text-2xl font-mono font-bold text-foreground">
          {finalScore}
        </p>

        {isNewRecord && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="text-sm font-semibold text-primary"
          >
            ¡Nuevo récord!
          </motion.p>
        )}

        <p className="text-xs text-muted-foreground">
          Record: {highScore}
        </p>

        <button
          ref={restartRef}
          onClick={onRestart}
          className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Jugar de nuevo
        </button>

        <p className="text-xs text-muted-foreground mt-1">
          Espacio para reiniciar
        </p>

        <a
          href="/shop"
          className="mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
        >
          Volver a la tienda
        </a>
      </motion.div>
    </motion.div>
  );
}
