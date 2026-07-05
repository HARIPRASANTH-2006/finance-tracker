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
import { toast } from "sonner";
import { api } from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import type { SavingsGoal } from "@/types/finance";

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }
interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "create" | "edit";
  goal?: SavingsGoal;
}

export function GoalFormDialog({
  open,
  onOpenChange,
  mode = "create",
  goal,
}: Props)  {
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [current, setCurrent] = useState("");
  const [deadline, setDeadline] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
  if (!open) return;

  if (mode === "edit" && goal) {
    setName(goal.name);
    setTarget(String(goal.targetAmount));
    setCurrent(String(goal.currentAmount));
    setDeadline(goal.deadline);
  } else {
    setName("");
    setTarget("");
    setCurrent("");
    setDeadline("");
  }
}, [open, mode, goal]);
  const queryClient = useQueryClient();
  // const onSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setBusy(true);
  //   try {
  //     await api.createGoal({
  //       name,
  //       targetAmount: Number(target),
  //       currentAmount: Number(current || 0),
  //       deadline,
  //       status: "active",
  //     });
  //     toast.success("Goal created");
  //     onOpenChange(false);
  //   } finally {
  //     setBusy(false);
  //   }
  // };
//   const onSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   setBusy(true);

//   try {

//     await api.createGoal({
//       name,
//       targetAmount: Number(target),
//       currentAmount: Number(current || 0),
//       deadline,
//       status: "active",
//     });

//     await queryClient.invalidateQueries({
//   queryKey: ["goals"],
// });

//     toast.success("Goal created");

//     onOpenChange(false);

//   } catch (err) {

//     toast.error("Could not create goal");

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
      targetAmount: Number(target),
      currentAmount: Number(current || 0),
      deadline,
      status: "active" as const,
    };

    if (mode === "edit" && goal) {

      await api.updateGoal(goal.id, payload);

      toast.success("Goal updated");

    } else {

      await api.createGoal(payload);

      toast.success("Goal created");

    }

    await queryClient.invalidateQueries({
      queryKey: ["goals"],
    });

    onOpenChange(false);

  } catch (err) {

    toast.error("Could not save goal");

  } finally {

    setBusy(false);

  }
};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          {/* <DialogTitle>Create savings goal</DialogTitle> */}
          <DialogTitle>
  {mode === "edit" ? "Edit Goal" : "Create Goal"}
</DialogTitle>
          <DialogDescription>Set a target amount and deadline.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="g-name">Goal name</Label>
            <Input id="g-name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="g-target">Target</Label>
              <Input
                id="g-target"
                type="number"
                min="0"
                step="0.01"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="g-current">Currently saved</Label>
              <Input
                id="g-current"
                type="number"
                min="0"
                step="0.01"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="g-deadline">Deadline</Label>
            <Input
              id="g-deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {/* {busy ? "Saving…" : "Create goal"} */}
              {busy
  ? "Saving..."
  : mode === "edit"
  ? "Save Changes"
  : "Create Goal"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
