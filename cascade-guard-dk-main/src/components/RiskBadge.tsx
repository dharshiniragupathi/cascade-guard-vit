import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RiskBadgeProps {
  level: string;
  className?: string;
}

const variants: Record<string, string> = {
  Critical: "bg-destructive/10 text-destructive border-destructive/20",
  High: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  Medium: "bg-warning/10 text-yellow-700 border-warning/20",
  Low: "bg-success/10 text-success border-success/20",
  Blocked: "bg-destructive/10 text-destructive border-destructive/20",
  Flagged: "bg-warning/10 text-yellow-700 border-warning/20",
  Cleared: "bg-success/10 text-success border-success/20",
  "Under Review": "bg-info/10 text-info border-info/20",
  Normal: "bg-success/10 text-success border-success/20",
  Suspicious: "bg-warning/10 text-yellow-700 border-warning/20",
  Anomalous: "bg-destructive/10 text-destructive border-destructive/20",
  Marginal: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  "Duplicate Found": "bg-destructive/10 text-destructive border-destructive/20",
  Unique: "bg-success/10 text-success border-success/20",
  Suspected: "bg-warning/10 text-yellow-700 border-warning/20",
  Linear: "bg-success/10 text-success border-success/20",
  Circular: "bg-destructive/10 text-destructive border-destructive/20",
  Branched: "bg-info/10 text-info border-info/20",
  "On Time": "bg-success/10 text-success border-success/20",
  Overdue: "bg-warning/10 text-yellow-700 border-warning/20",
  Defaulted: "bg-destructive/10 text-destructive border-destructive/20",
  Delayed: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  Delivered: "bg-success/10 text-success border-success/20",
  "Not Confirmed": "bg-destructive/10 text-destructive border-destructive/20",
};

export function RiskBadge({ level, className }: RiskBadgeProps) {
  return (
    <Badge variant="outline" className={cn("text-[11px] font-medium", variants[level] || "", className)}>
      {level}
    </Badge>
  );
}
