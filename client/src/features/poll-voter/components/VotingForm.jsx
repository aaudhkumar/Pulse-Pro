import { motion } from "framer-motion";
import { useVoteSubmission } from "../hooks/useVoteSubmission";
import { OptionTile } from "./OptionTile";
import { VoterProgressBar } from "./VoterProgressBar";
import { CheckCircle2 } from "lucide-react";
import { questionEntityId, optionEntityId } from "../../../lib/apiNormalize";

export const VotingForm = ({ poll }) => {
  const {
    selections,
    handleSelect,
    submitVote,
    isSubmitting,
    hasVoted,
    canSubmit,
  } = useVoteSubmission(poll);

  if (hasVoted) {
    return (
      <div className="min-h-screen bg-[#020202] text-white selection:bg-white selection:text-black">
        <div className="pointer-events-none fixed inset-0 opacity-40">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.06), transparent 55%)",
            }}
          />
        </div>
        <main className="relative mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 py-24 text-center">
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-3xl border border-white/[0.08] bg-zinc-950/70 px-10 py-12 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset,0_32px_80px_-32px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
              <CheckCircle2 className="text-white" size={28} strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Thank you
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/45">
              Your responses to{" "}
              <span className="text-white/80">{poll.title}</span> were recorded.
            </p>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-white selection:text-black">
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 45% at 50% -10%, rgba(255,255,255,0.07), transparent 55%)",
          }}
        />
      </div>

      <VoterProgressBar poll={poll} selections={selections} />

      <main className="relative mx-auto max-w-2xl px-6 pb-36 pt-28">
        <header className="mb-14 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/30">
            Live poll
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {poll.title}
          </h1>
          <p className="text-xs uppercase tracking-[0.25em] text-white/35">
            {poll.settings?.isAnonymous !== false
              ? "Anonymous session"
              : "Identified session"}
          </p>
        </header>

        <section className="space-y-14">
          {poll.questions?.map((q) => {
            const qid = questionEntityId(q);
            return (
              <motion.div key={qid} layout className="space-y-5">
                <h2 className="flex items-start gap-3 text-lg font-medium tracking-tight text-white/90">
                  <span>{q.text}</span>
                  {q.isMandatory && (
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/50" title="Required" />
                  )}
                </h2>
                <div className="grid gap-3">
                  {q.options?.map((opt) => {
                    const oid = optionEntityId(opt);
                    return (
                      <OptionTile
                        key={oid}
                        option={opt}
                        isSelected={selections[qid] === oid}
                        onSelect={() => handleSelect(qid, oid)}
                      />
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </section>

        <footer className="fixed bottom-0 left-0 z-50 w-full border-t border-white/[0.06] bg-[#020202]/85 p-6 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl">
            <button
              type="button"
              onClick={submitVote}
              disabled={isSubmitting || !canSubmit}
              className="w-full rounded-2xl bg-white py-4 text-xs font-bold uppercase tracking-[0.25em] text-black shadow-[0_0_40px_-12px_rgba(255,255,255,0.35)] transition-all hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-25"
            >
              {isSubmitting ? "Submitting…" : "Submit responses"}
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};
