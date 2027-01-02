
import { useEffect, useMemo, useState } from 'react'
import { BookOpen, Clock3, GraduationCap, Search } from 'lucide-react'

import AdminCourseCard from '../components/courses/AdminCourseCard'
import AdminCourseFilters from '../components/courses/AdminCourseFilters'
import {
  getAdminCourses,
} from '../services/adminCourseService'

function AdminCoursesPage({ defaultStatus = 'All', pageTitle = 'All Courses' }) {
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
  const [selectedStatus, setSelectedStatus] = useState(defaultStatus)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => [...new Set(courses.map((course) => course.category))].sort(),
    [courses]
  )

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(query) ||
        course.instructor.name.toLowerCase().includes(query) ||
        course.instructor.email.toLowerCase().includes(query)

      const matchesStatus =
        selectedStatus === 'All' || course.status === selectedStatus

      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory

      return matchesSearch && matchesStatus && matchesCategory
    })
  }, [courses, searchQuery, selectedStatus, selectedCategory])

  const pendingCount = courses.filter((course) => course.status === 'Pending').length
  const publishedCount = courses.filter((course) => course.status === 'Published').length

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-brand-600">Course management</p>
        <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
          {pageTitle}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Review, manage and monitor courses submitted to Learnify.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Total courses</p>
            <BookOpen className="text-brand-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">{courses.length}</p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Pending review</p>
            <Clock3 className="text-amber-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">{pendingCount}</p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Published courses</p>
            <GraduationCap className="text-emerald-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">{publishedCount}</p>
        </div>
      </div>

      <AdminCourseFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
      />

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-heading">Course records</h2>
        <p className="text-sm text-muted">
          {filteredCourses.length} result{filteredCourses.length === 1 ? '' : 's'}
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
            <AdminCourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-14 text-center">
          <Search className="mx-auto text-muted" size={30} />
          <h3 className="mt-4 font-semibold text-heading">No courses found</h3>
          <p className="mt-2 text-sm text-muted">
            Try changing your search term or filters.
          </p>
        </div>
      )}
    </div>
  )
}

export default AdminCoursesPage
