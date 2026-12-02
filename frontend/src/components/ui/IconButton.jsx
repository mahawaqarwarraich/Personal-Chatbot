// Square icon-only button. `label` is required for screen readers.
export function IconButton({ label, className = "", children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center rounded-lg p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-400 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
