import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Suscripciones",
  description:
    "Muy pronto vas a poder recibir café de tueste reciente cada mes.",
};

export default function SubscriptionsPage() {
  return (
    <div className="container mx-auto px-6 md:px-8 py-12 md:py-20">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Próximamente
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">
            Suscripciones
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Estamos preparando una forma de que no te falte café: recibí tu
            tueste reciente por tanda todos los meses. Por ahora no hay planes
            activos ni débito automático.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-10 text-sm font-medium text-background hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Ver café
        </Link>
      </div>
    </div>
  );
}
