
import { useState } from 'react'
import { AlertTriangle, X } from 'lucide-react'

function CourseDecisionModal({
  isOpen,
  title,
  description,
  confirmLabel,
  onClose,
  onConfirm,
}) {
  const [reason, setReason] = useState('')

  if (!isOpen) {
    return null
  }

  const handleConfirm = () => {
    const cleanReason = reason.trim()

    if (!cleanReason) {
      return
    }

    onConfirm(cleanReason)
    setReason('')
  }

  const handleClose = () => {
    setReason('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="decision-title"
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="rounded-xl bg-red-50 p-3 text-red-600">
            <AlertTriangle size={22} />
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-muted hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <h2
          id="decision-title"
          className="mt-4 text-xl font-bold text-heading"
        >
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted">
          {description}
        </p>

        <div className="mt-5">
          <label
            htmlFor="decision-reason"
            className="mb-2 block text-sm font-semibold text-heading"
          >
            Reason <span className="text-red-600">*</span>
          </label>

          <textarea
            id="decision-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            rows={4}
            maxLength={500}
            placeholder="Explain the reason..."
            className="w-full resize-y rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />

          <p className="mt-1 text-right text-xs text-muted">
            {reason.length}/500
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-heading hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!reason.trim()}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CourseDecisionModal
