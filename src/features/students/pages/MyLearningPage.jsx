
import { useEffect, useState } from 'react'

import {
  BookOpen,
  CheckCircle2,
  Clock3,
  Search,
  GraduationCap,
} from 'lucide-react'

import studentService from '../services/studentService'
import EnrolledCourseCard from '../components/EnrolledCourseCard'

const filters = [
  { label: 'All Courses', value: 'all' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Completed', value: 'completed' },
]

function MyLearningPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [studentCourses, setStudentCourses] = useState([])

  useEffect(() => {
    let isMounted = true

    studentService
      .getEnrollments()
      .then((courses) => {
        if (isMounted) setStudentCourses(courses)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const completedCourses = studentCourses.filter(
    (course) => course.progress === 100,
  )

  const inProgressCourses = studentCourses.filter(
    (course) => course.progress < 100,
  )

  const filteredCourses = studentCourses.filter((course) => {
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilter === 'completed' && course.progress === 100) ||
      (activeFilter === 'in-progress' && course.progress < 100)

    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const statistics = [
    {
      label: 'Total Enrolled',
      value: studentCourses.length,
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'In Progress',
      value: inProgressCourses.length,
      icon: Clock3,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Completed',
      value: completedCourses.length,
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-600',
    },
  ]

  const getFilterCount = (filter) => {
    if (filter === 'completed') return completedCourses.length
    if (filter === 'in-progress') return inProgressCourses.length
    return studentCourses.length
  }

  return (
    <div className="mx-auto max-w-7xl">
      {/* Page heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-brand-600">
            Your Learning Space
          </p>

          <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
            My Learning
          </h1>

          <p className="mt-2 text-sm text-muted">
            Manage your enrolled courses and track your learning progress.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3 text-sm font-medium text-brand-600">
          <GraduationCap size={20} />
          Keep Growing Your Skills
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statistics.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">{stat.label}</p>

                  <h2 className="mt-2 text-3xl font-bold text-heading">
                    {String(stat.value).padStart(2, '0')}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Search and filters */}
      <div className="mb-6 rounded-xl border border-border bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-50 text-body hover:bg-slate-100'
                  }`}
                >
                  {filter.label}
                  <span className="ml-2 text-xs opacity-80">
                    {getFilterCount(filter.value)}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search your courses..."
              aria-label="Search enrolled courses"
              className="w-full rounded-lg border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>
      </div>

      {/* Course listing heading */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-heading">
            {activeFilter === 'all'
              ? 'All Enrolled Courses'
              : activeFilter === 'completed'
                ? 'Completed Courses'
                : 'Courses In Progress'}
          </h2>

          <p className="mt-1 text-sm text-muted">
            Showing {filteredCourses.length} of {studentCourses.length} courses
          </p>
        </div>
      </div>

      {/* Course cards */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <EnrolledCourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-white px-5 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
            <BookOpen size={28} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-heading">
            No courses found
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            We couldn't find any courses matching your search or selected
            filter. Try changing your search.
          </p>

          <button
            type="button"
            onClick={() => {
              setActiveFilter('all')
              setSearchQuery('')
            }}
            className="mt-5 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default MyLearningPage
