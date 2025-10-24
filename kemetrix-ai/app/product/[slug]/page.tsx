import { notFound } from "next/navigation";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SecurityBadge } from "@/components/SecurityBadge";
import { AccessBanner } from "@/components/AccessBanner";
import { Button } from "@/components/ui/button";
import { getProductBySlug } from "@/lib/data";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return notFound();

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-2xl font-semibold">
                {product.name} · <span className="text-neutral-600 font-normal">{product.vendor}</span>
              </h1>
              <div className="mt-2 text-sm text-neutral-600">Category: {product.category}</div>
            </div>

            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="security">Security & Compliance</TabsTrigger>
                <TabsTrigger value="access">Access</TabsTrigger>
                <TabsTrigger value="prompts">Prompt Packs</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <Card>
                  <CardHeader>
                    <CardTitle>Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-700">{product.description}</p>
                    <div className="mt-4">
                      <div className="text-sm font-medium">Use cases</div>
                      <ul className="list-disc pl-5 text-sm text-neutral-700">
                        {product.useCases.map((u) => (
                          <li key={u}>{u}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-medium">Integrations</div>
                      <div className="text-sm text-neutral-700">{product.integrations.join(", ") || "None"}</div>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <Link className="underline" href={product.website as unknown as any} target="_blank" rel="noreferrer">
                        Website
                      </Link>
                      {product.apiDocs ? (
                        <Link className="underline" href={product.apiDocs as unknown as any} target="_blank" rel="noreferrer">
                          API Docs
                        </Link>
                      ) : null}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>Security & Compliance</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <SecurityBadge
                      soc2={product.soc2}
                      retention={product.dataRetentionDays}
                      trainingDefault={product.trainsOnCustomerDataByDefault}
                    />
                    <div className="text-sm text-neutral-700">ISO27001: {product.iso27001 ? "Yes" : "No"}</div>
                    <div className="text-sm text-neutral-700">Regions: {product.regions.join(", ") || "Not disclosed"}</div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="access">
                <Card>
                  <CardHeader>
                    <CardTitle>Access</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <AccessBanner ssoAvailable={product.ssoAvailable} teams={product.availableToTeams} />
                    <Button disabled>Request Access</Button>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="prompts">
                <Card>
                  <CardHeader>
                    <CardTitle>Prompt Packs</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {product.promptPackAvailable ? (
                      <div className="space-y-2">
                        {[
                          "Summarize the following ticket and propose 3 next actions:",
                          "Draft a customer-ready update using the context below:",
                          "Extract PII and redact before sharing:",
                        ].map((p, i) => (
                          <div key={i} className="rounded-md border bg-neutral-50 p-3 text-sm">
                            <div className="mb-2 font-medium">Sample {i + 1}</div>
                            <pre className="whitespace-pre-wrap">{p}</pre>
                            <button
                              className="mt-2 text-xs underline"
                              onClick={() => navigator.clipboard.writeText(p)}
                            >
                              Copy to clipboard
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-neutral-700">
                        Coming soon—request a pack
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          <aside className="lg:col-span-1">
            <div className="sticky top-8">
              <Card>
                <CardHeader>
                  <CardTitle>Decision facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-neutral-700">
                  <div>Category: {product.category}</div>
                  <div>SSO: {product.ssoAvailable ? "Yes" : "No"}</div>
                  <div>Prompt pack: {product.promptPackAvailable ? "Yes" : "No"}</div>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}