import type { Metadata } from "next";
import { CheckoutForm } from "@/features/checkout/ui/checkout-form";
import { hasActiveCoupons } from "@/features/checkout/lib/coupons";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Finalizá tu compra en Anteiku.",
  robots: {
    index: false,
    follow: false,
  },
};

// Whether the coupon field renders depends on the current coupon table, so this
// page must be rendered per request instead of prerendered at build time.
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const couponsEnabled = await hasActiveCoupons();

  return <CheckoutForm couponsEnabled={couponsEnabled} />;
}
