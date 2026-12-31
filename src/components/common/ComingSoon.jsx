
function ComingSoon({ title }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          {title}
        </h1>

        <p className="mt-3 text-slate-500">
          This page is under development.
        </p>
      </div>
    </main>
  )
}

export default ComingSoon
