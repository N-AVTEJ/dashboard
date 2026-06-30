import type { SettingsSection } from "@/types";

/** Settings sections with initial field values. */
export function getSettingsSections(): SettingsSection[] {
  return [
    {
      id: "profile",
      title: "Profile",
      description: "Your personal account information and preferences.",
      fields: [
        { id: "display-name", label: "Display name", value: "Admin User", type: "text" },
        { id: "email", label: "Email address", value: "admin@ledger.co", type: "email" },
        { id: "timezone", label: "Timezone", value: "Asia/Kolkata (IST)", type: "select", options: ["Asia/Kolkata (IST)", "America/New_York (EST)", "Europe/London (GMT)", "Asia/Tokyo (JST)"] },
      ],
    },
    {
      id: "notifications",
      title: "Notifications",
      description: "Configure how and when you receive alerts.",
      fields: [
        { id: "email-notifs", label: "Email notifications", value: "Enabled", type: "toggle" },
        { id: "order-alerts", label: "Failed order alerts", value: "Enabled", type: "toggle" },
        { id: "weekly-digest", label: "Weekly digest", value: "Disabled", type: "toggle" },
      ],
    },
    {
      id: "security",
      title: "Security",
      description: "Manage your password and authentication methods.",
      fields: [
        { id: "two-factor", label: "Two-factor auth", value: "Enabled", type: "toggle" },
        { id: "session-timeout", label: "Session timeout", value: "30 minutes", type: "select", options: ["15 minutes", "30 minutes", "1 hour", "4 hours"] },
        { id: "last-password", label: "Password last changed", value: "14 days ago", type: "text" },
      ],
    },
    {
      id: "billing",
      title: "Billing",
      description: "Your current plan and payment details.",
      fields: [
        { id: "plan", label: "Current plan", value: "Team Plan — ₹8,999/mo", type: "text" },
        { id: "next-invoice", label: "Next invoice", value: "Jul 01, 2025", type: "text" },
        { id: "payment-method", label: "Payment method", value: "•••• 4242 (Visa)", type: "text" },
      ],
    },
  ];
}
