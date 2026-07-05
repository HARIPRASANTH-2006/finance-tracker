import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowDownRight, ArrowUpRight, PiggyBank, Wallet, Plus } from "lucide-react";
import { StatCard } from "@/components/finance/StatCard";
import { EmptyState } from "@/components/finance/EmptyState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/services/api";
import { usePreferences } from "@/context/PreferencesContext";

export const Route = createFileRoute("/_app/dashboard")({
  component: DashboardPage,
  head: () => ({ meta: [{ title: "Dashboard — BudgetWise" }] }),
});

function DashboardPage() {
  const { formatCurrency } = usePreferences();
  const summary = useQuery({ queryKey: ["dashboard"], queryFn: () => api.getDashboard() });
  const recent = useQuery({
    queryKey: ["dashboard", "recent"],
    queryFn: () => api.getRecentTransactions(),
  });
  const budgets = useQuery({ queryKey: ["budgets"], queryFn: () => api.getBudgets() });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            An overview of your money this month.
          </p>
        </div>
        <Button asChild>
          <Link to="/transactions">
            <Plus className="mr-1 h-4 w-4" /> Add transaction
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Current Balance"
          value={formatCurrency(summary.data?.currentBalance)}
          icon={<Wallet className="h-5 w-5" />}
          loading={summary.isLoading}
          hint="Across all accounts"
        />
        <StatCard
          label="Total Income"
          value={formatCurrency(summary.data?.totalIncome)}
          icon={<ArrowUpRight className="h-5 w-5" />}
          loading={summary.isLoading}
          trend="up"
          hint="This period"
        />
        <StatCard
          label="Total Expense"
          value={formatCurrency(summary.data?.totalExpense)}
          icon={<ArrowDownRight className="h-5 w-5" />}
          loading={summary.isLoading}
          trend="down"
          hint="This period"
        />
        <StatCard
          label="Savings"
          value={formatCurrency(summary.data?.savings)}
          icon={<PiggyBank className="h-5 w-5" />}
          loading={summary.isLoading}
          hint="Income − Expense"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent transactions</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/transactions">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recent.isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : recent.data && recent.data.length > 0 ? (
              <ul className="divide-y divide-border">
                {recent.data.map((t) => (
                  <li key={t.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-medium">{t.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.category} • {t.date}
                      </p>
                    </div>
                    <span
                      className={
                        t.type === "income" ? "text-success" : "text-destructive"
                      }
                    >
                      {t.type === "income" ? "+" : "−"}
                      {formatCurrency(Math.abs(t.amount))}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="No transactions yet"
                description="Once you add a transaction it'll show up here."
                action={
                  <Button asChild size="sm">
                    <Link to="/transactions">Add transaction</Link>
                  </Button>
                }
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Monthly summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {summary.isLoading ? (
              <>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </>
            ) : summary.data ? (
              <div className="space-y-3 text-sm">
                <Row label="Income" value={formatCurrency(summary.data.totalIncome)} />
                <Row label="Expense" value={formatCurrency(summary.data.totalExpense)} />
                <Row label="Savings" value={formatCurrency(summary.data.savings)} />
              </div>
            ) : (
              <EmptyState
                title="No summary yet"
                description="Your monthly numbers will appear here."
              />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Budget progress</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/budgets">Manage budgets</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {budgets.isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : budgets.data && budgets.data.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {budgets.data.map((b) => {
                const pct = b.amount ? Math.min(100, (b.spent / b.amount) * 100) : 0;
                return (
                  <div key={b.id} className="rounded-lg border border-border p-4">
                    <div className="flex items-baseline justify-between">
                      <p className="text-sm font-medium">{b.name}</p>
                      <span className="text-xs text-muted-foreground">{Math.round(pct)}%</span>
                    </div>
                    <Progress value={pct} className="mt-2" />
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatCurrency(b.spent)} of {formatCurrency(b.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="No budgets set"
              description="Create a budget to track your spending against a limit."
              action={
                <Button asChild size="sm">
                  <Link to="/budgets">Create budget</Link>
                </Button>
              }
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}
