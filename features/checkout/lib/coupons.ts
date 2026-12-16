import { eq } from "drizzle-orm";
import { db } from "@/db";
import { coupons } from "@/db/schema";
import { logger } from "@/lib/logger";

const log = logger.create("checkout/coupons");

/**
 * Whether there is any coupon a customer could redeem right now.
 *
 * The checkout hides the coupon field when there is nothing to apply: an empty
 * input only invites the customer to hunt for a code that does not exist.
 * A failure to read the coupons table hides the field instead of taking the
 * whole checkout down.
 */
export async function hasActiveCoupons(): Promise<boolean> {
  try {
    const rows = await db
      .select({ id: coupons.id })
      .from(coupons)
      .where(eq(coupons.active, true))
      .limit(1);

    return rows.length > 0;
  } catch (error) {
    log.warn(
      `Could not read active coupons — hiding the coupon field: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    return false;
  }
}
