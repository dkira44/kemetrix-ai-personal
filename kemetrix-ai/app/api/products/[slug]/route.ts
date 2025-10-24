import { NextResponse } from "next/server";
import { ProductSchema } from "@/lib/types";
import { getProductBySlug } from "@/lib/data";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const validated = ProductSchema.parse(product);
  return NextResponse.json(validated);
}