import { db } from "./index";
import { categories, products, variants, shipmentMethods, subscriptionPlans } from "./schema";

// Product photos live in Supabase Storage so they can be replaced from /admin
// without a deploy. The seed points at the same public objects production uses;
// there are no bundled image files anymore.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!supabaseUrl) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL is required: product photos are served from Supabase Storage."
  );
}
const PRODUCT_IMAGES = `${supabaseUrl}/storage/v1/object/public/products/images`;

// ─── Seed Data ──────────────────────────────────────────
// Mirrors the real Anteiku catalog.
// Prices are ARS integers (no cents — ARS doesn't use decimal subdivision).
//
// Real state: coffee is sold made-to-order ("por encargo"). Merchandise is
// visible in the storefront but shows as sold out (stock 0) until real stock
// and photos exist. Notebooks stay inactive for now.

const seedCategories = [
  { name: "Café Especial", slug: "cafe", description: "Café de especialidad", active: true, sortOrder: 0 },
  { name: "Apparel", slug: "apparel", description: "Ropa y accesorios", active: true, sortOrder: 1 },
  { name: "Notebooks", slug: "notebooks", description: "Cuadernos y libretas", active: false, sortOrder: 2 },
];

const seedShipmentMethods = [
  {
    name: "Retiro en local",
    description: "Retirá gratis en nuestro local",
    cost: 0,
    estimatedDays: 0,
    active: true,
  },
  {
    name: "Envío estándar",
    description: "Envío a todo el país por Andreani",
    cost: 2500,
    estimatedDays: 5,
    active: true,
  },
  {
    name: "Envío express",
    description: "Envío prioritario en 24-48hs",
    cost: 5000,
    estimatedDays: 2,
    active: true,
  },
];

const seedProducts = [
  {
    name: "Bourbon (Brasil)",
    slug: "bourbon-brasil",
    description:
      "Tueste medio. Notas de cacao, cáscara de nuez y fruta madura. Varietal Bourbon, proceso natural, 1100 msnm.",
    categorySlug: "cafe",
    images: [`${PRODUCT_IMAGES}/bourbon-brasil.jpg`],
    basePrice: 24000,
    status: "active",
    featured: true,
    madeToOrder: true,
    variants: [
      {
        name: "1/4 kg (250g)",
        sku: "BOU-250",
        price: 24000,
        stock: 0,
        options: { weight: "250g" },
      },
      {
        name: "1/2 kg (500g)",
        sku: "BOU-500",
        price: 36000,
        stock: 0,
        options: { weight: "500g" },
      },
      {
        name: "1 kg",
        sku: "BOU-1KG",
        price: 58000,
        stock: 0,
        options: { weight: "1kg" },
      },
    ],
  },
  {
    name: "Italian Blend (Brasil - Colombia)",
    slug: "italian-blend",
    description:
      "Tueste alto. Notas de fruta madura, cacao amargo, piel de naranja y avellana. Blend Brasil-Colombia, proceso natural y lavado, 1200-1800 msnm.",
    categorySlug: "cafe",
    images: [`${PRODUCT_IMAGES}/italian-blend.jpg`],
    basePrice: 24000,
    status: "active",
    featured: true,
    madeToOrder: true,
    variants: [
      {
        name: "1/4 kg (250g)",
        sku: "ITB-250",
        price: 24000,
        stock: 0,
        options: { weight: "250g" },
      },
      {
        name: "1/2 kg (500g)",
        sku: "ITB-500",
        price: 36000,
        stock: 0,
        options: { weight: "500g" },
      },
      {
        name: "1 kg",
        sku: "ITB-1KG",
        price: 58000,
        stock: 0,
        options: { weight: "1kg" },
      },
    ],
  },
  {
    name: "White Pony Chomba",
    slug: "whitepony-chomba",
    description:
      "Chomba negra con logo bordado. Crossover White Pony de Deftones x Polo. Premium.",
    categorySlug: "apparel",
    images: ["/products/whitepony-chomba.png"],
    basePrice: 35000,
    status: "inactive",
    featured: false,
    madeToOrder: false,
    variants: [
      { name: "Negro / S", sku: "WPC-BLK-S", price: 35000, stock: 0, options: { color: "Negro", size: "S" } },
      { name: "Negro / M", sku: "WPC-BLK-M", price: 35000, stock: 0, options: { color: "Negro", size: "M" } },
      { name: "Negro / L", sku: "WPC-BLK-L", price: 35000, stock: 0, options: { color: "Negro", size: "L" } },
      { name: "Negro / XL", sku: "WPC-BLK-XL", price: 35000, stock: 0, options: { color: "Negro", size: "XL" } },
    ],
  },
  {
    name: "Hisoka Almendra Remera",
    slug: "hisoka-almendra-remera",
    description:
      "Remera blanca con ilustración de Hisoka. Crossover Almendra de Spinetta x Hunter x Hunter. Algodón premium.",
    categorySlug: "apparel",
    images: ["/products/hisoka-almendra-remera.png"],
    basePrice: 22000,
    status: "active",
    featured: false,
    madeToOrder: false,
    comingSoon: true,
    variants: [
      { name: "Blanco / S", sku: "HAR-WHT-S", price: 22000, stock: 0, options: { color: "Blanco", size: "S" } },
      { name: "Blanco / M", sku: "HAR-WHT-M", price: 22000, stock: 0, options: { color: "Blanco", size: "M" } },
      { name: "Blanco / L", sku: "HAR-WHT-L", price: 22000, stock: 0, options: { color: "Blanco", size: "L" } },
      { name: "Blanco / XL", sku: "HAR-WHT-XL", price: 22000, stock: 0, options: { color: "Blanco", size: "XL" } },
    ],
  },
  {
    name: "Mr. Popo Igor Remera",
    slug: "mrpopo-igor-remera",
    description:
      "Remera rosa con Mr. Popo. Crossover IGOR de Tyler the Creator x Dragon Ball. Algodón premium, edición limitada.",
    categorySlug: "apparel",
    images: ["/products/mrpopo-igor-remera.png"],
    basePrice: 25000,
    status: "active",
    featured: false,
    madeToOrder: false,
    comingSoon: true,
    variants: [
      { name: "Rosa / S", sku: "MPI-PNK-S", price: 25000, stock: 0, options: { color: "Rosa", size: "S" } },
      { name: "Rosa / M", sku: "MPI-PNK-M", price: 25000, stock: 0, options: { color: "Rosa", size: "M" } },
      { name: "Rosa / L", sku: "MPI-PNK-L", price: 25000, stock: 0, options: { color: "Rosa", size: "L" } },
      { name: "Rosa / XL", sku: "MPI-PNK-XL", price: 25000, stock: 0, options: { color: "Rosa", size: "XL" } },
    ],
  },
  {
    name: "Gashbell Perversito Remera",
    slug: "gashbell-perversito-remera",
    description:
      "Remera celeste con Gashbell riendo. Crossover Gashbell x The Simpsons. Frase icónica de Gabo. Algodón premium.",
    categorySlug: "apparel",
    images: ["/products/gashbell-perversito-remera.png"],
    basePrice: 22000,
    status: "inactive",
    featured: false,
    madeToOrder: false,
    variants: [
      { name: "Celeste / S", sku: "GPR-BLU-S", price: 22000, stock: 0, options: { color: "Celeste", size: "S" } },
      { name: "Celeste / M", sku: "GPR-BLU-M", price: 22000, stock: 0, options: { color: "Celeste", size: "M" } },
      { name: "Celeste / L", sku: "GPR-BLU-L", price: 22000, stock: 0, options: { color: "Celeste", size: "L" } },
      { name: "Celeste / XL", sku: "GPR-BLU-XL", price: 22000, stock: 0, options: { color: "Celeste", size: "XL" } },
    ],
  },
  {
    name: "Death Note Cuaderno",
    slug: "deathnote-cuaderno",
    description:
      "Cuaderno premium con diseño Death Note. Tapa dura, 200 páginas rayadas. Si lo encontrás, no lo devuelvas.",
    categorySlug: "notebooks",
    images: ["/products/deathnote-cuaderno.png"],
    basePrice: 2800,
    status: "inactive",
    featured: false,
    madeToOrder: false,
    variants: [
      { name: "Standard", sku: "DNC-STD", price: 2800, stock: 0, options: { edition: "Standard" } },
    ],
  },
  {
    name: "Totoro Cuaderno",
    slug: "totoro-cuaderno",
    description:
      "Cuaderno suave con Totoro en la portada. 160 páginas cuadriculadas. Perfecto para dibujar.",
    categorySlug: "notebooks",
    images: ["/products/totoro-cuaderno.png"],
    basePrice: 2400,
    status: "inactive",
    featured: false,
    madeToOrder: false,
    variants: [
      { name: "Standard", sku: "TTC-STD", price: 2400, stock: 0, options: { edition: "Standard" } },
    ],
  },
];

// ─── Seed Function ──────────────────────────────────────

export async function seed() {
  console.log("🌱 Seeding database...");

  // 1. Seed categories
  const insertedCategories = await db
    .insert(categories)
    .values(seedCategories)
    .returning();

  // Build slug → id lookup
  const categoryIdBySlug = new Map(
    insertedCategories.map((c) => [c.slug, c.id])
  );

  // 2. Seed products with category IDs
  for (const product of seedProducts) {
    const { categorySlug, variants: productVariants, ...productData } = product;

    const [inserted] = await db
      .insert(products)
      .values({
        ...productData,
        categoryId: categoryIdBySlug.get(categorySlug) ?? null,
      })
      .returning({ id: products.id });

    if (productVariants.length > 0) {
      await db.insert(variants).values(
        productVariants.map((v) => ({
          productId: inserted.id,
          ...v,
        }))
      );
    }

    console.log(`  ✓ ${product.name}`);
  }

  // 3. Seed shipment methods
  await db.insert(shipmentMethods).values(seedShipmentMethods);
  console.log("  ✓ Métodos de envío");

  // 4. Seed subscription plans
  await db.insert(subscriptionPlans).values([
    {
      name: "Café 250g",
      slug: "cafe-250g",
      description: "250g de café de especialidad por mes",
      price: 21600,
      interval: "monthly",
      features: [
        "250g de café de especialidad por mes",
        "Elegís variedad (Bourbon o Italian Blend)",
        "Elegís la molienda según tu método",
        "Coordinamos entrega o retiro por WhatsApp",
        "Acceso anticipado a nuevos lotes",
      ],
    },
    {
      name: "Café 500g",
      slug: "cafe-500g",
      description: "500g de café de especialidad por mes",
      price: 32400,
      interval: "monthly",
      features: [
        "500g de café de especialidad por mes",
        "Elegís variedad (Bourbon o Italian Blend)",
        "Elegís la molienda según tu método",
        "Coordinamos entrega o retiro por WhatsApp",
        "Acceso anticipado a nuevos lotes",
      ],
    },
    {
      name: "Café 1kg",
      slug: "cafe-1kg",
      description: "1kg de café de especialidad por mes",
      price: 52200,
      interval: "monthly",
      features: [
        "1kg de café de especialidad por mes",
        "Elegís variedad (Bourbon o Italian Blend)",
        "Elegís la molienda según tu método",
        "Coordinamos entrega o retiro por WhatsApp",
        "Acceso anticipado a nuevos lotes",
      ],
    },
  ]);
  console.log("  ✓ Planes de suscripción");

  console.log("🌱 Seeding complete!");
}

// ─── Run Directly ───────────────────────────────────────

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
