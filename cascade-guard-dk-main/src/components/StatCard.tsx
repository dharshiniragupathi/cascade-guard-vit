import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
}

export function StatCard({ title, value, trend, trendUp, icon: Icon, iconColor = "text-primary", iconBg = "bg-primary/10" }: StatCardProps) {
  return (
    <Card className="p-4 flex items-start gap-4">
      <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", iconBg)}>
        <Icon className={cn("h-5 w-5", iconColor)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground mb-1">{title}</p>
        <p className="text-2xl font-bold leading-none">{typeof value === 'number' ? value.toLocaleString() : value}</p>
        {trend && (
          <p className={cn("text-xs mt-1", trendUp === false ? "text-success" : trendUp ? "text-destructive" : "text-muted-foreground")}>
            {trend}
          </p>
        )}
      </div>
    </Card>
  );
}
