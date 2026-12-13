"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useCartStore } from "@/features/cart/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import { GRIND_OPTIONS, grindHint } from "@/features/product/lib/grind";

/** Compatible with DB products (category as object) */
interface ProductActionsProduct {
  id: string;
  name: string;
  images: string[];
  madeToOrder: boolean;
  comingSoon: boolean;
  variants: {
    id: string;
    name: string;
    price: number;
    stock: number;
    options: Record<string, string>;
  }[];
}

interface ProductActionsProps {
  product: ProductActionsProduct;
  offersGrind?: boolean;
}

export function ProductActions({ product, offersGrind = false }: ProductActionsProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [grind, setGrind] = useState("grano");
  const [added, setAdded] = useState(false);

  const hasVariants = product.variants.length > 1;
  const soldOut = !product.madeToOrder && selectedVariant.stock === 0;
  const unavailable = product.comingSoon || soldOut;

  function handleAdd() {
    if (unavailable) return;
    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      name: product.name,
      variantName: selectedVariant.name,
      grind: offersGrind ? grind : undefined,
      price: selectedVariant.price,
      stock: product.madeToOrder ? null : selectedVariant.stock,
      image: product.images[0],
    });
    setAdded(true);
    toast.success("Agregado al carrito", {
      description: `${product.name} — ${selectedVariant.name}`,
    });
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="space-y-6">
      {/* Variant Selector — pill buttons */}
      {hasVariants && (
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">
            Opciones
          </h3>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                  selectedVariant.id === variant.id
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {variant.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grind selector — coffee only */}
      {offersGrind && (
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">
            Molienda
          </h3>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tipo de molienda">
            {GRIND_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={grind === option.value}
                onClick={() => setGrind(option.value)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                  grind === option.value
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{grindHint(grind)}</p>
          <p className="text-xs text-muted-foreground">
            ¿No sabés cuál te conviene? Contanos qué método usás y te asesoramos por WhatsApp.
          </p>
        </div>
      )}

      {/* Price */}
      <p className="text-xl font-semibold">
        {formatPrice(selectedVariant.price)}
      </p>

      {product.comingSoon && (
        <p className="text-sm text-muted-foreground">
          Todavía no está a la venta. El lanzamiento se anuncia en Instagram.
        </p>
      )}

      {/* Add to Cart — pill button */}
      <button
        type="button"
        onClick={handleAdd}
        disabled={unavailable}
        className="w-full h-12 rounded-full bg-foreground text-background font-medium hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {product.comingSoon
          ? "Próximamente"
          : soldOut
            ? "Sin stock"
            : added
              ? "¡Agregado!"
              : "Agregar al carrito"}
      </button>
    </div>
  );
}
