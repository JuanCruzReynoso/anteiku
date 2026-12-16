import { getFeaturedProducts } from "@/features/product/lib/queries";
import { HomeContent } from "@/features/home/ui/home-content";

// ISR: cache estático que se refresca cada 60s sin redeploy
export const revalidate = 60;

export default async function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // The home page is statically generated (ISR). If the database is not
  // reachable at build time (for example in CI, which has no database) or the
  // query fails at runtime, degrade to an empty featured list instead of
  // failing the whole build. The error is logged so a real outage stays visible.
  let featured: Awaited<ReturnType<typeof getFeaturedProducts>> = [];
  try {
    featured = await getFeaturedProducts();
  } catch (error) {
    console.error("Failed to load featured products", error);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Anteiku",
    url: siteUrl,
    logo: `${siteUrl}/logo-color.png`,
    description: "Café de especialidad de tueste reciente, en tandas y lotes chicos.",
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Anteiku",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/shop?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <HomeContent featured={featured} />
    </>
  );
}
