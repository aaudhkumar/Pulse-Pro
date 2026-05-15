import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, RefreshCcw } from "lucide-react";

import { VotingForm } from "../../features/poll-voter";
import { fetchPublicPoll } from "../../features/poll-voter/services/vote.api";
import { Button } from "../../components/ui/Button";
import { usePollStore } from "../../store/usePollStore";

export const VotePage = () => {
  const { pollId } = useParams();
  const poll = usePollStore((state) => state.polls[pollId]);
  const setPoll = usePollStore((state) => state.setPoll);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadPoll = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchPublicPoll(pollId);
        if (isMounted) setPoll(data);
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.status === 404
              ? "Poll not found"
              : "Unable to load poll",
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (pollId) loadPoll();

    return () => {
      isMounted = false;
    };
  }, [pollId, setPoll]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center space-y-6 bg-[#020202] text-white">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-white/[0.08]" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-white" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/35">
          Loading poll…
        </p>
      </div>
    );
  }

  if (error || !poll) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center space-y-8 bg-[#020202] p-8 text-center text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-white/35">
          <AlertCircle size={28} />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black uppercase tracking-tighter italic">
            {error || "Poll unavailable"}
          </h1>
          <p className="max-w-sm text-xs uppercase tracking-widest text-white/30">
            The link may be incorrect or the poll may no longer accept responses.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={() => window.location.reload()}
            className="h-12 rounded-2xl px-8"
          >
            <RefreshCcw size={16} className="mr-2" />
            Retry
          </Button>
          <Link to="/">
            <Button variant="ghost" className="h-12 rounded-2xl px-6">
              <ArrowLeft size={16} className="mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <VotingForm poll={poll} />
    </motion.div>
  );
};
