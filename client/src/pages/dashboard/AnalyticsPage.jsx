import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  AlertCircle,
  RefreshCcw,
  Globe,
  Lock,
  CheckCircle2,
  Copy,
  Check,
  Link as LinkIcon,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { logger } from "../../lib/logger";
import { AnalyticsDashboard } from "../../features/analytics";
import { getMyPolls, publishPoll } from "../../features/poll-creator/services/poll.api";
import { fetchInitialStats } from "../../features/analytics/services/stats.api";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";

export const AnalyticsPage = () => {
  const { pollId } = useParams();

  const [stats, setStats] = useState(null);
  const [shareSlug, setShareSlug] = useState("");
  const [pollMeta, setPollMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [resultsCopied, setResultsCopied] = useState(false);

  const hydrateAnalytics = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchInitialStats(pollId, true);
      setStats(data);
      if (data?.title) document.title = `${data.title} · Analytics`;
      return data;
    } catch (err) {
      logger.error("[Analytics Hydration Error]", err);
      setError(
        err?.response?.status === 404
          ? "Poll not found"
          : "Could not load analytics",
      );
    }
  }, [pollId]);

  const resultsLink = `${window.location.origin}/results/${shareSlug || pollMeta?.slug || stats?.slug}`;

  const copyResultsLink = async () => {
  try {
    await navigator.clipboard.writeText(resultsLink);

    setResultsCopied(true);

    toast.success("Results link copied!");

    setTimeout(() => {
      setResultsCopied(false);
    }, 2500);
  } catch (err) {
    toast.error("Failed to copy results link");
  }
};

  useEffect(() => {
    const boot = async () => {
      try {
        setIsLoading(true);
        await hydrateAnalytics();
      } finally {
        setIsLoading(false);
      }
    };
    if (pollId) boot();
  }, [pollId, hydrateAnalytics]);

  useEffect(() => {
    let mounted = true;
    const resolveSlug = async () => {
      try {
        const polls = await getMyPolls();
        const match = polls.find(
          (poll) => String(poll?._id ?? poll?.id) === String(pollId),
        );
        if (!mounted) return;
        setPollMeta(match ?? null);
        setShareSlug(match?.slug ?? "");
      } catch (err) {
        logger.warn("[Slug Resolve Error]", err);
      }
    };
    if (pollId) resolveSlug();
    return () => { mounted = false; };
  }, [pollId]);

  const getPublicLink = () => {
    const slug = shareSlug || pollMeta?.slug || stats?.slug;
    if (!slug) return null;
    return `${window.location.origin}/v/${slug}`;
  };

  const copyPublicLink = async () => {
    const url = getPublicLink();
    if (!url) { toast.error("Public link unavailable — poll may not have a slug yet"); return; }
    await navigator.clipboard.writeText(url);
    setLinkCopied(true);
    toast.success("Voting link copied to clipboard!");
    setTimeout(() => setLinkCopied(false), 2500);
  };

  const handlePublish = async () => {
    if (isPublishing) return;
    setIsPublishing(true);
    try {
      await publishPoll(pollId);
      setPollMeta((prev) =>
        prev
          ? { ...prev, settings: { ...prev.settings, isPublished: true } }
          : prev,
      );
      toast.success("Poll results published! Voters can now see results.");
    } catch (err) {
      logger.error("[Publish Error]", err);
      toast.error(
        err?.response?.data?.message || "Failed to publish results",
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const isPublished = pollMeta?.settings?.isPublished;
  const expiresAt = pollMeta?.settings?.expiresAt;
  const isPollExpired = expiresAt ? new Date() > new Date(expiresAt) : false;
  const publicLink = getPublicLink();

  if (isLoading) return <AnalyticsLoadingState />;
  if (error) return <AnalyticsErrorState message={error} />;

  return (
    <div className="min-h-screen bg-[#020202] text-white">
      
      <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-white/[0.06] bg-black/80 px-4 backdrop-blur-xl md:px-6">
        <div className="flex items-center gap-3 md:gap-5">
          <Link to="/dashboard">
            <Button variant="ghost" className="h-9 rounded-xl px-3 text-[10px] md:px-4">
              <ArrowLeft size={14} className="mr-1.5" />
              <span className="hidden sm:inline">Overview</span>
            </Button>
          </Link>
          <div className="hidden h-4 w-px bg-white/10 sm:block" />
          <Badge variant="solid" className="hidden sm:inline-flex text-[9px]">
            LIVE SYNC
          </Badge>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
  
  {!isPublished ? (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handlePublish}
      disabled={isPublishing}
      className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400 transition-all hover:bg-emerald-500/25 disabled:cursor-not-allowed disabled:opacity-60 md:px-4"
    >
      {isPublishing ? (
        <div className="h-3.5 w-3.5 animate-spin rounded-full border border-emerald-400/30 border-t-emerald-400" />
      ) : (
        <Globe size={12} />
      )}

      <span className="hidden sm:inline">
        {isPublishing
          ? "Publishing…"
          : isPollExpired
            ? "Publish Results"
            : "Publish Early"}
      </span>
    </motion.button>
  ) : (
    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
      <CheckCircle2 size={12} />
      <span className="hidden sm:inline">Published</span>
    </div>
  )}

  
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={copyPublicLink}
    disabled={!publicLink}
    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[10px] font-bold uppercase tracking-widest transition-all md:px-4 ${
      linkCopied
        ? "border-indigo-500/40 bg-indigo-500/20 text-indigo-300"
        : publicLink
          ? "border-white/15 bg-white/[0.06] text-white/70 hover:border-white/25 hover:bg-white/10 hover:text-white"
          : "cursor-not-allowed border-white/5 bg-white/[0.03] text-white/20"
    }`}
  >
    {linkCopied ? (
      <Check size={12} className="text-indigo-400" />
    ) : (
      <Copy size={12} />
    )}

    <span className="hidden sm:inline">
      {linkCopied ? "Copied Vote Link" : "Copy Vote Link"}
    </span>
  </motion.button>

  
  {isPublished && (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={copyResultsLink}
      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[10px] font-bold uppercase tracking-widest transition-all md:px-4 ${
        resultsCopied
          ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-300"
          : "border-white/15 bg-white/[0.06] text-white/70 hover:border-white/25 hover:bg-white/10 hover:text-white"
      }`}
    >
      {resultsCopied ? (
        <Check size={12} className="text-emerald-400" />
      ) : (
        <LinkIcon size={12} />
      )}

      <span className="hidden sm:inline">
        {resultsCopied ? "Copied Results Link" : "Copy Results Link"}
      </span>
    </motion.button>
  )}
</div>
      </nav>

      
      {publicLink && (
        <div
          className="flex cursor-pointer items-center gap-3 border-b border-indigo-500/10 bg-indigo-500/[0.04] px-4 py-2.5 transition-colors hover:bg-indigo-500/[0.08] md:px-6"
          onClick={copyPublicLink}
          title="Click to copy"
        >
          <LinkIcon size={11} className="shrink-0 text-indigo-400/60" />
          <p className="flex flex-1 items-center gap-2 truncate text-[11px] text-indigo-300/60">
            <span className="font-bold uppercase tracking-widest text-indigo-400/80">Vote Link</span>
            <span className="truncate font-mono">{publicLink}</span>
          </p>
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-indigo-400/40">
            Click to copy
          </span>
        </div>
      )}

      
      {!isPublished && (
        <div className="border-b border-amber-500/10 bg-amber-500/5 px-4 py-2.5 md:px-6">
          <p className="flex items-center gap-2 text-[11px] text-amber-400/80">
            <Lock size={11} />
            Results are private. Click{" "}
            <strong className="text-amber-400">Publish {isPollExpired ? "Results" : "Early"}</strong>{" "}
            to make them visible to everyone who has the vote link.
          </p>
        </div>
      )}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <AnalyticsDashboard
          pollId={pollId}
          initialStats={stats}
          pollMeta={pollMeta}
        />
      </motion.main>
    </div>
  );
};

const AnalyticsLoadingState = () => (
  <div className="flex min-h-screen flex-col items-center justify-center space-y-6 bg-[#020202]">
    <div className="relative">
      <div className="h-14 w-14 rounded-full border border-white/10" />
      <div className="absolute inset-0 h-14 w-14 animate-spin rounded-full border-2 border-transparent border-t-white" />
    </div>
    <span className="text-[10px] uppercase tracking-[0.35em] text-white/35">
      Loading Analytics
    </span>
  </div>
);

const AnalyticsErrorState = ({ message }) => (
  <div className="flex min-h-screen flex-col items-center justify-center space-y-8 bg-[#020202] p-8 text-center">
    <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.03]">
      <AlertCircle size={36} className="text-white/30" />
    </div>
    <div className="space-y-3">
      <h2 className="text-3xl font-black uppercase tracking-tighter italic text-white">
        {message}
      </h2>
      <p className="mx-auto max-w-sm text-xs uppercase tracking-[0.25em] text-white/25">
        Check the poll id or your session state.
      </p>
    </div>
    <Button onClick={() => window.location.reload()} className="h-12 rounded-2xl px-8">
      <RefreshCcw size={16} className="mr-2" />
      Retry
    </Button>
  </div>
);