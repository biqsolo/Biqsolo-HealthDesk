import { getCurrentMember } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { ROLE_LABELS } from "@/lib/roles";

export default async function DashboardPage() {
  const { facility, role, fullName } = await getCurrentMember();
  const supabase = await createClient();

  const { data: sub } = await supabase
    .from("subscriptions")
    .select("status, plan, trial_ends_at")
    .eq("facility_id", facility.id)
    .maybeSingle();

  const daysLeft = sub?.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(sub.trial_ends_at).getTime() - Date.now()) / 86400000))
    : null;

  const cards = [
    { label: "Facility", value: facility.name },
    { label: "Your role", value: ROLE_LABELS[role] ?? role },
    {
      label: "Subscription",
      value: sub?.status === "trialing" ? `Free trial: ${daysLeft} days left` : sub?.status ?? "Unknown",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {fullName}</h1>
        <p className="text-gray-600 text-sm">Your facility dashboard</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border-l-4 border-gold p-4 shadow-sm">
            <p className="text-xs uppercase tracking-wide text-gray-500">{c.label}</p>
            <p className="text-lg font-semibold mt-1">{c.value}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-500">
        Patients, appointments and other modules arrive in the next phases.
      </p>
    </div>
  );
}
