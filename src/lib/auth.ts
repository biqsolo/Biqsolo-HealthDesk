import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Returns the signed-in user, their facility and role.
// Sends them to /login or /onboarding when needed.
export async function getCurrentMember() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: member } = await supabase
    .from("facility_members")
    .select("role, department, facility:facilities(id, name, facility_type)")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!member) redirect("/onboarding");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const facility = Array.isArray(member.facility)
    ? member.facility[0]
    : member.facility;

  return {
    user,
    role: member.role as string,
    facility: facility as { id: string; name: string; facility_type: string },
    fullName: profile?.full_name || user.email || "",
  };
}
