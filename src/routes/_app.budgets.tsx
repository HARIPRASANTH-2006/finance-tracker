import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, PiggyBank } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/finance/EmptyState";
import { BudgetFormDialog } from "@/components/finance/BudgetFormDialog";
import { api } from "@/services/api";
import { usePreferences } from "@/context/PreferencesContext";

export const Route = createFileRoute("/_app/budgets")({
  component: BudgetsPage,
  head: () => ({ meta: [{ title: "Budgets — Finvue" }] }),
});

function BudgetsPage() {
  const { formatCurrency } = usePreferences();
  const [open, setOpen] = useState(false);
  const budgets = useQuery({ queryKey: ["budgets"], queryFn: () => api.getBudgets() });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Budgets</h1>
          <p className="text-sm text-muted-foreground">
            Set spending limits per category and track your progress.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-1 h-4 w-4" /> New budget
        </Button>
      </div>

      {budgets.isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full" />
          ))}
        </div>
      ) : budgets.data && budgets.data.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {budgets.data.map((b) => {
            const pct = b.amount ? Math.min(100, (b.spent / b.amount) * 100) : 0;
            return (
              <Card key={b.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold">{b.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {b.category} • {b.period}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">{Math.round(pct)}%</span>
                  </div>
                  <Progress value={pct} />
                  <p className="text-sm">
                    <span className="font-medium">{formatCurrency(b.spent)}</span>
                    <span className="text-muted-foreground"> of {formatCurrency(b.amount)}</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<PiggyBank className="h-5 w-5" />}
          title="No budgets yet"
          description="Create your first budget to keep spending on track."
          action={<Button onClick={() => setOpen(true)}>Create budget</Button>}
        />
      )}

      <BudgetFormDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
