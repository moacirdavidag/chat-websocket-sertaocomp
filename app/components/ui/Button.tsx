export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled,
  ...props
}: any) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-150 focus:outline-none";

  const variants: any = {
    primary:
      "bg-[var(--color-primary)] text-white shadow-sm hover:brightness-95 active:scale-[.98]",
    outline:
      "border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 active:scale-[.98]",
    ghost: "text-[var(--color-text)] hover:bg-gray-100 active:scale-[.98]",
  };

  const sizes: any = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-4 text-sm",
    lg: "h-12 px-6 text-base",
  };

  return (
    <button
      {...props}
      disabled={disabled}
      className={`
        ${base}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${disabled ? "opacity-60 cursor-not-allowed active:scale-100" : ""}
      `}
    >
      {children}
    </button>
  );
}
