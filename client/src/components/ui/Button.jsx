import { motion } from "framer-motion";
import { forwardRef } from "react";

export const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      className = "",
      isLoading,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary:
        "bg-white text-zinc-950 hover:bg-white/90 shadow-[0_0_32px_-12px_rgba(255,255,255,0.35)] border border-white/20",
      ghost:
        "bg-transparent text-white border border-white/[0.1] hover:border-white/20 hover:bg-white/[0.04]",
      danger:
        "bg-transparent text-white/45 border border-white/[0.08] hover:border-white/20 hover:text-white",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={`
        flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-xs font-bold uppercase tracking-[0.2em]
        transition-all duration-200
        disabled:cursor-not-allowed disabled:opacity-45
        ${variants[variant]}
        ${className}
      `}
        {...props}
      >
        {isLoading ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          children
        )}
      </motion.button>
    );
  },
);

Button.displayName = "Button";
