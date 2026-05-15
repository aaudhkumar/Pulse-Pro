import { motion } from "framer-motion";

export const AuthShell = ({ children, className = "" }) => {
  return (
    <div
      className={`relative min-h-screen flex items-center justify-center p-6 overflow-hidden bg-[#020202] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(255,255,255,0.08), transparent 55%), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(255,255,255,0.04), transparent 50%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:100%_40px] opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/[0.08] bg-zinc-950/80 px-8 py-10 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset,0_24px_80px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
      >
        {children}
      </motion.div>
    </div>
  );
};
