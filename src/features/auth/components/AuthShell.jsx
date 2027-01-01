
import AuthBrand from './AuthBrand'

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <AuthBrand />
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-heading">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-body">{subtitle}</p>
          </div>

          {children}

          {footer && (
            <div className="mt-6 border-t border-border pt-5 text-center text-sm text-body">
              {footer}
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} Learnify. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default AuthShell
