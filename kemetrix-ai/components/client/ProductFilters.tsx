"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type Filters = {
  q: string;
  categories: string[];
  useCase: string;
  soc2: boolean;
  noTraining: boolean;
  retentionMax?: number;
  sso: boolean;
  promptPack: boolean;
  sort: "relevance" | "popularity" | "newest" | "security-first";
};

export function ProductFilters({
  categories,
  useCases,
  value,
  onChange,
}: {
  categories: string[];
  useCases: string[];
  value: Filters;
  onChange: (v: Filters) => void;
}) {
  const [local, setLocal] = useState(value);

  useEffect(() => setLocal(value), [value]);

  useEffect(() => {
    const handle = setTimeout(() => onChange(local), 250);
    return () => clearTimeout(handle);
  }, [local, onChange]);

  const selectedCats = useMemo(
    () => categories.filter((c) => local.categories.includes(c)),
    [categories, local.categories]
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Input
          value={local.q}
          onChange={(e) => setLocal((s) => ({ ...s, q: e.target.value }))}
          placeholder="Search name, vendor, tags, use cases"
          aria-label="Search"
        />
        <Select
          value={local.sort}
          onValueChange={(v) => setLocal((s) => ({ ...s, sort: v as Filters["sort"] }))}
        >
          <SelectTrigger aria-label="Sort by">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Relevance</SelectItem>
            <SelectItem value="popularity">Popularity</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="security-first">Security-first</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={local.useCase}
          onValueChange={(v) => setLocal((s) => ({ ...s, useCase: v }))}
        >
          <SelectTrigger aria-label="Use case">
            <SelectValue placeholder="Use case" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any use case</SelectItem>
            {useCases.map((u) => (
              <SelectItem key={u} value={u}>
                {u}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">Categories</Button>
          </SheetTrigger>
          <SheetContent>
            <div className="space-y-2">
              <h3 className="font-medium">Categories</h3>
              <div className="grid grid-cols-1 gap-2">
                {categories.map((c) => {
                  const active = local.categories.includes(c);
                  return (
                    <button
                      key={c}
                      className={cn(
                        "flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm",
                        active ? "border-black bg-neutral-50" : "border-neutral-200"
                      )}
                      onClick={() =>
                        setLocal((s) => ({
                          ...s,
                          categories: active
                            ? s.categories.filter((x) => x !== c)
                            : [...s.categories, c],
                        }))
                      }
                    >
                      <span>{c}</span>
                      {active ? <span className="text-xs">Selected</span> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <button
          className={cn(
            "rounded-md border px-3 py-1 text-sm",
            local.soc2 ? "border-black bg-neutral-50" : "border-neutral-200"
          )}
          onClick={() => setLocal((s) => ({ ...s, soc2: !s.soc2 }))}
          aria-pressed={local.soc2}
        >
          SOC2 only
        </button>
        <button
          className={cn(
            "rounded-md border px-3 py-1 text-sm",
            local.noTraining ? "border-black bg-neutral-50" : "border-neutral-200"
          )}
          onClick={() => setLocal((s) => ({ ...s, noTraining: !s.noTraining }))}
          aria-pressed={local.noTraining}
        >
          No training by default
        </button>
        <button
          className={cn(
            "rounded-md border px-3 py-1 text-sm",
            local.sso ? "border-black bg-neutral-50" : "border-neutral-200"
          )}
          onClick={() => setLocal((s) => ({ ...s, sso: !s.sso }))}
          aria-pressed={local.sso}
        >
          SSO available
        </button>
        <button
          className={cn(
            "rounded-md border px-3 py-1 text-sm",
            local.promptPack ? "border-black bg-neutral-50" : "border-neutral-200"
          )}
          onClick={() => setLocal((s) => ({ ...s, promptPack: !s.promptPack }))}
          aria-pressed={local.promptPack}
        >
          Prompt pack
        </button>
        <div className="ml-auto flex items-center gap-2 text-sm text-neutral-600">
          {selectedCats.map((c) => (
            <Badge key={c} className="border-neutral-200 bg-neutral-50">{c}</Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-neutral-700" htmlFor="retentionMax">
          Data retention ≤
        </label>
        <Input
          id="retentionMax"
          type="number"
          min={0}
          value={local.retentionMax ?? ""}
          onChange={(e) =>
            setLocal((s) => ({ ...s, retentionMax: e.target.value ? Number(e.target.value) : undefined }))
          }
          placeholder="days"
          className="w-28"
          aria-label="Retention max days"
        />
      </div>
    </div>
  );
}