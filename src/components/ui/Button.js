const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-terracotta-deep text-cream hover:bg-terracotta-dark",
  // For colour fields, where terracotta would clash.
  ink: "bg-ink text-cream hover:bg-ink/85",
  outline: "border border-ink/40 text-ink hover:border-ink hover:bg-ink/5",
  secondary: "border border-line bg-paper text-ink hover:border-ink-muted/40 hover:bg-cream-dark",
  // For the dark top bar.
  bar: "text-cream/80 hover:bg-cream/10 hover:text-cream",
  ghost: "text-ink-muted hover:bg-cream-dark hover:text-ink",
  danger:
    "border border-terracotta-deep/30 text-terracotta-dark hover:bg-terracotta-deep hover:text-cream",
};

// Exported separately so a <Link> can look like a button without nesting <a><button>.
export function buttonClasses(variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export default function Button({ variant = "primary", className = "", type = "button", ...props }) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
