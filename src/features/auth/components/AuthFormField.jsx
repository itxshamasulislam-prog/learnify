
function AuthFormField({
  label,
  name,
  type = 'text',
  placeholder,
  register,
  error,
  autoComplete,
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-heading"
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        {...register(name)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
          error ? 'border-red-400' : 'border-border'
        }`}
      />

      {error && (
        <p id={`${name}-error`} className="text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default AuthFormField
