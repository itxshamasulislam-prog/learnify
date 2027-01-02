
import { useEffect, useMemo, useState } from 'react'
import { Search, Users } from 'lucide-react'

import supabase from '../../../lib/supabase'
import useAuth from '../../auth/hooks/useAuth'
import InstructorEnrollmentCard from '../components/enrollments/InstructorEnrollmentCard'

function InstructorEnrollmentsPage() {
  const { user } = useAuth()
  const [instructorEnrollments, setInstructorEnrollments] = useState([])

  useEffect(() => {
    if (!user?.id) return

    let isMounted = true

    supabase
      .from('enrollments')
      .select(`
        id,
        status,
        enrolled_at,
        student:profiles(name,email),
        course:courses(title,instructor_id)
      `)
      .order('enrolled_at', { ascending: false })
      .then(({ data, error }) => {
        if (!isMounted) return

        if (error) {
          setInstructorEnrollments([])
          return
        }

        const rows = (data || []).filter(
          (item) => item.course?.instructor_id === user.id,
        )

        setInstructorEnrollments(rows.map((item) => {
          const name = item.student?.name || 'Student'

          return {
            id: item.id,
            studentName: name,
            initials: name
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase(),
            email: item.student?.email || '',
            courseTitle: item.course?.title || 'Unknown Course',
            status:
              item.status === 'completed' ? 'Completed' : 'Active',
            enrolledAt: item.enrolled_at?.slice(0, 10) || '',
            progress: item.status === 'completed' ? 100 : 0,
          }
        }))
      })

    return () => {
      isMounted = false
    }
  }, [user])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'Active', 'Completed']

  const filteredEnrollments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return instructorEnrollments.filter((enrollment) => {
      const matchesSearch =
        enrollment.studentName.toLowerCase().includes(query) ||
        enrollment.email.toLowerCase().includes(query) ||
        enrollment.courseTitle.toLowerCase().includes(query)

      const matchesFilter =
        activeFilter === 'All' ||
        enrollment.status === activeFilter

      return matchesSearch && matchesFilter
    })
  }, [searchQuery, activeFilter, instructorEnrollments])

  const totalStudents = instructorEnrollments.length
  const completedStudents = instructorEnrollments.filter(
    (item) => item.status === 'Completed',
  ).length
  const activeStudents = instructorEnrollments.filter(
    (item) => item.status === 'Active',
  ).length

  return (
    <div className="space-y-7 pb-10">
      <div>
        <p className="text-sm font-semibold text-brand-600">
          Student Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
          Enrollments
        </h1>

        <p className="mt-2 text-sm text-muted">
          View your enrolled students and track their course progress.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Enrollments"
          value={totalStudents}
          icon={<Users size={20} />}
        />

        <StatCard
          label="Active Students"
          value={activeStudents}
          icon={<Users size={20} />}
        />

        <StatCard
          label="Completed Courses"
          value={completedStudents}
          icon={<Users size={20} />}
        />
      </div>

      <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search students or courses..."
            className="w-full rounded-xl border border-border py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand-500"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-50 text-muted hover:bg-brand-50 hover:text-brand-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredEnrollments.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredEnrollments.map((enrollment) => (
            <InstructorEnrollmentCard
              key={enrollment.id}
              enrollment={enrollment}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
          <Users size={36} className="mx-auto text-muted" />

          <h3 className="mt-4 font-semibold text-heading">
            No enrollments found
          </h3>

          <p className="mt-2 text-sm text-muted">
            Try changing your search or filter.
          </p>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5">
      <div className="flex items-center gap-3 text-brand-600">
        {icon}
        <span className="text-sm font-medium text-muted">{label}</span>
      </div>

      <p className="mt-3 text-2xl font-bold text-heading">{value}</p>
    </div>
  )
}

export default InstructorEnrollmentsPage
