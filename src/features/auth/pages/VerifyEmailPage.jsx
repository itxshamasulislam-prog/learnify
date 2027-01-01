
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import { toast } from 'sonner'

import AuthShell from '../components/AuthShell'
import authService from '../services/authService'

function VerifyEmailPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const email = searchParams.get('email') || ''
  const [isVerifying, setIsVerifying] = useState(false)

  const handleVerify = async () => {
    try {
      setIsVerifying(true)

      await authService.verifyEmail(email)

      toast.success('Email verified successfully. You can now sign in.')
      navigate('/login', { replace: true })
    } catch (error) {
      toast.error(error.message || 'Verification failed')
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <AuthShell
      title="Verify your email"
      subtitle="Your account is almost ready."
      footer={
        <Link
          to="/login"
          className="font-semibold text-brand-600 hover:text-brand-700"
        >
          Back to login
        </Link>
      }
    >
      <div className="text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <MailCheck size={32} />
        </div>

        <p className="mb-6 text-sm leading-6 text-body">
          We have prepared a demonstration verification step for:
          <span className="mt-1 block font-semibold text-heading">
            {email || 'Your email address'}
          </span>
        </p>

        {email ? (
          <button
            type="button"
            onClick={handleVerify}
            disabled={isVerifying}
            className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {isVerifying ? 'Verifying...' : 'Verify email'}
          </button>
        ) : (
          <Link
            to="/register"
            className="block rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
          >
            Create an account
          </Link>
        )}

        <p className="mt-4 text-xs text-muted">
          Demo only: clicking the button marks the account as verified.
        </p>
      </div>
    </AuthShell>
  )
}

export default VerifyEmailPage
