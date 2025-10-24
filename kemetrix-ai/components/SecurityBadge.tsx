import { Badge } from "@/components/ui/badge";

export function SecurityBadge({
  soc2,
  retention,
  trainingDefault,
}: {
  soc2: boolean;
  retention: number | null;
  trainingDefault: boolean | null;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge className={soc2 ? "border-green-200 bg-green-50 text-green-800" : "border-neutral-200 bg-neutral-50"}>
        SOC2 {soc2 ? "✓" : "✗"}
      </Badge>
      <Badge className="border-neutral-200 bg-neutral-50 text-neutral-700">
        Retention {retention === null ? "N/A" : `${retention}d`}
      </Badge>
      <Badge className={
        trainingDefault === false
          ? "border-green-200 bg-green-50 text-green-800"
          : trainingDefault === true
          ? "border-amber-200 bg-amber-50 text-amber-800"
          : "border-neutral-200 bg-neutral-50 text-neutral-700"
      }>
        Training: {trainingDefault === false ? "Off by default" : trainingDefault === true ? "On by default" : "Unknown"}
      </Badge>
    </div>
  );
}