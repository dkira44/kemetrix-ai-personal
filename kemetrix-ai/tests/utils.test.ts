import { describe, expect, it } from "vitest";
import { queryProducts } from "@/lib/data";
import { ProductsArraySchema } from "@/lib/types";

it("products seed conforms to schema", async () => {
  const products = await (await import("@/lib/data")).loadProducts();
  expect(() => ProductsArraySchema.parse(products)).not.toThrow();
});

describe("filtering utils", () => {
  it("filters by SOC2", async () => {
    const results = await queryProducts({ soc2: true, sort: "relevance" });
    expect(results.every((p) => p.soc2)).toBe(true);
  });

  it("filters by retention max", async () => {
    const results = await queryProducts({ retentionMax: 30, sort: "relevance" });
    expect(results.every((p) => p.dataRetentionDays !== null && p.dataRetentionDays <= 30)).toBe(true);
  });
});