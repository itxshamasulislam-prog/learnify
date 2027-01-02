
import { useEffect, useMemo, useState } from 'react'
import {
  BookOpen,
  Clock3,
  GraduationCap,
  Search,
} from 'lucide-react'

import AdminCourseCard from '../components/courses/AdminCourseCard'
import AdminCourseFilters from '../components/courses/AdminCourseFilters'
import { getAdminCourses } from '../services/adminCourseService'

function AdminCoursesPage({
  defaultStatus = 'All',
  pageTitle = 'All Courses',
}) {
  const [courses, setCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    getAdminCourses()
      .then((rows) => {
        if (isMounted) setCourses(rows)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeStatus, setActiveStatus] = useState(defaultStatus)
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(
    () => [
      'All',
      ...new Set(courses.map((course) => course.category)),
    ],
    [courses],
  )

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(query) ||
        course.instructor.name.toLowerCase().includes(query) ||
        course.instructor.email.toLowerCase().includes(query)

      const matchesStatus =
        activeStatus === 'All' || course.status === activeStatus

      const matchesCategory =
        activeCategory === 'All' ||
        course.category === activeCategory

      return matchesSearch && matchesStatus && matchesCategory
    })
  }, [courses, searchQuery, activeStatus, activeCategory])

  const stats = useMemo(
    () => ({
      total: courses.length,
      pending: courses.filter(
        (course) => course.status === 'Pending',
      ).length,
      published: courses.filter(
        (course) => course.status === 'Published',
      ).length,
      rejected: courses.filter(
        (course) => course.status === 'Rejected',
      ).length,
    }),
    [courses],
  )

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <p className="text-sm font-medium text-brand-600">
          Administration
        </p>

        <h1 className="mt-1 text-2xl font-bold text-heading">
          {pageTitle}
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage, review, and monitor courses submitted by instructors.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Courses"
          value={stats.total}
          icon={BookOpen}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Pending Review"
          value={stats.pending}
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Published"
          value={stats.published}
          icon={GraduationCap}
          iconClass="bg-green-50 text-green-600"
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={BookOpen}
          iconClass="bg-red-50 text-red-600"
        />
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search courses or instructors..."
          className="w-full rounded-xl border border-border bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      {/* Filters */}
      <AdminCourseFilters
        activeStatus={activeStatus}
        onStatusChange={setActiveStatus}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        categories={categories}
      />

      {/* Course List */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-heading">
            Courses
          </h2>

          <p className="text-sm text-muted">
            {filteredCourses.length} courses found
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-5 xl:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-52 animate-pulse rounded-2xl bg-slate-100"
              />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid gap-5 xl:grid-cols-2">
            {filteredCourses.map((course) => (
              <AdminCourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-white px-6 py-12 text-center">
            <BookOpen
              size={32}
              className="mx-auto text-muted"
            />

            <h3 className="mt-3 font-semibold text-heading">
              No courses found
            </h3>

            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ title, value, icon: Icon, iconClass }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{title}</p>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold text-heading">
        {value}
      </p>
    </div>
  )
}

export default AdminCoursesPage
