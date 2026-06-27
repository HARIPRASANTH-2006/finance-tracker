import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  loading?: boolean;
  className?: string;
}

export function StatCard({ label, value, hint, icon, trend, loading, className }: StatCardProps) {
  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </p>
            {loading ? (
              <Skeleton className="h-7 w-28" />
            ) : (
              <p className="text-2xl font-semibold tracking-tight text-foreground">{value}</p>
            )}
            {hint && !loading && (
              <p
                className={cn(
                  "text-xs",
                  trend === "up" && "text-success",
                  trend === "down" && "text-destructive",
                  (!trend || trend === "neutral") && "text-muted-foreground",
                )}
              >
                {hint}
              </p>
            )}
          </div>
          {icon && (
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
