
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import AuthShell from '../components/AuthShell'
import AuthFormField from '../components/AuthFormField'
import { forgotPasswordSchema } from '../schemas/authSchemas'
import { demoUsers } from '../../../data/auth'

function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = async ({ email }) => {
    try {
      setIsSubmitting(true)

      const storedUsers = localStorage.getItem('learnify_demo_users')
      const users = storedUsers ? JSON.parse(storedUsers) : demoUsers

      const exists = users.some(
        (user) => user.email.toLowerCase() === email.toLowerCase(),
      )

      if (!exists) {
        throw new Error('No account found with this email address')
      }

      toast.success('Demo reset flow is ready')

      navigate(`/reset-password?email=${encodeURIComponent(email)}`)
    } catch (error) {
      toast.error(error.message || 'Unable to process request')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your registered email address to continue."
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
        <AuthFormField
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          register={register}
          error={errors.email}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {isSubmitting ? 'Please wait...' : 'Continue'}
        </button>
      </form>
    </AuthShell>
  )
}

export default ForgotPasswordPage
