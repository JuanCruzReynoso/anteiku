"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { logger } from "@/lib/logger";
import { MascotDamien } from "@/components/mascot";

const log = logger.create("account");

export default function AccountError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    log.error(error.message, { digest: error.digest });
  }, [error]);

  return (
    <div className="container mx-auto px-6 md:px-8 py-32 text-center">
      <div className="max-w-md mx-auto space-y-6 animate-fade-in">
        <MascotDamien pose="thinking" size="md" ariaLabel="Damien está pensando" />
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">No se pudo cargar tu cuenta</h1>
          <p className="text-muted-foreground">
            Ocurrió un error. Intentá de nuevo.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" onClick={reset}>
            Reintentar
          </Button>
          <Link href="/account" className="inline-flex h-10 items-center justify-center rounded-full px-6 text-sm font-medium hover:bg-muted transition-colors">
            Mi cuenta
          </Link>
        </div>
      </div>
    </div>
  );
}
