
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import AuthShell from '../components/AuthShell'
import AuthFormField from '../components/AuthFormField'
import PasswordInput from '../components/PasswordInput'
import useAuth from '../hooks/useAuth'
import authService from '../services/authService'
import { loginSchema } from '../schemas/authSchemas'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (values) => {
    try {
      setIsSubmitting(true)

      const user = await login(values)

      toast.success(`Welcome back, ${user.name}!`)
      navigate(authService.getRedirectPath(user.role), {
        replace: true,
      })
    } catch (error) {
      toast.error(error.message || 'Unable to login')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue your learning journey."
      footer={
        <>
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Create account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthFormField
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          register={register}
          error={errors.email}
        />

        <div className="space-y-2">
          <PasswordInput register={register} error={errors.password} />

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <div className="mt-6 rounded-xl bg-slate-50 p-4">
        <p className="mb-2 text-xs font-bold text-heading">
          Demo accounts
        </p>

        <div className="space-y-1 text-xs leading-5 text-body">
          <p>Student: student@learnify.com</p>
          <p>Instructor: instructor@learnify.com</p>
          <p>Admin: admin@learnify.com</p>
          <p>Password: Use the demo credentials from `src/data/auth.js`.</p>
        </div>
      </div>
    </AuthShell>
  )
}

export default LoginPage
