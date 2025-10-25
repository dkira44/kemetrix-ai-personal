"use client";

import useSWR from "swr";
import { useCallback, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters, type Filters } from "@/components/client/ProductFilters";
import type { Product } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function CatalogClient({ categories, useCases }: { categories: string[]; useCases: string[] }) {
  const [filters, setFilters] = useState<Filters>({
    q: "",
    categories: [],
    useCase: "",
    soc2: false,
    noTraining: false,
    retentionMax: undefined,
    sso: false,
    promptPack: false,
    sort: "relevance",
  });

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.categories.length) params.set("category", filters.categories.join(","));
    if (filters.useCase) params.set("useCase", filters.useCase);
    if (filters.soc2) params.set("soc2", "true");
    if (filters.noTraining) params.set("noTraining", "true");
    if (typeof filters.retentionMax === "number") params.set("retentionMax", String(filters.retentionMax));
    if (filters.sso) params.set("sso", "true");
    if (filters.promptPack) params.set("promptPack", "true");
    params.set("sort", filters.sort);
    return params.toString();
  }, [filters]);

  const { data, isLoading } = useSWR<Product[]>(`/api/products?${query}`, fetcher, {
    keepPreviousData: true,
  });

  const onChange = useCallback((v: Filters) => setFilters(v), []);

  return (
    <div className="space-y-6">
      <ProductFilters categories={categories} useCases={useCases} value={filters} onChange={onChange} />
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-48 animate-pulse rounded-xl bg-white shadow-sm" />
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((p) => (
            <ProductCard key={p.id} product={p} />)
          )}
        </div>
      ) : (
        <div className="rounded-md border border-dashed bg-white p-8 text-center text-sm text-neutral-600">
          No results. Try broadening your filters.
        </div>
      )}
    </div>
  );
}