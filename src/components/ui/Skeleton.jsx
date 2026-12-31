
function Skeleton({
  variant = 'text',
  width,
  height,
  className = '',
}) {
  const variantStyles = {
    text: 'h-4 w-full rounded',
    circular: 'h-12 w-12 rounded-full',
    rectangular: 'h-32 w-full rounded-lg',
    card: 'h-48 w-full rounded-xl',
  }

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200 ${
        variantStyles[variant] ?? variantStyles.text
      } ${className}`}
      style={{
        width,
        height,
      }}
    />
  )
}

export default Skeleton
