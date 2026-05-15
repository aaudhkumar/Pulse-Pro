import { Outlet, NavLink, Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  PlusCircle,
  LogOut,
  BarChart2,
  Activity,
  Clock,
  ChevronRight,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import { getMyPolls } from "../../features/poll-creator/services/poll.api";
import { logger } from "../../lib/logger";

const isPollActive = (poll) => {
  const expiresAt = poll?.settings?.expiresAt;
  if (!expiresAt) return false;
  return Date.now() < Date.parse(expiresAt);
};

export const DashboardLayout = () => {
  const { logout } = useAuth();
  const { pollId: activeAnalyticsPollId } = useParams();

  const { isLoading, isAuthenticated } = useAuthStore();

  const [polls, setPolls] = useState([]);
  const [pollsLoading, setPollsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      setPollsLoading(false);
      return;
    }

    const fetchPolls = async () => {
      try {
        const list = await getMyPolls();
        setPolls(Array.isArray(list) ? list : []);
      } catch (err) {
        logger.warn("[Sidebar] Failed to load polls", err);
      } finally {
        setPollsLoading(false);
      }
    };

    fetchPolls();
  }, [isLoading, isAuthenticated]);

  const navItems = [
    {
      to: "/dashboard",
      icon: <LayoutDashboard size={18} strokeWidth={1.5} />,
      label: "Overview",
      end: true,
    },
    {
      to: "/polls/create",
      icon: <PlusCircle size={18} strokeWidth={1.5} />,
      label: "New pulse",
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#020202] text-white">
      <aside className="relative flex w-[17rem] shrink-0 flex-col justify-between border-r border-white/[0.06] bg-zinc-950/90 backdrop-blur-xl">
        
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 0% 0%, rgba(255,255,255,0.06), transparent 55%)",
          }}
        />

        <div className="relative flex flex-1 flex-col overflow-hidden">
          
          <div className="flex items-center gap-3 px-6 pb-6 pt-6">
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

          
          <nav className="space-y-1.5 px-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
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

          
          <div className="mx-4 mt-6 mb-3 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.06]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/20">
              My Pulses
            </span>

            <div className="h-px flex-1 bg-white/[0.06]" />
          </div>

          
          <div className="flex-1 overflow-y-auto px-4 pb-4 scrollbar-thin">
            {pollsLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-14 animate-pulse rounded-xl bg-white/[0.03]"
                  />
                ))}
              </div>
            ) : polls.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-6 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <BarChart2 size={16} className="text-white/20" />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">
                  No pulses yet
                </p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                <div className="space-y-1.5">
                  {polls.map((poll, i) => {
                    const active = isPollActive(poll);

                    const isCurrentAnalytics =
                      activeAnalyticsPollId ===
                      String(poll._id ?? poll.id);

                    return (
                      <motion.div
                        key={poll._id ?? poll.id ?? i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <Link
                          to={`/polls/${poll._id ?? poll.id}/analytics`}
                          className={`group flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
                            isCurrentAnalytics
                              ? "border-indigo-500/30 bg-indigo-500/10"
                              : "border-transparent hover:border-white/[0.08] hover:bg-white/[0.03]"
                          }`}
                        >
                          
                          <div className="mt-1 flex-shrink-0">
                            {active ? (
                              <span className="block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)] animate-pulse" />
                            ) : (
                              <span className="block h-2 w-2 rounded-full bg-white/15" />
                            )}
                          </div>

                          
                          <div className="min-w-0 flex-1">
                            <p
                              className={`truncate text-[11px] font-semibold leading-tight transition-colors ${
                                isCurrentAnalytics
                                  ? "text-indigo-300"
                                  : "text-white/60 group-hover:text-white/90"
                              }`}
                            >
                              {poll.title || "Untitled Poll"}
                            </p>

                            <div className="mt-0.5 flex items-center gap-2">
                              {active ? (
                                <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-emerald-400/70">
                                  <Activity size={8} />
                                  Live
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 text-[9px] uppercase tracking-widest text-white/20">
                                  <Clock size={8} />
                                  Ended
                                </span>
                              )}

                              <span className="text-[9px] text-white/20">
                                · {(poll.responseCount ?? 0)} votes
                              </span>
                            </div>
                          </div>

                          <ChevronRight
                            size={12}
                            className={`mt-0.5 flex-shrink-0 transition-all ${
                              isCurrentAnalytics
                                ? "text-indigo-400"
                                : "text-white/10 group-hover:text-white/30"
                            }`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </AnimatePresence>
            )}
          </div>
        </div>

        
        <button
          type="button"
          onClick={logout}
          className="relative m-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-[10px] font-bold uppercase tracking-[0.25em] text-white/30 transition-colors hover:bg-white/[0.04] hover:text-white"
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