
function Card({
  children,
  title,
  description,
  footer,
  padding = 'md',
  className = '',
}) {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <section
      className={`rounded-xl border border-border bg-white shadow-sm ${
        paddingStyles[padding] ?? paddingStyles.md
      } ${className}`}
    >
      {(title || description) && (
        <div className="mb-5">
          {title && (
            <h2 className="text-lg font-semibold text-heading">
              {title}
            </h2>
          )}

          {description && (
            <p className="mt-1 text-sm text-body">
              {description}
            </p>
          )}
        </div>
      )}

      <div>{children}</div>

      {footer && (
        <div className="mt-5 border-t border-border pt-4">
          {footer}
        </div>
      )}
    </section>
  )
}

export default Card
