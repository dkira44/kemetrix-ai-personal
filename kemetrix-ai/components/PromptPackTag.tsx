import { Badge } from "@/components/ui/badge";

export function PromptPackTag({ available }: { available: boolean }) {
  if (!available) return null;
  return <Badge className="border-blue-200 bg-blue-50 text-blue-800">Prompt pack</Badge>;
}