import { motion } from "framer-motion";
import { Check } from "lucide-react";

export const OptionTile = ({ option, isSelected, onSelect }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      onClick={onSelect}
      className={`
        relative flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all duration-300
        ${
          isSelected
            ? "border-white/25 bg-white text-zinc-950 shadow-[0_0_40px_-16px_rgba(255,255,255,0.45)]"
            : "border-white/[0.08] bg-zinc-950/40 text-white/65 hover:border-white/15 hover:bg-zinc-900/50 hover:text-white"
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
          flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors
          ${
            isSelected
              ? "border-zinc-950 bg-zinc-950"
              : "border-white/20 bg-transparent"
          }
        `}
        >
          {isSelected && (
            <Check size={12} className="text-white" strokeWidth={3} />
          )}
        </div>

        <span className="text-base font-medium tracking-tight">{option.text}</span>
      </div>

      {isSelected && (
        <motion.div
          layoutId="optionGlow"
          className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-white/10 blur-2xl"
        />
      )}
    </motion.button>
  );
};
