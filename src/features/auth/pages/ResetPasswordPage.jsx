
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import AuthShell from '../components/AuthShell'
import PasswordInput from '../components/PasswordInput'
import useAuth from '../hooks/useAuth'
import { resetPasswordSchema } from '../schemas/authSchemas'

function ResetPasswordPage() {
  const navigate = useNavigate()
  const { resetPassword } = useAuth()
  const [searchParams] = useSearchParams()
  const email = searchParams.get('email') || ''
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async ({ password }) => {
    try {
      setIsSubmitting(true)

      await resetPassword({ email, password })

      toast.success('Password updated successfully')
      navigate('/login', { replace: true })
    } catch (error) {
      toast.error(error.message || 'Unable to reset password')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!email && !window.location.hash.includes('type=recovery')) {
    return (
      <AuthShell
        title="Invalid reset request"
        subtitle="Please start the password reset process again."
      >
        <Link
          to="/forgot-password"
          className="block rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Return to forgot password
        </Link>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title="Create a new password"
      subtitle={`Set a new password for ${email}.`}
      footer={
        <Link
          to="/login"
          className="font-semibold text-brand-600 hover:text-brand-700"
        >
          Back to login
        </Link>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <PasswordInput
          label="New password"
          register={register}
          error={errors.password}
          autoComplete="new-password"
        />

        <PasswordInput
          label="Confirm new password"
          name="confirmPassword"
          register={register}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {isSubmitting ? 'Updating...' : 'Update password'}
        </button>
      </form>
    </AuthShell>
  )
}

export default ResetPasswordPage
