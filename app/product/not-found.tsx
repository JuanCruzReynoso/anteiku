import Link from "next/link";
import { MascotDamien } from "@/components/mascot";

export default function ProductNotFound() {
  return (
    <div className="container mx-auto px-6 md:px-8 py-32 text-center">
      <div className="max-w-md mx-auto space-y-6 animate-fade-in">
        <MascotDamien pose="confused" size="lg" ariaLabel="Damien no encontró resultados" />
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Sin resultados</h1>
          <p className="text-muted-foreground">
            El producto que buscás no existe.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-10 text-sm font-medium text-background hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Ver tienda
        </Link>
      </div>
    </div>
  );
}
