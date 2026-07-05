import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatCard } from "@/components/finance/StatCard";
import { EmptyState } from "@/components/finance/EmptyState";
import { api } from "@/services/api";
import { usePreferences } from "@/context/PreferencesContext";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import jsPDF from "jspdf";

export const Route = createFileRoute("/_app/reports")({
  component: ReportsPage,
  head: () => ({ meta: [{ title: "Reports — Finvue" }] }),
});

function ReportsPage() {
  const { formatCurrency } = usePreferences();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

 // const summary = useQuery({ queryKey: ["dashboard"], queryFn: () => api.getDashboard() });
 const summary = useQuery({
  queryKey: ["reports"],
  queryFn: () => api.getReportSummary(),
});
  const tx = useQuery({
    queryKey: ["transactions", { from, to, pageSize: 50 }],
    queryFn: () => api.getTransactions({ from, to, pageSize: 50 }),
  });
  const analytics = useQuery({ queryKey: ["analytics"], queryFn: () => api.getAnalytics() });

  const handleExportCSV = () => {

  if (!tx.data?.items.length) {
    alert("No transactions to export");
    return;
  }

  const headers = [
    "Date",
    "Type",
    "Category",
    "Amount",
    "Description",
  ];

  // const rows = tx.data.items.map((t) => [
  //   t.date,
  //   t.type,
  //   t.category,
  //   t.amount,
  //   t.description,
  // ]);
  const rows = tx.data.items.map((t: any) =>  [
  t.date,
  t.type,
  t.category,
  t.amount,
  t.description,
]);

  // const csvContent = [
  //   headers.join(","),
  //   ...rows.map((row) => row.join(",")),
  // ].join("\n");
//   const csvContent = [
//   headers.join(","),
//   ...rows.map((row: (string | number)[]) => row.join(",")),
// ].join("\n");
const csvContent = [
  headers.join(","),
  ...rows.map((row: any[]) => row.join(",")),
].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "transactions-report.csv";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

const handleExportPDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Finance Report", 20, 20);

  doc.setFontSize(12);

  doc.text(`Income : ${formatCurrency(summary.data?.income ?? 0)}`, 20, 40);
  doc.text(`Expense : ${formatCurrency(summary.data?.expense ?? 0)}`, 20, 50);
  doc.text(`Balance : ${formatCurrency(summary.data?.balance ?? 0)}`, 20, 60);
  doc.text(`Savings : ${formatCurrency(summary.data?.savings ?? 0)}`, 20, 70);

  doc.save("finance-report.pdf");
};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
          <p className="text-sm text-muted-foreground">
            Generate summary reports for any date range.
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <div className="space-y-1.5">
            <Label htmlFor="from" className="text-xs">From</Label>
            <Input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="to" className="text-xs">To</Label>
            <Input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          {/* <Button variant="outline">
            <Download className="mr-1 h-4 w-4" /> Export CSV
          </Button> */}
          <Button variant="outline" onClick={handleExportCSV}>
  <Download className="mr-1 h-4 w-4" />
  Export CSV
</Button>
          {/* <Button variant="outline">
            <FileText className="mr-1 h-4 w-4" /> Export PDF
          </Button> */}
          <Button variant="outline" onClick={handleExportPDF}>
  <FileText className="mr-1 h-4 w-4" />
  Export PDF
</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Income" value={formatCurrency(summary.data?.income)} loading={summary.isLoading} />
        <StatCard label="Expense" value={formatCurrency(summary.data?.expense)} loading={summary.isLoading} />
        <StatCard label="Net Savings" value={formatCurrency(summary.data?.savings)} loading={summary.isLoading} />
        <StatCard label="Balance" value={formatCurrency(summary.data?.balance)} loading={summary.isLoading} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Spending overview</CardTitle>
        </CardHeader>
        <CardContent className="h-72">
          {analytics.isLoading ? (
            <Skeleton className="h-full w-full" />
          ) : analytics.data?.spendingTrend.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.data.spendingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
                <Bar dataKey="amount" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState title="No report data" description="Add transactions to generate reports." />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Transactions in range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tx.isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell colSpan={4}>
                        <Skeleton className="h-5 w-full" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : tx.data?.items.length ? (
                  tx.data.items.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="text-muted-foreground">{t.date}</TableCell>
                      <TableCell>{t.description}</TableCell>
                      <TableCell>{t.category}</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(Math.abs(t.amount))}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="py-10">
                      <EmptyState title="No transactions" description="Try a different date range." />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
