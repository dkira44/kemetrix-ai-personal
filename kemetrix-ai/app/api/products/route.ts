import { NextResponse } from "next/server";
import { QuerySchema, ProductsArraySchema } from "@/lib/types";
import { queryProducts } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = Object.fromEntries(searchParams.entries());

  try {
    const parsed = QuerySchema.parse(raw);
    const results = await queryProducts(parsed);
    const validated = ProductsArraySchema.parse(results);
    return NextResponse.json(validated);
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid parameters", details: err instanceof Error ? err.message : String(err) },
      { status: 400 }
    );
  }
}