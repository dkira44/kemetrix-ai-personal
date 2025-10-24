import { z } from "zod";

export const ProductSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  vendor: z.string(),
  category: z.enum([
    "Chat",
    "Code Assistant",
    "Search",
    "Image",
    "Video",
    "Audio",
    "Productivity",
    "Agent",
    "Other",
  ]),
  useCases: z.array(z.string()),
  description: z.string(),
  pricingTier: z.enum(["Free", "Pro", "Business", "Enterprise"]),
  website: z.string().url(),
  apiDocs: z.string().url().optional(),
  integrations: z.array(z.string()),
  soc2: z.boolean().default(false),
  iso27001: z.boolean().default(false),
  dataRetentionDays: z.number().nullable(),
  trainsOnCustomerDataByDefault: z.boolean().nullable(),
  regions: z.array(z.string()),
  ssoAvailable: z.boolean().default(false),
  availableToTeams: z.array(z.string()).optional(),
  promptPackAvailable: z.boolean().default(false),
  logoUrl: z.string().optional(),
  tags: z.array(z.string()),
});

export type Product = z.infer<typeof ProductSchema>;
export const ProductsArraySchema = z.array(ProductSchema);

export const SortSchema = z.enum([
  "relevance",
  "popularity",
  "newest",
  "security-first",
]);
export type SortOption = z.infer<typeof SortSchema>;

export const QuerySchema = z.object({
  q: z.string().trim().optional(),
  category: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (Array.isArray(v) ? v : v ? v.split(",") : undefined)),
  useCase: z.string().trim().optional(),
  soc2: z.coerce.boolean().optional(),
  noTraining: z.coerce.boolean().optional(),
  retentionMax: z.coerce.number().optional(),
  sso: z.coerce.boolean().optional(),
  promptPack: z.coerce.boolean().optional(),
  sort: SortSchema.default("relevance"),
});
export type ProductQuery = z.infer<typeof QuerySchema>;

export const ALL_CATEGORIES: Array<Product["category"]> = [
  "Chat",
  "Code Assistant",
  "Search",
  "Image",
  "Video",
  "Audio",
  "Productivity",
  "Agent",
  "Other",
];