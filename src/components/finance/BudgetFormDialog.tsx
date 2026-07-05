import { useState,useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { EXPENSE_CATEGORIES } from "@/utils/categories";
import { api } from "@/services/api";

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }
import type { Budget } from "@/types/finance";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "create" | "edit";
  budget?: Budget;
}


// export function BudgetFormDialog({ open, onOpenChange }: Props) 
export function BudgetFormDialog({
  open,
  onOpenChange,
  mode = "create",
  budget,
}: Props){
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [period, setPeriod] = useState<"weekly" | "monthly" | "yearly">("monthly");
  const [startDate, setStartDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
  if (!open) return;

  if (mode === "edit" && budget) {
    setName(budget.name);
    setCategory(budget.category);
    setAmount(String(budget.amount));
    setPeriod(budget.period);
    setStartDate(budget.startDate);
    setEndDate(budget.endDate ?? "");
  } else {
    setName("");
    setCategory("");
    setAmount("");
    setPeriod("monthly");
    setStartDate(new Date().toISOString().slice(0, 10));
    setEndDate("");
  }
}, [open, mode, budget]);

  // const onSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setBusy(true);
  //   try {
  //     await api.createBudget({
  //       name,
  //       category,
  //       amount: Number(amount),
  //       period,
  //       startDate,
  //       endDate,
  //     });
  //     toast.success("Budget created");
  //     onOpenChange(false);
  //   } finally {
  //     setBusy(false);
  //   }
  // };
const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setBusy(true);

  try {
    const payload = {
      name,
      category,
      amount: Number(amount),
      period,
      startDate,
      endDate,
    };

    if (mode === "edit" && budget) {
      await api.updateBudget(budget.id, payload);
      toast.success("Budget updated");
    } else {
      await api.createBudget(payload);
      toast.success("Budget created");
    }

    onOpenChange(false);

  } catch (err) {

    toast.error("Could not save budget");

  } finally {

    setBusy(false);

  }
};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>  {mode === "edit" ? "Edit Budget" : "Create Budget"}</DialogTitle>
          <DialogDescription>Set a spending limit for a category.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {EXPENSE_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="amount">Limit</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label>Period</Label>
              <Select value={period} onValueChange={(v) => setPeriod(v as typeof period)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="start">Start date</Label>
              <Input
                id="start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="end">End date</Label>
              <Input
                id="end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
             {busy
    ? "Saving..."
    : mode === "edit"
    ? "Save Changes"
    : "Create Budget"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
