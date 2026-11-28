"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const input =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-gold";

export default function OnboardingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", type: "clinic", phone: "", address: "", city: "", state: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (form.name.trim().length < 2) return setError("Enter the facility name.");
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.rpc("register_facility", {
      p_name: form.name, p_type: form.type, p_phone: form.phone,
      p_address: form.address, p_city: form.city, p_state: form.state,
    });
    setLoading(false);
    if (error) return setError(error.message);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-ink p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl space-y-4">
        <h1 className="text-xl font-semibold">Register your facility</h1>
        <p className="text-sm text-gray-600">
          You will become the Facility Administrator. Your 14-day free trial starts now.
        </p>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="fname">Facility name</label>
          <input id="fname" required className={input} value={form.name} onChange={set("name")} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="ftype">Facility type</label>
          <select id="ftype" className={input} value={form.type} onChange={set("type")}>
            <option value="clinic">Clinic</option>
            <option value="private_hospital">Private hospital</option>
            <option value="laboratory">Laboratory</option>
            <option value="diagnostic_centre">Diagnostic centre</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="fphone">Phone</label>
          <input id="fphone" type="tel" className={input} value={form.phone} onChange={set("phone")} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="faddr">Address</label>
          <input id="faddr" className={input} value={form.address} onChange={set("address")} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="fcity">City</label>
            <input id="fcity" className={input} value={form.city} onChange={set("city")} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="fstate">State</label>
            <input id="fstate" className={input} value={form.state} onChange={set("state")} />
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-ink text-gold font-semibold py-2.5 disabled:opacity-60">
          {loading ? "Registering..." : "Register facility"}
        </button>
      </form>
    </main>
  );
}
