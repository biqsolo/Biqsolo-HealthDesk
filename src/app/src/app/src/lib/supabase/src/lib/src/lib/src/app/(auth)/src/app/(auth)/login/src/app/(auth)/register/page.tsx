"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const input =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-gold";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) return setError("Please enter your full name.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");

    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName.trim() } },
    });
    setLoading(false);

    if (error) return setError(error.message);
    if (data.session) {
      router.push("/onboarding");
      router.refresh();
    } else {
      setNotice("Account created. Check your email to confirm it, then sign in.");
    }
  }

  if (notice) {
    return (
      <div className="space-y-4 text-center">
        <p>{notice}</p>
        <Link href="/login" className="text-gold-dark font-medium underline">Go to sign in</Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold">Create your account</h2>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="name">Full name</label>
        <input id="name" required autoComplete="name" className={input}
          value={fullName} onChange={(e) => setFullName(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
        <input id="email" type="email" required autoComplete="email" className={input}
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="password">Password (min 8 characters)</label>
        <input id="password" type="password" required minLength={8} autoComplete="new-password" className={input}
          value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="confirm">Confirm password</label>
        <input id="confirm" type="password" required autoComplete="new-password" className={input}
          value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={loading}
        className="w-full rounded-lg bg-ink text-gold font-semibold py-2.5 disabled:opacity-60">
        {loading ? "Creating..." : "Create account"}
      </button>
      <p className="text-sm text-center text-gray-600">
        Already registered?{" "}
        <Link href="/login" className="text-gold-dark font-medium underline">Sign in</Link>
      </p>
    </form>
  );
}
