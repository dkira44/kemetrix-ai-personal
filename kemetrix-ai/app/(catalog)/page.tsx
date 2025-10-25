import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Suspense } from "react";
import { CatalogClient } from "@/components/client/product-catalog-client";
import { getUniqueCategories, getUniqueUseCases } from "@/lib/data";

export const dynamic = "force-static";

export default async function Page() {
  const [categories, useCases] = await Promise.all([
    getUniqueCategories(),
    getUniqueUseCases(),
  ]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Suspense fallback={<div className="h-32 animate-pulse rounded-md bg-neutral-200" />}>
          <CatalogClient categories={categories} useCases={useCases} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}