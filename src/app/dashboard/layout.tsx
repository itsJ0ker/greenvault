import { Sidebar } from "@/components/shared/Sidebar";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Operational Dashboard
            </h2>
            <p className="text-xs text-primary/60 font-mono">
              SYSTEM STATUS: OPTIMAL | AUTH: {session.user?.email}
            </p>
          </div>
          <div className="flex gap-4">
            {/* Quick Actions / Notifications */}
            <div className="w-10 h-10 rounded-full glass border border-primary/20 flex items-center justify-center text-primary font-bold">
              {session.user?.name?.[0]}
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
