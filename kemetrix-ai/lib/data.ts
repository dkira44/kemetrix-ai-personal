import fs from "node:fs/promises";
import path from "node:path";
import {
  ProductsArraySchema,
  type Product,
  type ProductQuery,
} from "@/lib/types";

const PRODUCTS_PATH = path.join(process.cwd(), "data", "products.json");

let cachedProducts: Product[] | null = null;

export async function loadProducts(): Promise<Product[]> {
  if (cachedProducts) return cachedProducts;
  const raw = await fs.readFile(PRODUCTS_PATH, "utf8");
  const parsed = ProductsArraySchema.parse(JSON.parse(raw));
  cachedProducts = parsed;
  return parsed;
}

export function invalidateProductsCache() {
  cachedProducts = null;
}

function normalize(text: string): string {
  return text.toLowerCase();
}

function includesAny(haystack: string, needles: string[]): boolean {
  const h = normalize(haystack);
  return needles.some((n) => h.includes(normalize(n)));
}

function relevanceScore(product: Product, terms: string[]): number {
  if (terms.length === 0) return 0;
  let score = 0;
  for (const term of terms) {
    const t = normalize(term);
    if (normalize(product.name).includes(t)) score += 5;
    if (normalize(product.vendor).includes(t)) score += 3;
    if (product.tags.some((tag) => normalize(tag).includes(t))) score += 2;
    if (product.useCases.some((uc) => normalize(uc).includes(t))) score += 2;
    if (normalize(product.description).includes(t)) score += 1;
  }
  return score;
}

function mockPopularity(product: Product): number {
  let hash = 0;
  for (let i = 0; i < product.slug.length; i++) {
    hash = (hash * 31 + product.slug.charCodeAt(i)) >>> 0;
  }
  return (hash % 100) + product.integrations.length * 2;
}

function mockNewest(product: Product): number {
  const match = product.id.match(/(\d+)/);
  return match ? parseInt(match[1]!, 10) : 0;
}

function securityScore(product: Product): number {
  let score = 0;
  if (product.soc2) score += 5;
  if (product.iso27001) score += 3;
  if (product.trainsOnCustomerDataByDefault === false) score += 4;
  if (product.dataRetentionDays !== null) {
    if (product.dataRetentionDays <= 30) score += 4;
    else if (product.dataRetentionDays <= 90) score += 2;
  }
  return score;
}

export async function getUniqueUseCases(): Promise<string[]> {
  const products = await loadProducts();
  return Array.from(new Set(products.flatMap((p) => p.useCases))).sort();
}

export async function getUniqueCategories(): Promise<string[]> {
  const products = await loadProducts();
  return Array.from(new Set(products.map((p) => p.category))).sort();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await loadProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function queryProducts(query: ProductQuery): Promise<Product[]> {
  const products = await loadProducts();
  const terms = query.q ? query.q.split(/\s+/).filter(Boolean) : [];
  const categories = query.category ?? undefined;

  let result = products.filter((p) => {
    if (categories && categories.length > 0 && !categories.includes(p.category)) return false;
    if (query.useCase && !includesAny(p.useCases.join(" "), [query.useCase])) return false;
    if (query.soc2 && !p.soc2) return false;
    if (query.noTraining && p.trainsOnCustomerDataByDefault !== false) return false;
    if (
      typeof query.retentionMax === "number" &&
      (p.dataRetentionDays === null || p.dataRetentionDays > query.retentionMax)
    )
      return false;
    if (query.sso && !p.ssoAvailable) return false;
    if (query.promptPack && !p.promptPackAvailable) return false;

    if (terms.length > 0) {
      const hay = `${p.name} ${p.vendor} ${p.description} ${p.tags.join(" ")} ${p.useCases.join(" ")}`;
      if (!includesAny(hay, terms)) return false;
    }
    return true;
  });

  switch (query.sort) {
    case "relevance":
      result = result
        .map((p) => ({ p, s: relevanceScore(p, terms) }))
        .sort((a, b) => b.s - a.s)
        .map(({ p }) => p);
      break;
    case "popularity":
      result = result.sort((a, b) => mockPopularity(b) - mockPopularity(a));
      break;
    case "newest":
      result = result.sort((a, b) => mockNewest(b) - mockNewest(a));
      break;
    case "security-first":
      result = result.sort((a, b) => securityScore(b) - securityScore(a));
      break;
  }

  return result;
}