export function Avatar({ name, size = "md", variant = "primary" }: any) {
  const initial = name?.charAt(0)?.toUpperCase();

  const sizes: any = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  };

  const variants: any = {
    primary: "bg-[var(--color-primary)] text-white",
    subtle: "bg-orange-50 text-[var(--color-primary)]",
    neutral: "bg-gray-100 text-[var(--color-text)]",
  };

  return (
    <div
      className={`
        ${sizes[size]}
        ${variants[variant]}
        rounded-full
        flex items-center justify-center
        font-semibold
        shrink-0
        select-none
      `}
    >
      {initial}
    </div>
  );
}
