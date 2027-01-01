
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { GraduationCap, BookOpen } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'

import AuthShell from '../components/AuthShell'
import AuthFormField from '../components/AuthFormField'
import PasswordInput from '../components/PasswordInput'
import useAuth from '../hooks/useAuth'
import { registerSchema } from '../schemas/authSchemas'

function RegisterPage() {
  const navigate = useNavigate()
  const { register: createAccount } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'student',
      terms: false,
    },
  })

  const selectedRole = useWatch({
    control,
    name: 'role',
  })

  const onSubmit = async (values) => {
    try {
      setIsSubmitting(true)

      await createAccount(values)

      toast.success('Account created successfully')
      navigate(`/verify-email?email=${encodeURIComponent(values.email)}`)
    } catch (error) {
      toast.error(error.message || 'Unable to create account')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Learnify and start learning or teaching today."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <AuthFormField
          label="Full name"
          name="name"
          placeholder="Enter your full name"
          autoComplete="name"
          register={register}
          error={errors.name}
        />

        <AuthFormField
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          register={register}
          error={errors.email}
        />

        <PasswordInput
          register={register}
          error={errors.password}
          autoComplete="new-password"
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          register={register}
          error={errors.confirmPassword}
          placeholder="Confirm your password"
          autoComplete="new-password"
        />

        <div className="space-y-2">
          <p className="text-sm font-semibold text-heading">
            I want to join as
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() =>
                setValue('role', 'student', { shouldValidate: true })
              }
              className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                selectedRole === 'student'
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-border text-body hover:border-brand-300'
              }`}
            >
              <GraduationCap size={19} />
              Student
            </button>

            <button
              type="button"
              onClick={() =>
                setValue('role', 'instructor', { shouldValidate: true })
              }
              className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                selectedRole === 'instructor'
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-border text-body hover:border-brand-300'
              }`}
            >
              <BookOpen size={19} />
              Instructor
            </button>
          </div>
        </div>

        <input type="hidden" {...register('role')} />

        {errors.role && (
          <p className="text-xs text-red-600">{errors.role.message}</p>
        )}

        <label className="flex items-start gap-2 text-xs leading-5 text-body">
          <input
            type="checkbox"
            {...register('terms')}
            className="mt-1 accent-brand-600"
          />
          <span>
            I agree to the terms and conditions and privacy policy.
          </span>
        </label>

        {errors.terms && (
          <p className="text-xs text-red-600">{errors.terms.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  )
}

export default RegisterPage
