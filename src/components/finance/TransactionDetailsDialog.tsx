import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { usePreferences } from "@/context/PreferencesContext";
import type { Transaction } from "@/types/finance";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction?: Transaction;
}

export function TransactionDetailsDialog({ open, onOpenChange, transaction }: Props) {
  const { formatCurrency } = usePreferences();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Transaction details</DialogTitle>
          <DialogDescription>Full information for this entry.</DialogDescription>
        </DialogHeader>
        {transaction && (
          <dl className="grid grid-cols-3 gap-3 text-sm">
            <Row label="Description" value={transaction.description} />
            <Row
              label="Type"
              value={
                <Badge variant={transaction.type === "income" ? "default" : "secondary"}>
                  {transaction.type}
                </Badge>
              }
            />
            <Row label="Amount" value={formatCurrency(Math.abs(transaction.amount))} />
            <Row label="Category" value={transaction.category} />
            <Row label="Date" value={transaction.date} />
            <Row
              label="Method"
              value={<span className="capitalize">{transaction.paymentMethod.replace("_", " ")}</span>}
            />
            {transaction.notes && <Row label="Notes" value={transaction.notes} />}
          </dl>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <>
      <dt className="col-span-1 text-muted-foreground">{label}</dt>
      <dd className="col-span-2 text-foreground">{value}</dd>
    </>
  );
}
