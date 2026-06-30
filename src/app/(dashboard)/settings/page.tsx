import type { Metadata } from "next";
import { SettingsForm } from "@/components/settings/settings-form";
import { getSettingsSections } from "@/lib/mock/settings";

export const metadata: Metadata = {
  title: "Settings — Ledger",
  description: "Manage your profile, notifications, security, and billing.",
};

/** Settings page — controlled form with editable fields and toggles. */
export default function SettingsPage() {
  const sections = getSettingsSections();

  return <SettingsForm initialSections={sections} />;
}
