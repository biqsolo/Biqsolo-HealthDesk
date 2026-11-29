"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ASSIGNABLE_ROLES, ROLE_LABELS } from "@/lib/roles";

type Result = PromiseLike<{ error: { message: string } | null }>;

export default function MemberActions({
  userId,
  role,
  isActive,
  isSelf,
}: {
  userId: string;
  role: string;
  isActive: boolean;
  isSelf: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(fn: () => Result) {
    setError(null);
    setBusy(true);
    const { error } = await fn();
    setBusy(false);
    if (error) return setError(error.message);
    router.refresh();
  }

  if (isSelf) {
    return <p className="text-xs text-gray-500">This is you</p>;
  }

  return (
    <div className="space-y-2">
      <select
        value={role}
        disabled={busy}
        onChange={(e) =>
          run(() =>
            createClient().rpc("change_member_role", {
              p_user: userId,
              p_role: e.target.value,
            })
          )
        }
        className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm"
      >
        {ASSIGNABLE_ROLES.map((r) => (
          <option key={r} value={r}>{ROLE_LABELS[r]}</option>
        ))}
      </select>
      <button
        disabled={busy}
        onClick={() => {
          if (isActive && !window.confirm("Deactivate this staff member? They will lose access.")) {
            return;
          }
          run(() =>
            createClient().rpc("set_member_active", {
              p_user: userId,
              p_active: !isActive,
            })
          );
        }}
        className={`w-full rounded-lg px-3 py-1.5 text-sm border disabled:opacity-60 ${
          isActive ? "border-red-300 text-red-700" : "border-green-400 text-green-700"
        }`}
      >
        {isActive ? "Deactivate" : "Activate"}
      </button>
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function RevokeInvite({ id }: { id: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setError(null);
    setBusy(true);
    const { error } = await createClient().rpc("revoke_invite", { p_id: id });
    setBusy(false);
    if (error) return setError(error.message);
    router.refresh();
  }

  return (
    <div>
      <button
        onClick={onClick}
        disabled={busy}
        className="rounded-lg border border-red-300 text-red-700 px-3 py-1.5 text-sm disabled:opacity-60"
      >
        Cancel invitation
      </button>
      {error && <p role="alert" className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
