import { mergePaymentConfig } from "../src/utils/merge";
import { verifyApiKey } from "../src/auth/verify";

describe("mergePaymentConfig", () => {
  it("merges default metadata with override fields", () => {
    const result = mergePaymentConfig(
      { currency: "USD", merchantId: "m_default", tags: { region: "us" } },
      { currency: "EUR", tags: { tier: "enterprise" } }
    );

    expect(result).toEqual({
      currency: "EUR",
      merchantId: "m_default",
      tags: { region: "us", tier: "enterprise" }
    });
  });

  it("does not mutate the defaults object", () => {
    const defaults = { currency: "USD", merchantId: "m_1" };
    mergePaymentConfig(defaults, { currency: "GBP" });
    expect(defaults.currency).toBe("USD");
  });
});

describe("verifyApiKey", () => {
  it("rejects empty or short keys", () => {
    expect(verifyApiKey(undefined)).toBe(false);
    expect(verifyApiKey("short")).toBe(false);
  });

  it("accepts keys with at least 16 characters", () => {
    expect(verifyApiKey("pk_live_1234567890")).toBe(true);
  });
});
