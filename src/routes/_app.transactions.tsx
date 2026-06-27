import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Plus,
  Search,
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/finance/EmptyState";
import { TransactionFormDialog } from "@/components/finance/TransactionFormDialog";
import { ConfirmDialog } from "@/components/finance/ConfirmDialog";
import { TransactionDetailsDialog } from "@/components/finance/TransactionDetailsDialog";
import { Badge } from "@/components/ui/badge";
import { api } from "@/services/api";
import { usePreferences } from "@/context/PreferencesContext";
import type { Transaction } from "@/types/finance";

export const Route = createFileRoute("/_app/transactions")({
  component: TransactionsPage,
  head: () => ({ meta: [{ title: "Transactions — Finvue" }] }),
});

function TransactionsPage() {
  const { formatCurrency } = usePreferences();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string>("all");

  const [createOpen, setCreateOpen] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | null>(null);
  const [deleteTx, setDeleteTx] = useState<Transaction | null>(null);
  const [detailsTx, setDetailsTx] = useState<Transaction | null>(null);

  const query = useQuery({
    queryKey: ["transactions", { page, pageSize, search, type }],
    queryFn: () =>
      api.getTransactions({
        page,
        pageSize,
        search,
        type: type === "all" ? undefined : type,
      }),
  });

  const totalPages = useMemo(() => {
    const t = query.data?.total ?? 0;
    return Math.max(1, Math.ceil(t / pageSize));
  }, [query.data?.total, pageSize]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
          <p className="text-sm text-muted-foreground">
            All your income and expense activity in one place.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-1 h-4 w-4" /> Add transaction
        </Button>
      </div>

      <Card>
        <CardContent className="space-y-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-56 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search description, category…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="pl-9"
              />
            </div>
            <Select
              value={type}
              onValueChange={(v) => {
                setType(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" title="More filters">
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          <div className="overflow-hidden rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-24" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {query.isLoading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell colSpan={6}>
                        <Skeleton className="h-6 w-full" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : query.data && query.data.items.length > 0 ? (
                  query.data.items.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell>
                        <button
                          className="text-left font-medium hover:underline"
                          onClick={() => setDetailsTx(t)}
                        >
                          {t.description}
                        </button>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{t.category}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{t.date}</TableCell>
                      <TableCell className="capitalize text-muted-foreground">
                        {t.paymentMethod.replace("_", " ")}
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={
                            t.type === "income"
                              ? "inline-flex items-center gap-1 font-medium text-success"
                              : "inline-flex items-center gap-1 font-medium text-destructive"
                          }
                        >
                          {t.type === "income" ? (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowDownRight className="h-3.5 w-3.5" />
                          )}
                          {formatCurrency(Math.abs(t.amount))}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button size="sm" variant="ghost" onClick={() => setEditTx(t)}>
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive"
                            onClick={() => setDeleteTx(t)}
                          >
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12">
                      <EmptyState
                        title="No transactions found"
                        description="Try adjusting your filters or add your first transaction."
                        action={
                          <Button size="sm" onClick={() => setCreateOpen(true)}>
                            Add transaction
                          </Button>
                        }
                      />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-1">
              <Button
                variant="outline"
                size="icon"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <TransactionFormDialog open={createOpen} onOpenChange={setCreateOpen} mode="create" />
      <TransactionFormDialog
        open={!!editTx}
        onOpenChange={(o) => !o && setEditTx(null)}
        mode="edit"
        transaction={editTx ?? undefined}
      />
      <ConfirmDialog
        open={!!deleteTx}
        onOpenChange={(o) => !o && setDeleteTx(null)}
        title="Delete transaction?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        destructive
        onConfirm={async () => {
          if (deleteTx) await api.deleteTransaction(deleteTx.id);
          setDeleteTx(null);
        }}
      />
      <TransactionDetailsDialog
        open={!!detailsTx}
        onOpenChange={(o) => !o && setDetailsTx(null)}
        transaction={detailsTx ?? undefined}
      />
    </div>
  );
}
