import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { siteConfig } from "@/config/site";
import { DashboardSidebar, MobileSidebarTrigger } from "@/components/dashboard/sidebar";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import type { Profile, UserRole } from "@/types/database";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "QA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { data } = await supabase
    .from("profiles")
    .select("full_name, email, role")
    .eq("id", user.id)
    .maybeSingle();

  const profile = data as Pick<Profile, "full_name" | "email" | "role"> | null;
  const effectiveRole: UserRole = profile?.role ?? "teacher";
  const displayName =
    profile?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    profile?.email ||
    user.email ||
    "User";
  const initials = getInitials(displayName);

  return (
    <div className="min-h-screen flex bg-transparent text-foreground">
      <DashboardSidebar role={effectiveRole} />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 border-b border-border/60 bg-background/95 md:bg-background/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden md:block">
              <MobileSidebarTrigger role={effectiveRole} />
            </div>
            <div className="md:hidden">
              <Link href={effectiveRole === "student" ? "/student" : "/teacher"}>
                <BrandLogo size="sm" compact />
              </Link>
            </div>
            <span className="h-2 w-2 rounded-full bg-primary shrink-0 hidden md:inline-block" />
            <span className="text-sm font-medium text-muted-foreground truncate hidden md:inline">
              {siteConfig.name}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <ThemeSwitcher />
              <LanguageSwitcher />
            </div>
            <Link
              href="/settings"
              className="inline-flex items-center gap-2.5 md:pl-1.5 md:pr-3 md:py-1 rounded-full md:border md:border-border md:bg-card md:hover:bg-secondary transition-colors"
            >
              <span className="h-8 w-8 md:h-7 md:w-7 rounded-full bg-[#C8FF00] text-[#0B0D12] flex items-center justify-center text-xs font-extrabold">
                {initials}
              </span>
              <span className="text-sm font-medium text-foreground hidden sm:inline max-w-[160px] truncate">
                {displayName}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 max-w-[1320px] w-full mx-auto">
          {children}
        </main>
      </div>

      <MobileBottomNav role={effectiveRole} />
    </div>
  );
}