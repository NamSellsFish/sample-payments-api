import { merge } from "lodash";

export interface PaymentMetadata {
  currency: string;
  merchantId: string;
  tags?: Record<string, unknown>;
}

/**
 * Merges default payment metadata with caller-supplied overrides.
 */
export function mergePaymentConfig(
  defaults: PaymentMetadata,
  overrides: Partial<PaymentMetadata>
): PaymentMetadata {
  return merge({}, defaults, overrides);
}
