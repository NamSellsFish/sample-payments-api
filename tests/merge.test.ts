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

  it("ignores prototype-polluting keys in overrides", () => {
    const overrides = JSON.parse(
      '{"tags":{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"prototype":{"polluted":true},"safe":"yes"}}'
    ) as Partial<{ currency: string; merchantId: string; tags: Record<string, unknown> }>;

    const result = mergePaymentConfig(
      { currency: "USD", merchantId: "m_1" },
      overrides
    );

    expect(result.tags).toEqual({ safe: "yes" });
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  it("merges tags supplied as null-prototype objects", () => {
    const defaultTags = Object.assign(Object.create(null), { region: "us" });
    const overrideTags = Object.assign(Object.create(null), { tier: "enterprise" });

    const result = mergePaymentConfig(
      { currency: "USD", merchantId: "m_1", tags: defaultTags },
      { tags: overrideTags }
    );

    expect(result.tags).toEqual({ region: "us", tier: "enterprise" });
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
