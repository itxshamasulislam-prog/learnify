
import { LoaderCircle } from 'lucide-react'

const variantStyles = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500',

  secondary:
    'bg-white text-heading border border-border hover:bg-slate-50 focus-visible:ring-slate-400',

  outline:
    'border border-brand-600 text-brand-600 hover:bg-brand-50 focus-visible:ring-brand-500',

  danger:
    'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',

  ghost:
    'text-body hover:bg-slate-100 focus-visible:ring-slate-400',
}

const sizeStyles = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

  const classes = [
    baseStyles,
    variantStyles[variant] ?? variantStyles.primary,
    sizeStyles[size] ?? sizeStyles.md,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && (
        <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
      )}

      {children}
    </button>
  )
}

export default Button
