
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import supabase from '../../../lib/supabase'

function CategorySection() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    let isMounted = true

    supabase
      .from('categories')
      .select('id,name,slug')
      .order('name')
      .then(({ data, error }) => {
        if (!isMounted) return
        if (!error) setCategories(data || [])
      })

    return () => {
      isMounted = false
    }
  }, [])
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-semibold text-brand-600">
            Explore your interests
          </p>
          <h2 className="mt-2 text-3xl font-bold text-heading">
            Popular Categories
          </h2>
        </div>

        <Link
          to="/courses"
          className="hidden items-center gap-2 text-sm font-semibold text-brand-600 sm:flex"
        >
          View all
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = BookOpen

          return (
            <Link
              key={category.id}
              to={`/courses?category=${encodeURIComponent(category.name)}`}
              className="group rounded-xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-xl bg-brand-50 p-3 text-brand-600">
                <Icon size={25} />
              </div>

              <h3 className="font-semibold text-heading group-hover:text-brand-600">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-body">
                {category.description}
              </p>

              <p className="mt-4 text-xs font-medium text-muted">
                {category.coursesCount} courses
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default CategorySection
