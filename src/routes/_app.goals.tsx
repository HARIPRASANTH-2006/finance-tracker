import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/finance/EmptyState";
import { GoalFormDialog } from "@/components/finance/GoalFormDialog";
import { api } from "@/services/api";
import { usePreferences } from "@/context/PreferencesContext";

export const Route = createFileRoute("/_app/goals")({
  component: GoalsPage,
  head: () => ({ meta: [{ title: "Savings Goals — Finvue" }] }),
});

function GoalsPage() {
  const { formatCurrency } = usePreferences();
  const [open, setOpen] = useState(false);
  const goals = useQuery({ queryKey: ["goals"], queryFn: () => api.getGoals() });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Savings goals</h1>
          <p className="text-sm text-muted-foreground">
            Set targets and watch your savings grow toward them.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-1 h-4 w-4" /> New goal
        </Button>
      </div>

      {goals.isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      ) : goals.data && goals.data.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {goals.data.map((g) => {
            const pct = g.targetAmount
              ? Math.min(100, (g.currentAmount / g.targetAmount) * 100)
              : 0;
            return (
              <Card key={g.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-semibold">{g.name}</p>
                    <Badge variant={g.status === "completed" ? "default" : "secondary"}>
                      {g.status}
                    </Badge>
                  </div>
                  <Progress value={pct} />
                  <div className="text-sm">
                    <span className="font-medium">{formatCurrency(g.currentAmount)}</span>
                    <span className="text-muted-foreground">
                      {" "}
                      of {formatCurrency(g.targetAmount)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Deadline: {g.deadline}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Target className="h-5 w-5" />}
          title="No goals yet"
          description="Set a savings goal to start working toward something specific."
          action={<Button onClick={() => setOpen(true)}>Create goal</Button>}
        />
      )}

      <GoalFormDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
