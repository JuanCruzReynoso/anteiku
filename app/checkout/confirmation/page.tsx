"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="container mx-auto px-6 md:px-8 py-32 text-center">
      <div className="max-w-md mx-auto space-y-8">
        <div className="flex justify-center">
          <CheckCircle className="h-14 w-14 text-primary" />
        </div>

        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Pedido
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">
            Recibido
          </h1>
        </div>

        <p className="text-muted-foreground leading-relaxed">
          ¡Gracias! Ya tenemos tu pedido. Te escribimos por WhatsApp o email para
          coordinar el pago (seña o transferencia previa para cerrar la tanda) y
          el envío o retiro según zona y día. Te avisamos cuando esté lista la
          tanda.
        </p>

        {orderId && (
          <div className="bg-muted p-4 text-sm">
            <p>
              Número de pedido:{" "}
              <span className="font-mono font-medium text-foreground">
                #{orderId.slice(0, 8).toUpperCase()}
              </span>
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-10 text-sm font-medium text-background hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Seguir comprando
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full px-10 text-sm font-medium hover:bg-muted transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationContent />
    </Suspense>
  );
}
