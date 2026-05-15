import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { questionEntityId } from "../../../lib/apiNormalize";

export const VoterProgressBar = ({ poll, selections }) => {
  const { progress, isComplete, remainingCount } = useMemo(() => {
    const mandatory = (poll.questions ?? []).filter((q) => q.isMandatory);
    const totalMandatory = mandatory.length;

    if (totalMandatory === 0)
      return { progress: 100, isComplete: true, remainingCount: 0 };

    const answeredCount = mandatory.filter((q) => {
      const qid = questionEntityId(q);
      return qid && selections[qid];
    }).length;
    const remaining = totalMandatory - answeredCount;

    return {
      progress: (answeredCount / totalMandatory) * 100,
      isComplete: remaining === 0,
      remainingCount: remaining,
    };
  }, [poll.questions, selections]);

  return (
    <div className="fixed top-0 left-0 w-full z-[100]">
      
      <div className="h-[2px] w-full bg-white/5 backdrop-blur-xl">
        <motion.div
          initial={{ width: 0 }}
          animate={{ 
            width: `${progress}%`,
            backgroundColor: isComplete ? '#FFFFFF' : '#404040' 
          }}
          transition={{ type: 'spring', stiffness: 40, damping: 12 }}
          className="h-full shadow-[0_0_12px_rgba(255,255,255,0.3)]"
        />
      </div>

      
      <div className="max-w-2xl mx-auto px-6 py-4 flex justify-between items-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={isComplete ? 'complete' : 'pending'}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="text-[9px] uppercase tracking-[0.4em] font-black text-white/40"
          >
            {isComplete ? (
              <span className="text-white">Protocol Validated</span>
            ) : (
              `Awaiting ${remainingCount} Required ${remainingCount === 1 ? 'Pulse' : 'Pulses'}`
            )}
          </motion.span>
        </AnimatePresence>
        
        <span className="text-[9px] font-mono text-white/20">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
};