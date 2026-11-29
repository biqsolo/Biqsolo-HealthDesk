"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ASSIGNABLE_ROLES, ROLE_LABELS } from "@/lib/roles";

const input =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-gold";

export default function InviteForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("receptionist");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.rpc("invite_staff", {
      p_email: email,
      p_role: role,
      p_department: department,
    });
    setLoading(false);
    if (error) return setError(error.message);
    setSuccess(
      `Invitation saved. Ask ${email.trim()} to create an account with this exact email.`
    );
    setEmail("");
    setDepartment("");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="bg-white rounded-xl shadow-sm p-4 space-y-3">
      <h2 className="font-semibold">Invite a team member</h2>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="inv-email">Email</label>
        <input id="inv-email" type="email" required className={input}
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="inv-role">Role</label>
        <select id="inv-role" className={input} value={role}
          onChange={(e) => setRole(e.target.value)}>
          {ASSIGNABLE_ROLES.map((r) => (
            <option key={r} value={r}>{ROLE_LABELS[r]}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="inv-dept">Department (optional)</label>
        <input id="inv-dept" className={input} value={department}
          onChange={(e) => setDepartment(e.target.value)} />
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-700">{success}</p>}
      <button type="submit" disabled={loading}
        className="w-full rounded-lg bg-ink text-gold font-semibold py-2.5 disabled:opacity-60">
        {loading ? "Saving..." : "Send invitation"}
      </button>
    </form>
  );
}
