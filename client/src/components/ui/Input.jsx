import { forwardRef } from "react";

export const Input = forwardRef(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/35">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
          w-full rounded-2xl border border-white/[0.1] bg-black/35 p-3.5 text-sm text-white
          placeholder:text-white/20
          transition-all duration-200
          focus:border-white/35 focus:outline-none focus:ring-1 focus:ring-white/15
          ${error ? "border-white/35" : ""}
          ${className}
        `}
          {...props}
        />
        {error && (
          <p className="text-[10px] italic text-white/45">{error}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
