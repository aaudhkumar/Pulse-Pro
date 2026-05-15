import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { ArrowLeft, Terminal } from "lucide-react";

export const NotFoundPage = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#020202] p-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 20%, rgba(255,255,255,0.05), transparent 55%)",
        }}
      />

      <div className="relative mb-10">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="select-none text-[10rem] font-black italic leading-none tracking-tighter text-white/[0.06] md:text-[14rem]"
        >
          404
        </motion.h1>

        <motion.div
          animate={{
            x: [0, -2, 2, 0],
            opacity: [0.55, 0.25, 0.55, 0.45],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="text-3xl font-black uppercase tracking-[0.4em] text-white italic md:text-4xl">
            Signal lost
          </span>
        </motion.div>
      </div>

      <div className="relative mb-12 max-w-sm space-y-4">
        <div className="flex items-center justify-center gap-2 text-white/25">
          <Terminal size={14} />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            Error 404
          </span>
        </div>
        <p className="text-xs font-medium uppercase leading-relaxed tracking-widest text-white/35">
          This route does not exist or was removed. Return to the landing page
          or open the dashboard if you are signed in.
        </p>
      </div>

      <Link to="/">
        <Button variant="primary" className="group h-12 rounded-2xl px-8">
          <ArrowLeft
            size={16}
            className="mr-3 transition-transform group-hover:-translate-x-1"
          />
          Back home
        </Button>
      </Link>

      <div className="pointer-events-none fixed bottom-10 text-[10px] font-mono uppercase tracking-[1em] text-white/[0.08]">
        Pulse.Pro
      </div>
    </div>
  );
};
