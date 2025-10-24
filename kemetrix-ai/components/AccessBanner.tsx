import { Badge } from "@/components/ui/badge";

export function AccessBanner({ ssoAvailable, teams }: { ssoAvailable: boolean; teams?: string[] }) {
  if (ssoAvailable) {
    return (
      <div className="flex flex-wrap gap-2 text-sm">
        <Badge className="border-green-200 bg-green-50 text-green-800">Available via SSO</Badge>
        {teams && teams.length > 0 ? (
          <span className="text-neutral-600">Available to: {teams.join(", ")}</span>
        ) : null}
      </div>
    );
  }
  return <span className="text-sm text-neutral-600">Not enabled—ask your admin</span>;
}