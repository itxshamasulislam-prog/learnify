
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function PasswordInput({
  label = 'Password',
  name = 'password',
  register,
  error,
  placeholder = 'Enter your password',
  autoComplete = 'current-password',
}) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-heading"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          type={isVisible ? 'text' : 'password'}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...register(name)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 pr-12 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
            error ? 'border-red-400' : 'border-border'
          }`}
        />

        <button
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-heading"
        >
          {isVisible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>

      {error && (
        <p id={`${name}-error`} className="text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default PasswordInput
