
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react'

import courseService from '../services/courseService'
import CourseCard from '../../../components/shared/CourseCard'
import CourseFilters from '../components/CourseFilters'
import EmptyState from '../../../components/common/EmptyState'

const COURSES_PER_PAGE = 6

function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [search, setSearch] = useState(
    searchParams.get('search') || ''
  )

  const [category, setCategory] = useState(
    searchParams.get('category') || ''
  )

  const [level, setLevel] = useState('')
  const [price, setPrice] = useState('all')
  const [sort, setSort] = useState('popular')
  const [currentPage, setCurrentPage] = useState(1)
  const [courses, setCourses] = useState([])
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let isMounted = true

    const loadCourses = async () => {
      try {
        setIsLoading(true)
        setLoadError('')

        const [courseRows, categoryRows] = await Promise.all([
          courseService.getCourses(),
          courseService.getCategories(),
        ])

        if (isMounted) {
          setCourses(courseRows)
          setCategories(categoryRows)
        }
      } catch (error) {
        if (isMounted) {
          setLoadError(error.message || 'Unable to load courses')
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    loadCourses()

    return () => {
      isMounted = false
    }
  }, [])

  const filteredCourses = useMemo(() => {
    let result = [...courses]

    const searchTerm = search.trim().toLowerCase()

    if (searchTerm) {
      result = result.filter((course) =>
        [
          course.title,
          course.instructor,
          course.category,
        ].some((value) =>
          value.toLowerCase().includes(searchTerm)
        )
      )
    }

    if (category) {
      result = result.filter(
        (course) => course.category === category
      )
    }

    if (level) {
      result = result.filter(
        (course) => course.level === level
      )
    }

    if (price === 'free') {
      result = result.filter((course) => course.price === 0)
    }

    if (price === 'paid') {
      result = result.filter((course) => course.price > 0)
    }

    switch (sort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break

      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break

      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break

      case 'popular':
      default:
        result.sort(
          (a, b) => b.studentsCount - a.studentsCount
        )
    }

    return result
  }, [search, category, level, price, sort])

  const totalPages = Math.ceil(
    filteredCourses.length / COURSES_PER_PAGE
  )

  const startIndex = (currentPage - 1) * COURSES_PER_PAGE

  const visibleCourses = filteredCourses.slice(
    startIndex,
    startIndex + COURSES_PER_PAGE
  )

  function updateSearchParams() {
    const params = {}

    if (search.trim()) params.search = search.trim()
    if (category) params.category = category

    setSearchParams(params)
    setCurrentPage(1)
  }

  function resetFilters() {
    setSearch('')
    setCategory('')
    setLevel('')
    setPrice('all')
    setSort('popular')
    setCurrentPage(1)
    setSearchParams({})
  }

  function changePage(page) {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border bg-brand-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-semibold text-brand-600">
            Find your next skill
          </p>

          <h1 className="mt-2 text-3xl font-bold text-heading sm:text-4xl">
            Explore Our Courses
          </h1>

          <p className="mt-3 max-w-2xl text-body">
            Discover expert-led courses and learn the skills
            you need to achieve your goals.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr]">
          <aside>
            <CourseFilters
              categories={categories}
              search={search}
              setSearch={(value) => {
                setSearch(value)
                setCurrentPage(1)
              }}
              category={category}
              setCategory={(value) => {
                setCategory(value)
                setCurrentPage(1)
              }}
              level={level}
              setLevel={(value) => {
                setLevel(value)
                setCurrentPage(1)
              }}
              price={price}
              setPrice={(value) => {
                setPrice(value)
                setCurrentPage(1)
              }}
              onReset={resetFilters}
            />

            <button
              type="button"
              onClick={updateSearchParams}
              className="mt-3 w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Apply search to URL
            </button>
          </aside>

          <main>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-body">
                Showing{' '}
                <strong className="text-heading">
                  {filteredCourses.length}
                </strong>{' '}
                {filteredCourses.length === 1
                  ? 'course'
                  : 'courses'}
              </p>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="course-sort"
                  className="whitespace-nowrap text-sm text-body"
                >
                  Sort by:
                </label>

                <select
                  id="course-sort"
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value)
                    setCurrentPage(1)
                  }}
                  className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-heading outline-none focus:border-brand-600"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-72 animate-pulse rounded-xl border border-border bg-slate-100"
                  />
                ))}
              </div>
            ) : loadError ? (
              <EmptyState
                icon={BookOpen}
                title="Unable to load courses"
                description={loadError}
                action={
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    Try again
                  </button>
                }
              />
            ) : visibleCourses.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => changePage(currentPage - 1)}
                      className="rounded-lg border border-border p-2 text-heading disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Previous page"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => changePage(page)}
                        aria-current={
                          currentPage === page ? 'page' : undefined
                        }
                        className={`h-9 w-9 rounded-lg text-sm font-medium ${
                          currentPage === page
                            ? 'bg-brand-600 text-white'
                            : 'border border-border text-heading hover:bg-brand-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => changePage(currentPage + 1)}
                      className="rounded-lg border border-border p-2 text-heading disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Next page"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <EmptyState
                icon={BookOpen}
                title="No courses found"
                description="Try changing your search or filters to find available courses."
                action={
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    Clear filters
                  </button>
                }
              />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default CoursesPage
