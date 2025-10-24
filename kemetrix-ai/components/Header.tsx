import Link from "next/link";
import type { Route } from "next";

export function Header() {
  return (
    <header className="relative border-b bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:20px_20px]" />
      <div className="relative mx-auto max-w-7xl px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href={"/" as Route} className="font-semibold tracking-tight">
            Kemetrix AI (MVP)
          </Link>
          <p className="text-sm text-neutral-600 hidden sm:block">Find the right AI tool—fast.</p>
        </div>
      </div>
    </header>
  );
}