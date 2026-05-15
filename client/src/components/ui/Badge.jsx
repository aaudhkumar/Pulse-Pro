import { forwardRef } from "react";

export const Badge = forwardRef(
  ({ children, variant = "outline", className = "", ...props }, ref) => {
    const variants = {
      solid:
        "border border-white/20 bg-white font-black text-zinc-950 shadow-[0_0_20px_-8px_rgba(255,255,255,0.4)]",
      outline: "border border-white/15 bg-transparent text-white/80",
      subtle:
        "border border-transparent bg-white/[0.05] text-white/45 font-semibold",
    };

    return (
      <span
        ref={ref}
        className={`
        inline-flex items-center rounded-full px-2.5 py-1 text-[9px] uppercase tracking-[0.25em] transition-all duration-300
        ${variants[variant]}
        ${className}
      `}
        {...props}
      >
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";
