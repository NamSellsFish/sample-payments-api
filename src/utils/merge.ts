import { mergeWith } from "lodash";

const unsafeKeys = new Set(["__proto__", "constructor", "prototype"]);
const skipMerge = Symbol("skip merge");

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
  const result = mergeWith(
    {},
    defaults,
    overrides,
    (_objectValue, _sourceValue, key) =>
      unsafeKeys.has(String(key)) ? skipMerge : undefined
  );

  removeUnsafeKeys(result);
  return result;
}

function removeUnsafeKeys(value: unknown, visited = new WeakSet<object>()): void {
  if (value === null || typeof value !== "object" || visited.has(value)) {
    return;
  }

  visited.add(value);

  for (const key of Object.keys(value)) {
    if (unsafeKeys.has(key)) {
      delete (value as Record<string, unknown>)[key];
    } else {
      removeUnsafeKeys((value as Record<string, unknown>)[key], visited);
    }
  }
}
