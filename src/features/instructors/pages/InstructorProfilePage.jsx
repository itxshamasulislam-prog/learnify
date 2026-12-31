
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Star,
  Users,
  BriefcaseBusiness,
} from 'lucide-react'

import { instructors } from '../../../data/instructors'
import { courses } from '../../../data/courses'
import CourseCard from '../../../components/shared/CourseCard'

function InstructorProfilePage() {
  const { slug } = useParams()

  const instructor = instructors.find(
    (item) => item.slug === slug
  )

  if (!instructor) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-4">
        <div className="text-center">
          <GraduationCap
            size={44}
            className="mx-auto text-brand-600"
          />

          <h1 className="mt-4 text-2xl font-bold text-heading">
            Instructor not found
          </h1>

          <p className="mt-2 text-sm text-body">
            The instructor profile you're looking for doesn't exist.
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <ArrowLeft size={17} />
            Explore courses
          </Link>
        </div>
      </main>
    )
  }

  const instructorCourses = courses.filter(
    (course) => course.instructor === instructor.name
  )

  return (
    <main className="min-h-screen bg-background">
      {/* Profile Hero */}
      <section className="border-b border-border bg-brand-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-body hover:text-brand-600"
          >
            <ArrowLeft size={17} />
            Back to courses
          </Link>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-white bg-brand-600 text-3xl font-bold text-white shadow-md">
              {instructor.initials}
            </div>

            <div>
              <p className="font-semibold text-brand-600">
                Learn from experienced instructors
              </p>

              <h1 className="mt-2 text-3xl font-bold text-heading sm:text-4xl">
                {instructor.name}
              </h1>

              <p className="mt-2 text-body">
                {instructor.title}
              </p>

              <p className="mt-2 text-sm text-muted">
                {instructor.location}
              </p>
            </div>
          </div>

          {/* Instructor Statistics */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard
              icon={Star}
              label="Instructor rating"
              value={`${instructor.rating}/5`}
            />

            <StatCard
              icon={Users}
              label="Total students"
              value={instructor.totalStudents.toLocaleString()}
            />

            <StatCard
              icon={BookOpen}
              label="Published courses"
              value={instructorCourses.length}
            />

            <StatCard
              icon={BriefcaseBusiness}
              label="Experience"
              value={instructor.experience}
            />
          </div>
        </div>
      </section>

      {/* Instructor Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-heading">
              About the instructor
            </h2>

            <p className="mt-4 leading-7 text-body">
              {instructor.bio}
            </p>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-heading">
                Areas of expertise
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {instructor.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-white px-3 py-2 text-sm font-medium text-body"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Published Courses */}
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-brand-600">
  Explore the instructor's content
</p>

                <h2 className="mt-2 text-2xl font-bold text-heading">
                  Published Courses
                </h2>
              </div>

              <span className="text-sm text-muted">
              {instructorCourses.length}{' '}
               {instructorCourses.length === 1 ? 'course' : 'courses'}
             </span>
            </div>

            {instructorCourses.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {instructorCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-white p-8 text-center">
                <BookOpen
                  size={32}
                  className="mx-auto text-muted"
                />

                <h3 className="mt-3 font-semibold text-heading">
                  No published courses yet
                </h3>

                <p className="mt-2 text-sm text-body">
                  This instructor hasn't published any courses yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-border bg-white p-4">
      <div className="flex items-center gap-2 text-brand-600">
        <Icon size={18} />
        <span className="text-xs font-medium text-body">
          {label}
        </span>
      </div>

      <p className="mt-3 text-xl font-bold text-heading">
        {value}
      </p>
    </div>
  )
}

export default InstructorProfilePage
