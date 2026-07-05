import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Camera, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { CURRENCIES } from "@/utils/categories";
import { api } from "@/services/api";
import { usePreferences } from "@/context/PreferencesContext";

export const Route = createFileRoute("/_app/profile")({
  component: ProfilePage,
  head: () => ({ meta: [{ title: "Profile — Finvue" }] }),
});

function ProfilePage() {
  const navigate = useNavigate();
  const { currency, setCurrency, theme, setTheme } = usePreferences();
  const { data, isLoading } = useQuery({ queryKey: ["profile"], queryFn: () => api.getProfile() });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState("en");
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifPush, setNotifPush] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

  // useEffect(() => {
  //   if (data) {
  //     setName(data.name);
  //     setEmail(data.email);
  //     setLanguage(data.language);
  //   }
  // }, [data]);
  useEffect(() => {
  if (data) {
    setName(data.name);
    setEmail(data.email);
  }
}, [data]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your account information and preferences.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center gap-4 p-6">
            <div className="relative">
              <div className="grid h-24 w-24 place-items-center rounded-full bg-accent text-2xl font-semibold text-accent-foreground">
                {name ? name.charAt(0).toUpperCase() : "U"}
              </div>
              <button className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground shadow">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="text-center">
              <p className="font-semibold">{name || "—"}</p>
              <p className="text-sm text-muted-foreground">{email || "—"}</p>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate({ to: "/login" })}
            >
              <LogOut className="mr-1 h-4 w-4" /> Sign out
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Account information</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={async (e) => {
                e.preventDefault();
                await api.updateProfile({ name, email});
                toast.success("Profile updated");
              }}
            >
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="p-name">Full name</Label>
                <Input
                  id="p-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="p-email">Email</Label>
                <Input
                  id="p-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Theme</Label>
                <Select value={theme} onValueChange={(v) => setTheme(v as "light" | "dark")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">Save changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Change password</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={async (e) => {
  e.preventDefault();

  if (newPassword !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {
    await api.changePassword({
      currentPassword,
      newPassword,
    });

    toast.success("Password updated successfully");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

  } catch (err: any) {
    toast.error(err.message);
  }
}}
            >
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="curr">Current password</Label>
                <Input
  id="curr"
  type="password"
  value={currentPassword}
  onChange={(e) => setCurrentPassword(e.target.value)}
/>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new">New password</Label>
                <Input
  id="new"
  type="password"
  value={newPassword}
  onChange={(e) => setNewPassword(e.target.value)}
/>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="conf">Confirm password</Label>
                <Input
  id="conf"
  type="password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
/>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">Update password</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Email alerts</p>
                <p className="text-xs text-muted-foreground">Summaries and warnings.</p>
              </div>
              <Switch checked={notifEmail} onCheckedChange={setNotifEmail} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Push notifications</p>
                <p className="text-xs text-muted-foreground">Real-time alerts on device.</p>
              </div>
              <Switch checked={notifPush} onCheckedChange={setNotifPush} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
