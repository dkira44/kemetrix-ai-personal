"use client";

import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { ProductSchema, ProductsArraySchema } from "@/lib/types";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  const [raw, setRaw] = useState<string>("[]");
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setRaw(JSON.stringify(d, null, 2)));
  }, []);

  const validate = () => {
    try {
      const data = JSON.parse(raw);
      const parsed = ProductsArraySchema.parse(data);
      setCount(parsed.length);
      setError(null);
    } catch (e) {
      const zodErr = e as z.ZodError;
      setError(zodErr.message || String(e));
      setCount(0);
    }
  };

  const preview = useMemo(() => {
    try {
      const data = JSON.parse(raw);
      const parsed = ProductsArraySchema.parse(data);
      return parsed.slice(0, 3);
    } catch {
      return [];
    }
  }, [raw]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8">
        <h1 className="text-xl font-semibold">Admin · Products JSON</h1>
        <div className="flex gap-2">
          <Button onClick={validate}>Validate</Button>
          <Button variant="outline" onClick={() => alert("Save is a no-op in this MVP.")}>Save (dev only)</Button>
          <div className="ml-auto text-sm text-neutral-600">Items: {count}</div>
        </div>
        {error ? (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>
        ) : null}
        <textarea
          className="h-[420px] w-full rounded-md border p-3 font-mono text-sm"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          spellCheck={false}
          aria-label="Products JSON editor"
        />
        <div>
          <div className="text-sm font-medium">Preview (first 3)</div>
          <pre className="rounded-md border bg-white p-3 text-xs">{JSON.stringify(preview, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}