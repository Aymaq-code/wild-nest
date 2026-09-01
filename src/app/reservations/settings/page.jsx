import "@/styles/reservations/settings.css";
import SettingsClient from "./SettingsClient";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "My Settings",
  description: "Manage your account preferences and notification settings",
};
export default async function SettingsPage() {
  const session = await auth();

  return <SettingsClient user={session.user} />;
}
