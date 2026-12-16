import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/features/product/lib/queries";
import { getProductDisplayData } from "@/features/product/lib/display";
import { displayCategoryName } from "@/features/product/lib/category-display";
import { getProductAvailability } from "@/features/product/lib/availability";
import { getLowestDiscountedPrice } from "@/features/product/lib/discount";
import { formatPrice } from "@/lib/utils";
import { ProductActions } from "./product-actions";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/ui/back-button";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Producto no encontrado" };

  const { minPrice, hasRealImage } = getProductDisplayData(product);

  return {
    title: product.name,
    description: product.description ?? undefined,
    alternates: {
      canonical: `${siteUrl}/product/${product.slug}`,
    },
    openGraph: {
      title: product.name,
      description: product.description ?? undefined,
      url: `${siteUrl}/product/${product.slug}`,
      type: "website",
      images: hasRealImage
        ? [{ url: product.images[0], width: 800, height: 800, alt: product.name }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description ?? undefined,
      images: hasRealImage ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const { minPrice, hasVariants, hasRealImage } = getProductDisplayData(product);
  const discounted = getLowestDiscountedPrice(product.variants, product.discounts ?? []);

  const availability = getProductAvailability(product);
  const schemaAvailability =
    availability === "coming-soon"
      ? "https://schema.org/PreOrder"
      : availability === "sold-out"
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: hasRealImage ? `${siteUrl}${product.images[0]}` : undefined,
    brand: {
      "@type": "Brand",
      name: "Anteiku",
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: minPrice,
      highPrice: Math.max(...product.variants.map((v) => v.price)),
      priceCurrency: "ARS",
      availability: schemaAvailability,
      url: `${siteUrl}/product/${product.slug}`,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tienda", item: `${siteUrl}/shop` },
        { "@type": "ListItem", position: 3, name: product.name },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-8 py-12 md:py-20">
        <BackButton href="/shop" />
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Tienda", href: "/shop" },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Image — borderless, full bleed */}
          <div className="aspect-square bg-muted overflow-hidden relative">
            {hasRealImage ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                {displayCategoryName(product.category) || "Producto"}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                {displayCategoryName(product.category)}
                {product.comingSoon ? " · Próximamente" : ""}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-4">
                {discounted ? (
                  <>
                    <p className="text-2xl font-semibold text-destructive">
                      {formatPrice(discounted.discountedPrice)}
                    </p>
                    <p className="text-lg text-muted-foreground line-through">
                      {formatPrice(discounted.originalPrice)}
                    </p>
                    <span className="text-xs font-bold bg-destructive/10 text-destructive px-2 py-0.5 rounded">
                      {discounted.discount.type === "percentage"
                        ? `-${discounted.discount.value}%`
                        : `-${formatPrice(discounted.discount.value)}`}
                    </span>
                  </>
                ) : (
                  <p className="text-2xl font-semibold">
                    {hasVariants ? "Desde " : ""}
                    {formatPrice(minPrice)}
                  </p>
                )}
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed text-lg">
              {product.description}
            </p>

            {/* Client-side variant selector + add to cart */}
            <ProductActions
              product={product}
              offersGrind={product.category?.slug === "cafe"}
            />
          </div>
        </div>
      </div>
    </>
  );
}
