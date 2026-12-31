
import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'

function InstructorCTA() {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl bg-brand-600 p-8 text-center sm:p-12 lg:flex-row lg:text-left">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-white">
            Share Your Knowledge with the World
          </h2>

          <p className="mt-3 leading-7 text-brand-50">
            Become an instructor on Learnify and help learners
            develop skills that make a difference.
          </p>
        </div>

        <Link
          to="/register?role=instructor"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50"
        >
          <GraduationCap size={19} />
          Become an Instructor
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  )
}

export default InstructorCTA
