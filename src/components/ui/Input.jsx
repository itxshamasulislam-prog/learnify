
function Input({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  defaultValue,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  className = '',
  inputClassName = '',
  id,
  ref,
  ...props
}) {
  const inputId = id || name
  const errorMessage =
    typeof error === 'string' ? error : error?.message

  const describedBy = errorMessage
    ? `${inputId}-error`
    : helperText
      ? `${inputId}-helper`
      : undefined

  const baseStyles =
    'w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-heading placeholder:text-muted outline-none transition-colors focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-70'

  const stateStyles = errorMessage
    ? 'border-red-500 focus:border-red-500 focus:ring-red-100'
    : 'border-border focus:border-brand-600 focus:ring-brand-100'

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-heading"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={describedBy}
        className={`${baseStyles} ${stateStyles} ${inputClassName}`}
        {...props}
      />

      {errorMessage && (
        <p
          id={`${inputId}-error`}
          className="mt-1.5 text-xs text-red-600"
          role="alert"
        >
          {errorMessage}
        </p>
      )}

      {!errorMessage && helperText && (
        <p
          id={`${inputId}-helper`}
          className="mt-1.5 text-xs text-muted"
        >
          {helperText}
        </p>
      )}
    </div>
  )
}

export default Input
