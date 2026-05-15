import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
    BarChart3,
    Users,
    Clock3,
    CheckCircle2,
} from "lucide-react";



export const ResultsPage = () => {
  const { slug } = useParams();

  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get(`/polls/s/${slug}/results`);

        setPoll(res.data?.data || res.data);
      } catch (err) {
        console.error("Failed to load results", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [slug]);


    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#020202] text-white">
                Loading results...
            </div>
        );
    }

    if (!poll) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#020202] text-white">
                Poll not found
            </div>
        );
    }

    const totalVotes = poll.responseCount || 0;

    return (
        <div className="min-h-screen bg-[#020202] px-6 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-white/[0.06] bg-zinc-950/80 p-8 backdrop-blur-xl"
                >
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
                                Public Results
                            </p>

                            <h1 className="text-3xl font-black tracking-tight">
                                {poll.title}
                            </h1>
                        </div>

                        <div className="flex gap-3">
                            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                                <div className="flex items-center gap-2 text-white/50">
                                    <Users size={14} />
                                    <span className="text-xs uppercase tracking-widest">
                                        Votes
                                    </span>
                                </div>

                                <p className="mt-1 text-2xl font-bold text-white">
                                    {totalVotes}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                                <div className="flex items-center gap-2 text-white/50">
                                    <Clock3 size={14} />
                                    <span className="text-xs uppercase tracking-widest">
                                        Status
                                    </span>
                                </div>

                                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-emerald-400">
                                    Live
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 space-y-5">
                        {poll.options?.map((option, index) => {
                            const votes = option.votes || 0;

                            const percentage =
                                totalVotes > 0
                                    ? ((votes / totalVotes) * 100).toFixed(1)
                                    : 0;

                            return (
                                <motion.div
                                    key={option._id || index}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5"
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle2 size={18} className="text-emerald-400" />

                                            <span className="text-sm font-semibold text-white/90">
                                                {option.text}
                                            </span>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm font-bold text-white">
                                                {votes} votes
                                            </p>

                                            <p className="text-xs text-white/40">
                                                {percentage}%
                                            </p>
                                        </div>
                                    </div>

                                    <div className="h-3 overflow-hidden rounded-full bg-white/[0.04]">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${percentage}%` }}
                                            transition={{ duration: 0.6 }}
                                            className="h-full rounded-full bg-emerald-400"
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-10 flex items-center gap-2 text-white/30">
                        <BarChart3 size={14} />
                        <span className="text-xs uppercase tracking-[0.3em]">
                            Live analytics snapshot
                        </span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};