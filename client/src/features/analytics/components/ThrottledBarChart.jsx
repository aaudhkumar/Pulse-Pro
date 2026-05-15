import { useMemo } from 'react';
import { motion } from 'framer-motion';

export const ThrottledBarChart = ({ question }) => {
  
  const totalVotes = useMemo(() => 
    question.options.reduce((acc, opt) => acc + opt.count, 0), 
    [question.options]
  );

  
  const maxCount = useMemo(() => 
    Math.max(...question.options.map(o => o.count)), 
    [question.options]
  );

  return (
    <div className="group rounded-3xl border border-white/[0.08] bg-zinc-950/60 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset] transition-colors duration-500 hover:border-white/15">
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-white/40 group-hover:text-white/60 transition-colors">
          {question.text}
        </h3>
        <span className="text-[10px] font-mono text-white/20 tabular-nums">
          n={totalVotes.toLocaleString()}
        </span>
      </div>

      <div className="space-y-8">
        {question.options.map((option) => {
          const percentage = totalVotes > 0 ? (option.count / totalVotes) * 100 : 0;
          const isLeader = option.count === maxCount && option.count > 0;

          return (
            <div
              key={option.id ?? option._id ?? option.optionId}
              className="relative space-y-3"
            >
              <div className="flex justify-between items-end">
                <span className={`text-[11px] uppercase tracking-widest transition-colors ${
                  isLeader ? 'text-white font-bold' : 'text-white/40'
                }`}>
                  {option.text}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-mono text-white/80 tabular-nums">
                    {option.count.toLocaleString()}
                  </span>
                  <span className="text-[9px] font-mono text-white/20">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              
              <div className="relative h-[2px] w-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ 
                    width: `${percentage}%`,
                    backgroundColor: isLeader ? '#FFFFFF' : '#404040',
                    boxShadow: isLeader ? '0 0 12px rgba(255,255,255,0.4)' : 'none'
                  }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 35, 
                    damping: 12,
                    duration: 0.8 
                  }}
                  className="h-full relative"
                />
              </div>
              
              
              {isLeader && (
                <div className="absolute -inset-x-4 -inset-y-2 bg-white/[0.02] blur-xl -z-10 rounded-full" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};