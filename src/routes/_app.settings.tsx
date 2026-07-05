import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/finance/ConfirmDialog";
import { toast } from "sonner";
import { CURRENCIES } from "@/utils/categories";
import { usePreferences } from "@/context/PreferencesContext";
import { api } from "@/services/api";
import { useNavigate } from "@tanstack/react-router";
export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Settings — Finvue" }] }),
});

const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Kolkata",
  "Asia/Tokyo",
];

function SettingsPage() {
  const { theme, setTheme, currency, setCurrency } = usePreferences();
  const navigate = useNavigate();
  const [timezone, setTimezone] = useState("UTC");
  const [marketing, setMarketing] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">App-wide preferences and account controls.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Appearance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Row label="Theme">
              <Select value={theme} onValueChange={(v) => setTheme(v as "light" | "dark")}>
                <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </Row>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Region</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Row label="Currency">
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Row>
            <Row label="Timezone">
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TIMEZONES.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Row>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Row label="Product updates">
              <Switch checked={marketing} onCheckedChange={setMarketing} />
            </Row>
            <Row label="Weekly summary">
              <Switch defaultChecked />
            </Row>
            <Row label="Budget alerts">
              <Switch defaultChecked />
            </Row>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Row label="Share anonymous analytics">
              <Switch checked={analytics} onCheckedChange={setAnalytics} />
            </Row>
            <Row label="Personalized recommendations">
              <Switch defaultChecked />
            </Row>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-destructive/40">
          <CardHeader>
            <CardTitle className="text-base text-destructive">Danger zone</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Delete account</p>
              <p className="text-sm text-muted-foreground">
                This permanently removes your account and all data.
              </p>
            </div>
            <Button variant="destructive" onClick={() => setConfirmDelete(true)}>
              Delete account
            </Button>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete your account?"
        description="This action is permanent and cannot be undone."
        confirmLabel="Yes, delete"
        destructive
        onConfirm={async () => {
  try {

    await api.deleteAccount();

    localStorage.removeItem("token");

    toast.success("Account deleted successfully");

    setConfirmDelete(false);

    navigate({ to: "/login" });

  } catch (err: any) {

    toast.error(err.message);

  }
}}
      />
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label className="text-sm">{label}</Label>
      {children}
    </div>
  );
}
