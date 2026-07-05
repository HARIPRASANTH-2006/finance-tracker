import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/finance/EmptyState";
import { api } from "@/services/api";

export const Route = createFileRoute("/_app/analytics")({
  component: AnalyticsPage,
  head: () => ({ meta: [{ title: "Analytics — BudgetWise" }] }),
});

const palette = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

function ChartShell({
  title,
  loading,
  empty,
  children,
}: {
  title: string;
  loading: boolean;
  empty: boolean;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="h-72">
        {loading ? (
          <Skeleton className="h-full w-full" />
        ) : empty ? (
          <EmptyState title="No data yet" description="Your insights will appear once you log activity." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">{children as React.ReactElement}</ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

function AnalyticsPage() {
  const q = useQuery({ queryKey: ["analytics"], queryFn: () => api.getAnalytics() });
  const d = q.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Visualize income, spending, and savings patterns over time.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartShell
          title="Income vs Expense"
          loading={q.isLoading}
          empty={!d?.incomeVsExpense.length}
        >
          <BarChart data={d?.incomeVsExpense ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis stroke="var(--muted-foreground)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
            <Legend />
            <Bar dataKey="income" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" fill="var(--chart-4)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartShell>

        <ChartShell
          title="Monthly spending trend"
          loading={q.isLoading}
          empty={!d?.spendingTrend.length}
        >
          <LineChart data={d?.spendingTrend ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis stroke="var(--muted-foreground)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
            <Line type="monotone" dataKey="amount" stroke="var(--chart-2)" strokeWidth={2} />
          </LineChart>
        </ChartShell>

        <ChartShell
          title="Expense by category"
          loading={q.isLoading}
          empty={!d?.expenseByCategory.length}
        >
          <PieChart>
            <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
            <Pie
              data={d?.expenseByCategory ?? []}
              dataKey="amount"
              nameKey="category"
              innerRadius={50}
              outerRadius={90}
            >
              {(d?.expenseByCategory ?? []).map((_, i) => (
                <Cell key={i} fill={palette[i % palette.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ChartShell>

        <ChartShell title="Savings trend" loading={q.isLoading} empty={!d?.savingsTrend.length}>
          <LineChart data={d?.savingsTrend ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis stroke="var(--muted-foreground)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
            <Line type="monotone" dataKey="amount" stroke="var(--chart-1)" strokeWidth={2} />
          </LineChart>
        </ChartShell>

        <ChartShell
          title="Budget utilization"
          loading={q.isLoading}
          empty={!d?.budgetUtilization.length}
        >
          <BarChart data={d?.budgetUtilization ?? []} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis dataKey="name" type="category" stroke="var(--muted-foreground)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
            <Bar dataKey="used" fill="var(--chart-3)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartShell>

        <ChartShell
          title="Top spending categories"
          loading={q.isLoading}
          empty={!d?.topCategories.length}
        >
          <BarChart data={d?.topCategories ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="category" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis stroke="var(--muted-foreground)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
            <Bar dataKey="amount" fill="var(--chart-5)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartShell>
      </div>
    </div>
  );
}
