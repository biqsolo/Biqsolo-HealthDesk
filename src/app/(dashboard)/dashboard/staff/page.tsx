import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { ROLE_LABELS } from "@/lib/roles";
import InviteForm from "./InviteForm";
import MemberActions, { RevokeInvite } from "./MemberActions";

export default async function StaffPage() {
  const { user, permissions } = await getCurrentMember();

  // Only users with staff.manage permission may see this page
  if (!permissions.includes("staff.manage")) redirect("/dashboard");

  const supabase = await createClient();

  const { data: staff, error: staffError } = await supabase.rpc("list_staff");

  const { data: invites } = await supabase
    .from("staff_invites")
    .select("id, email, role, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Staff</h1>
        <p className="text-sm text-gray-600">
          Invite team members, change their roles, and activate or deactivate access.
        </p>
      </div>

      <InviteForm />

      {staffError && (
        <p role="alert" className="text-sm text-red-600">
          Could not load staff: {staffError.message}
        </p>
      )}

      <section className="space-y-3">
        <h2 className="font-semibold">Team members ({staff?.length ?? 0})</h2>
        {(staff ?? []).map((s: {
          user_id: string;
          full_name: string | null;
          email: string;
          role: string;
          department: string | null;
          is_active: boolean;
        }) => (
          <div key={s.user_id} className="bg-white rounded-xl shadow-sm p-4 grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-1 min-w-0">
              <p className="font-semibold truncate">{s.full_name || "No name yet"}</p>
              <p className="text-sm text-gray-600 truncate">{s.email}</p>
            </div>
            <div className="text-sm">
              <p>{ROLE_LABELS[s.role] ?? s.role}</p>
              {s.department && <p className="text-gray-500">{s.department}</p>}
              <p className={s.is_active ? "text-green-700" : "text-red-700"}>
                {s.is_active ? "Active" : "Inactive"}
              </p>
            </div>
            <div>
              <MemberActions
                userId={s.user_id}
                role={s.role}
                isActive={s.is_active}
                isSelf={s.user_id === user.id}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">Pending invitations ({invites?.length ?? 0})</h2>
        {(invites ?? []).length === 0 && (
          <p className="text-sm text-gray-500">No pending invitations.</p>
        )}
        {(invites ?? []).map((inv) => (
          <div key={inv.id} className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium truncate">{inv.email}</p>
              <p className="text-sm text-gray-600">{ROLE_LABELS[inv.role] ?? inv.role}</p>
            </div>
            <RevokeInvite id={inv.id} />
          </div>
        ))}
      </section>
    </div>
  );
}
