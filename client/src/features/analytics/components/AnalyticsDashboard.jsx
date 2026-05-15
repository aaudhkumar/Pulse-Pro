import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { useRealTimeStats } from "../hooks/useRealTimeStats";
import { TrendingUp, Users, CheckCircle, Activity, BarChart3, PieChart } from "lucide-react";

export const AnalyticsDashboard = ({ pollId, initialStats, pollMeta }) => {
  const stats = useRealTimeStats(pollId, initialStats);
  const [chartMode, setChartMode] = useState("bar");
  const [activeQuestion, setActiveQuestion] = useState(0);

  if (!stats) return <DashboardSkeleton />;

  const totalVotes = Number(stats.totalVotes ?? 0);
  const questionCount = stats.questions?.length ?? 0;
  const settings = pollMeta?.settings;
  const isPublished = pollMeta?.settings?.isPublished;
  const expiresAt = pollMeta?.settings?.expiresAt;
  const isExpired = expiresAt ? new Date() > new Date(expiresAt) : false;

  let anonymousVotes = "N/A";
  let authenticatedVotes = "N/A";
  if (settings?.requireAuth) {
    authenticatedVotes = totalVotes.toLocaleString();
    anonymousVotes = "0";
  } else if (settings?.isAnonymous === true) {
    anonymousVotes = totalVotes.toLocaleString();
    authenticatedVotes = "0";
  } else if (settings?.isAnonymous === false) {
    authenticatedVotes = totalVotes.toLocaleString();
    anonymousVotes = "0";
  }

  const activeQ = stats.questions?.[activeQuestion];

  return (
    <div className="min-h-screen bg-[#020202] text-white">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(16,185,129,0.03) 0%, transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400">
              Live Analytics
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-light tracking-tighter text-white md:text-5xl"
            >
              {stats.title || "Poll Analytics"}
            </motion.h1>
            {expiresAt && (
              <p className="mt-2 text-xs text-white/30">
                {isExpired ? "Ended" : "Ends"}{" "}
                {new Date(expiresAt).toLocaleDateString("en-US", {
                  month: "short", day: "numeric", year: "numeric",
                  hour: "2-digit", minute: "2-digit",
                })}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            
            {isPublished ? (
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                <CheckCircle size={10} />
                Results Published
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/40">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                Not Published
              </div>
            )}

            <div className="flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-indigo-400">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Live Sync
            </div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <KpiCard
            icon={<Users size={16} />}
            label="Total Votes"
            value={totalVotes.toLocaleString()}
            color="indigo"
            pulse
          />
          <KpiCard
            icon={<Activity size={16} />}
            label="Questions"
            value={questionCount.toLocaleString()}
            color="emerald"
          />
          <KpiCard
            icon={<TrendingUp size={16} />}
            label="Anonymous"
            value={anonymousVotes}
            color="amber"
          />
          <KpiCard
            icon={<CheckCircle size={16} />}
            label="Authenticated"
            value={authenticatedVotes}
            color="rose"
          />
        </div>

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {stats.questions?.map((q, i) => (
              <button
                key={q.id ?? q._id ?? i}
                onClick={() => setActiveQuestion(i)}
                className={`flex-shrink-0 rounded-xl border px-4 py-2 text-xs font-medium transition-all ${
                  activeQuestion === i
                    ? "border-indigo-500/50 bg-indigo-500/20 text-indigo-300"
                    : "border-white/10 bg-white/5 text-white/40 hover:text-white/60"
                }`}
              >
                Q{i + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setChartMode("bar")}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                chartMode === "bar"
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/60"
              }`}
            >
              <BarChart3 size={13} />
              Bar
            </button>
            <button
              onClick={() => setChartMode("pie")}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                chartMode === "pie"
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/60"
              }`}
            >
              <PieChart size={13} />
              Donut
            </button>
          </div>
        </div>

       
        <div className="grid gap-6 lg:grid-cols-5">
        
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeQ && (
                <motion.div
                  key={activeQuestion}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6 md:p-8"
                >
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-white/50">
                      {String(activeQuestion + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h2 className="text-base font-medium text-white/90">
                        {activeQ.text || "Untitled question"}
                      </h2>
                      <p className="mt-0.5 text-[11px] text-white/30">
                        {chartMode === "bar" ? "Horizontal bar breakdown" : "Donut distribution"}
                      </p>
                    </div>
                  </div>

                  {chartMode === "bar" ? (
                    <BarBreakdown options={activeQ.options ?? []} />
                  ) : (
                    <DonutChart options={activeQ.options ?? []} />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/25">
              All Questions
            </h3>
            {stats.questions?.map((q, i) => (
              <MiniQuestionCard
                key={q.id ?? q._id ?? i}
                question={q}
                index={i}
                isActive={activeQuestion === i}
                onClick={() => setActiveQuestion(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard = ({ icon, label, value, color, pulse }) => {
  const colors = {
    indigo: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5",
    emerald: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    amber: "text-amber-400 border-amber-500/20 bg-amber-500/5",
    rose: "text-rose-400 border-rose-500/20 bg-rose-500/5",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/[0.06] bg-[#080808] p-5"
    >
      <div className={`mb-3 inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${colors[color]}`}>
        {icon}
        {pulse && <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />}
      </div>
      <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">{label}</div>
      <div className="mt-1.5 text-2xl font-light tabular-nums text-white">{value}</div>
    </motion.div>
  );
};

const OPTION_COLORS = [
  "bg-indigo-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-purple-500",
  "bg-orange-500",
  "bg-teal-500",
];

const BarBreakdown = ({ options }) => {
  const total = options.reduce((s, o) => s + (o.count ?? 0), 0);
  const sorted = [...options].sort((a, b) => (b.count ?? 0) - (a.count ?? 0));

  return (
    <div className="space-y-4">
      {sorted.map((opt, i) => {
        const pct = total ? Math.round(((opt.count ?? 0) / total) * 100) : 0;
        const colorClass = OPTION_COLORS[i % OPTION_COLORS.length];
        return (
          <div key={opt.id ?? opt._id ?? opt.optionId ?? i}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="max-w-[65%] truncate text-white/80">{opt.text}</span>
              <div className="flex items-center gap-3 text-white/40">
                <span className="tabular-nums">{(opt.count ?? 0).toLocaleString()} votes</span>
                <span className="w-8 text-right font-bold text-white/70">{pct}%</span>
              </div>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.05 }}
                className={`h-full rounded-full ${colorClass}`}
              />
            </div>
          </div>
        );
      })}
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] text-white/30">
        <span className="uppercase tracking-widest">Total responses</span>
        <span className="tabular-nums text-white/60">{total.toLocaleString()}</span>
      </div>
    </div>
  );
};

const DonutChart = ({ options }) => {
  const total = options.reduce((s, o) => s + (o.count ?? 0), 0);
  if (total === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-white/20">
        No votes yet
      </div>
    );
  }

  const size = 200;
  const radius = 80;
  const cx = size / 2;
  const cy = size / 2;
  const strokeWidth = 28;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const segments = options.map((opt, i) => {
    const pct = total ? (opt.count ?? 0) / total : 0;
    const dashLen = pct * circumference;
    const seg = { opt, pct, dashLen, offset, colorClass: OPTION_COLORS[i % OPTION_COLORS.length] };
    offset += dashLen;
    return seg;
  });
  const strokeColors = [
    "#6366f1","#10b981","#f59e0b","#f43f5e","#06b6d4","#a855f7","#f97316","#14b8a6"
  ];

  return (
    <div className="flex flex-col items-center gap-6 md:flex-row">
      <div className="relative flex-shrink-0">
        <svg width={size} height={size}>
          <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#ffffff08" strokeWidth={strokeWidth} />
          {segments.map((seg, i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={strokeColors[i % strokeColors.length]}
              strokeWidth={strokeWidth}
              strokeDasharray={`${seg.dashLen} ${circumference - seg.dashLen}`}
              strokeDashoffset={-seg.offset + circumference / 4}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="origin-center"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-light tabular-nums text-white">{total}</span>
          <span className="text-[10px] uppercase tracking-widest text-white/30">votes</span>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 w-full">
        {options.map((opt, i) => {
          const pct = total ? Math.round(((opt.count ?? 0) / total) * 100) : 0;
          return (
            <div key={opt.id ?? i} className="flex items-center gap-3">
              <div className={`h-2.5 w-2.5 flex-shrink-0 rounded-full`} style={{ backgroundColor: strokeColors[i % strokeColors.length] }} />
              <span className="flex-1 truncate text-xs text-white/70">{opt.text}</span>
              <span className="text-xs tabular-nums text-white/40">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MiniQuestionCard = ({ question, index, isActive, onClick }) => {
  const total = (question.options ?? []).reduce((s, o) => s + (o.count ?? 0), 0);
  const topOpt = [...(question.options ?? [])].sort((a, b) => (b.count ?? 0) - (a.count ?? 0))[0];
  const topPct = total ? Math.round(((topOpt?.count ?? 0) / total) * 100) : 0;

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-xl border px-4 py-3 text-left transition-all ${
        isActive
          ? "border-indigo-500/30 bg-indigo-500/10"
          : "border-white/[0.06] bg-[#080808] hover:border-white/10"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">
            Q{index + 1}
          </p>
          <p className="truncate text-xs font-medium text-white/80">
            {question.text || "Untitled"}
          </p>
        </div>
        <span className={`text-xs tabular-nums font-bold ${isActive ? "text-indigo-400" : "text-white/30"}`}>
          {total}
        </span>
      </div>
      {topOpt && (
        <div className="mt-3">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-indigo-500/60"
              style={{ width: `${topPct}%` }}
            />
          </div>
          <p className="mt-1 truncate text-[10px] text-white/20">
            Leading: {topOpt.text} ({topPct}%)
          </p>
        </div>
      )}
    </button>
  );
};

const DashboardSkeleton = () => (
  <div className="min-h-screen animate-pulse bg-[#020202] p-8">
    <div className="mb-8 h-12 w-64 rounded-xl bg-white/[0.05]" />
    <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
      {[1,2,3,4].map(i => (
        <div key={i} className="h-28 rounded-2xl bg-white/[0.04]" />
      ))}
    </div>
    <div className="h-80 rounded-2xl bg-white/[0.04]" />
  </div>
);
