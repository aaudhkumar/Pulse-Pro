import { motion } from "framer-motion";
import { Plus, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";

export const EmptyState = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/[0.1] bg-zinc-950/40 px-6 py-24"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 animate-pulse rounded-full bg-white/[0.06] blur-2xl" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.1] bg-black/40">
          <Zap size={24} className="text-white/25" />
        </div>
      </div>

      <div className="mb-10 space-y-2 text-center">
        <h3 className="text-xl font-bold uppercase tracking-tighter italic text-white">
          No pulses yet
        </h3>
        <p className="mx-auto max-w-xs text-xs uppercase leading-relaxed tracking-[0.2em] text-white/30">
          Create your first poll to start collecting responses in real time.
        </p>
      </div>

      <Link to="/polls/create">
        <Button variant="primary" className="group h-12 rounded-2xl px-8">
          <Plus
            size={18}
            className="mr-2 transition-transform duration-300 group-hover:rotate-90"
          />
          Create pulse
        </Button>
      </Link>
    </motion.div>
  );
};
