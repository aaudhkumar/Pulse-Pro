import { motion } from 'framer-motion';

export const Toggle = ({ enabled, onChange, label, description }) => {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      {(label || description) && (
        <div className="flex flex-col">
          {label && <span className="text-xs font-bold text-white uppercase tracking-widest">{label}</span>}
          {description && <span className="text-[10px] text-white/30 italic">{description}</span>}
        </div>
      )}
      
      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`
          relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full 
          border-2 border-transparent transition-colors duration-300 focus:outline-none
          ${enabled ? 'bg-white' : 'bg-white/10'}
        `}
      >
        <motion.span
          animate={{ x: enabled ? 20 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`
            pointer-events-none inline-block h-4 w-4 transform rounded-full 
            shadow ring-0 transition duration-200
            ${enabled ? 'bg-black' : 'bg-white/40'}
          `}
        />
      </button>
    </div>
  );
};