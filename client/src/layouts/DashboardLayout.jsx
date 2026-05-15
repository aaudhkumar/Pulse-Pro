import { Outlet, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutDashboard, PlusCircle, LogOut } from "lucide-react";
import { useAuth } from "../features/auth/hooks/useAuth";

export const DashboardLayout = () => {
  const { logout } = useAuth();

  const navItems = [
    {
      to: "/dashboard",
      icon: <LayoutDashboard size={18} strokeWidth={1.5} />,
      label: "Overview",
    },
    {
      to: "/polls/create",
      icon: <PlusCircle size={18} strokeWidth={1.5} />,
      label: "New pulse",
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#020202] text-white">
      <aside className="relative flex w-[17rem] shrink-0 flex-col justify-between border-r border-white/[0.06] bg-zinc-950/90 p-6 backdrop-blur-xl">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 0% 0%, rgba(255,255,255,0.06), transparent 55%)",
          }}
        />

        <div className="relative space-y-10">
          <div className="flex items-center gap-3 px-2 pt-1">
            <div className="h-9 w-9 rounded-2xl border border-white/10 bg-white/[0.06] shadow-[0_0_24px_-8px_rgba(255,255,255,0.35)]" />
            <div className="leading-tight">
              <span className="block text-lg font-black uppercase tracking-tighter italic">
                Pulse.Pro
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/35">
                Studio
              </span>
            </div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium tracking-tight transition-all duration-300",
                    isActive
                      ? "border border-white/15 bg-white text-zinc-950 shadow-[0_0_40px_-16px_rgba(255,255,255,0.45)]"
                      : "border border-transparent text-white/45 hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-white",
                  ].join(" ")
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <button
          type="button"
          onClick={logout}
          className="relative flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-[10px] font-bold uppercase tracking-[0.25em] text-white/30 transition-colors hover:bg-white/[0.04] hover:text-white"
        >
          <LogOut size={18} strokeWidth={1.5} />
          Sign out
        </button>
      </aside>

      <main className="relative flex-1 overflow-y-auto">
        <div
          className="pointer-events-none fixed inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 55% 40% at 70% 0%, rgba(255,255,255,0.04), transparent 50%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="relative min-h-full"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
};
