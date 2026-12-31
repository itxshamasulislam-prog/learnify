
import { Link } from 'react-router-dom'
import { ArrowRight, Search, GraduationCap } from 'lucide-react'

function HeroSection() {
  return (
    <section className="overflow-hidden bg-brand-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
            <GraduationCap size={18} />
            Learn without limits
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
            Unlock Your Potential Through
            <span className="text-brand-600"> Learning</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-body">
            Discover expert-led courses, develop valuable skills,
            and take the next step in your professional journey.
          </p>

          <form
            action="/courses"
            method="get"
            className="mt-8 flex max-w-lg items-center gap-2 rounded-xl border border-border bg-white p-2 shadow-sm"
          >
            <Search className="ml-2 shrink-0 text-muted" size={21} />

            <input
              type="search"
              name="search"
              placeholder="What do you want to learn?"
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-heading outline-none"
            />

            <button
              type="submit"
              className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Search
            </button>
          </form>

          <div className="mt-8">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-800"
            >
              Explore all courses
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="flex aspect-square items-center justify-center rounded-[3rem] bg-brand-600">
            <GraduationCap
              size={180}
              strokeWidth={1}
              className="text-white"
            />
          </div>

          <div className="absolute -bottom-5 -left-8 rounded-xl bg-white p-5 shadow-lg">
            <p className="text-sm font-medium text-body">
              Your learning journey
            </p>
            <p className="mt-1 text-xl font-bold text-heading">
              Starts here!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
