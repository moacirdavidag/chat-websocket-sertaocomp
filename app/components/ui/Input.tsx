export function Input({
  label,
  error,
  helperText,
  leftSlot,
  rightSlot,
  ...props
}: any) {
  return (
    <div className="w-full flex flex-col gap-1.5 min-w-0">
      {" "}
      {label && (
        <label className="text-sm font-medium text-[var(--color-text)]">
          {label}
        </label>
      )}
      <div
        className={`
          flex items-center gap-2 h-11 px-3 w-full
          rounded-xl
          border
          bg-white
          transition-all
          ${
            error
              ? "border-red-500 focus-within:ring-2 focus-within:ring-red-200"
              : "border-gray-200 focus-within:ring-2 focus-within:ring-[var(--color-primary)]/30"
          }
        `}
      >
        {leftSlot && <div className="text-gray-400">{leftSlot}</div>}

        <input
          {...props}
          className="flex-1 bg-transparent outline-none text-sm text-[var(--color-text)] placeholder-gray-400"
        />

        {rightSlot && <div className="flex items-center">{rightSlot}</div>}
      </div>
      {(error || helperText) && (
        <span
          className={`text-xs ${
            error ? "text-red-500" : "text-[var(--color-text-light)]"
          }`}
        >
          {error || helperText}
        </span>
      )}
    </div>
  );
}
