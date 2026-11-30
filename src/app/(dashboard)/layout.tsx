import { getCurrentMember } from "@/lib/auth";
import { ROLE_LABELS } from "@/lib/roles";
import { signOut } from "@/app/actions";
import Nav, { type NavItem } from "@/components/Nav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { facility, role, fullName, permissions } = await getCurrentMember();

  const items: NavItem[] = [{ href: "/dashboard", label: "Dashboard" }];
  if (permissions.includes("staff.manage")) {
    items.push({ href: "/dashboard/staff", label: "Staff" });
  }

  return (
    <div className="min-h-screen">
      <header className="bg-ink text-white">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-bold leading-tight">
              BIQSOLO <span className="text-gold">HealthDesk</span>
            </p>
            <p className="text-xs text-gray-400 truncate">{facility.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm">{fullName}</p>
              <p className="text-xs text-gold">{ROLE_LABELS[role] ?? role}</p>
            </div>
            <form action={signOut}>
              <button className="text-sm border border-gold text-gold rounded-lg px-3 py-1.5">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <Nav items={items} />
      <main className="max-w-5xl mx-auto p-4">{children}</main>
    </div>
  );
}
