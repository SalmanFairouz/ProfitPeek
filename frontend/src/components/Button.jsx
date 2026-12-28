const VARIANTS = {
  primary: 'bg-primary text-white hover:bg-primary-hover focus-visible:outline-focus',
  accent: 'bg-highlight text-brand-950 hover:bg-highlight-hover focus-visible:outline-focus-highlight',
  secondary: 'bg-surface text-ink-soft border border-line hover:bg-fill-1 focus-visible:outline-focus',
  ghost: 'bg-transparent text-ink-muted hover:bg-fill-2 focus-visible:outline-focus',
  danger: 'bg-surface text-danger border border-danger-line hover:bg-danger-soft focus-visible:outline-danger-outline',
  dangerSolid: 'bg-danger-solid text-white hover:bg-danger-solid-hover focus-visible:outline-danger',
};

const SIZES = {
  sm: 'h-9 px-3 text-sm rounded-lg gap-1.5',
  md: 'h-11 px-4 text-[15px] rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon = null,
  className = '',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'inline-flex items-center justify-center font-semibold transition-colors duration-150',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
        'active:translate-y-px disabled:cursor-not-allowed disabled:opacity-disabled disabled:active:translate-y-0',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent opacity-80"
        />
      ) : (
        leftIcon
      )}
      {children}
    </button>
  );
}
