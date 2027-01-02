
import { useEffect, useMemo, useState } from 'react'
import { Plus, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

import instructorCourseService from '../services/instructorCourseService'
import InstructorCourseCard from '../components/courses/InstructorCourseCard'
import InstructorCourseFilters from '../components/courses/InstructorCourseFilters'

function InstructorCoursesPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [instructorCourses, setInstructorCourses] = useState([])

  useEffect(() => {
    let isMounted = true

    instructorCourseService
      .getCourses()
      .then((courses) => {
        if (isMounted) setInstructorCourses(courses)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const filteredCourses = useMemo(() => {
    return instructorCourses.filter((course) => {
      const matchesStatus =
        activeFilter === 'All' || course.status === activeFilter

      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesStatus && matchesSearch
    })
  }, [activeFilter, searchQuery])

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-heading sm:text-3xl">
            My Courses
          </h1>
          <p className="mt-2 text-sm text-muted">
            Create, organize, and manage your courses.
          </p>
        </div>

        <Link
          to="/instructor/courses/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <Plus size={18} />
          Create New Course
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Total Courses',
            value: instructorCourses.length,
          },
          {
            label: 'Published',
            value: instructorCourses.filter(
              (course) => course.status === 'Published',
            ).length,
          },
          {
            label: 'Drafts',
            value: instructorCourses.filter(
              (course) => course.status === 'Draft',
            ).length,
          },
          {
            label: 'Pending Review',
            value: instructorCourses.filter(
              (course) => course.status === 'Pending',
            ).length,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-heading">
              {stat.value.toString().padStart(2, '0')}
            </p>
          </div>
        ))}
      </div>

      <section className="space-y-6">
        <InstructorCourseFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {filteredCourses.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => (
              <InstructorCourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
            <BookOpen className="mx-auto text-muted" size={36} />
            <h2 className="mt-4 text-lg font-semibold text-heading">
              No courses found
            </h2>
            <p className="mt-2 text-sm text-muted">
              Try another search term or change your selected filter.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

export default InstructorCoursesPage
