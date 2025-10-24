### Kemetrix AI (MVP)

Marketplace catalog of AI tools with search, filters, and rich detail pages.

#### Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 4 + lightweight shadcn-style UI
- Zod for validation, JSON data seed
- Vitest test stubs

#### Getting started
```bash
pnpm i
pnpm dev
```

#### Production
```bash
pnpm build && pnpm start
```

#### Tests
```bash
pnpm test
```

#### Deployment (Vercel)
1. Push repo to GitHub
2. Import into Vercel and deploy (no env vars needed)

#### Add more products
Edit `data/products.json`. Validate items against `lib/types.ts` `ProductSchema`.
