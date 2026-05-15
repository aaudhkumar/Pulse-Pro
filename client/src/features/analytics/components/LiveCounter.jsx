import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

export const LiveCounter = ({ value }) => {
  const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return (
    <div className="flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse" />
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold">
          Total Participation
        </span>
        <motion.span className="text-4xl font-black tracking-tighter text-white tabular-nums">
          {display}
        </motion.span>
      </div>
    </div>
  );
};