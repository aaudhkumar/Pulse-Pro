export const Card = ({
  children,
  className = "",
  hoverEffect = false,
}) => {
  return (
    <div
      className={`
      rounded-3xl border border-white/[0.08] bg-zinc-950/50 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]
      ${
        hoverEffect
          ? "transition-colors duration-500 hover:border-white/15 hover:bg-zinc-900/40"
          : ""
      }
      ${className}
    `}
    >
      {children}
    </div>
  );
};
