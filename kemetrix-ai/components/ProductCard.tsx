import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PromptPackTag } from "@/components/PromptPackTag";
import { SecurityBadge } from "@/components/SecurityBadge";
import { AccessBanner } from "@/components/AccessBanner";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>
              {product.name} · <span className="text-neutral-600 font-normal">{product.vendor}</span>
            </CardTitle>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <Badge className="border-neutral-200 bg-neutral-50">{product.category}</Badge>
              <Badge className="border-neutral-200 bg-neutral-50">{product.pricingTier}</Badge>
              <Badge className="border-neutral-200 bg-neutral-50">{product.ssoAvailable ? "SSO" : "No SSO"}</Badge>
              <PromptPackTag available={product.promptPackAvailable} />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-700 line-clamp-3">{product.description}</p>
        <div className="mt-3">
          <AccessBanner ssoAvailable={product.ssoAvailable} teams={product.availableToTeams} />
        </div>
        <div className="mt-3">
          <SecurityBadge
            soc2={product.soc2}
            retention={product.dataRetentionDays}
            trainingDefault={product.trainsOnCustomerDataByDefault}
          />
        </div>
        <div className="mt-4">
          <Link href={`/product/${product.slug}`}>
            <Button size="sm">View details</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}