
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  PlayCircle,
  Star,
  Users,
  ArrowRight,
} from 'lucide-react'

import { courses } from '../../../data/courses'
import { instructors } from '../../../data/instructors'

import {
  courseDetails,
  defaultCourseDetails,
} from '../data/courseDetails'

import CurriculumSection from '../components/CurriculumSection'

function CourseDetailsPage() {
  const { slug } = useParams()
  const [activeTab, setActiveTab] = useState('overview')

  const course = courses.find((item) => item.slug === slug)

  if (!course) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-4">
        <div className="text-center">
          <BookOpen
            size={42}
            className="mx-auto text-brand-600"
          />

          <h1 className="mt-4 text-2xl font-bold text-heading">
            Course not found
          </h1>

          <p className="mt-2 text-sm text-body">
            The course you are looking for does not exist.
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

  const details = courseDetails[course.slug] || defaultCourseDetails

  const instructor = instructors.find(
    (item) => item.name === course.instructor
  )

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'instructor', label: 'Instructor' },
  ]

  return (
    <main className="min-h-screen bg-background">

      {/* Course Hero */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">

          <div>
            <Link
              to="/courses"
              className="mb-7 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to courses
            </Link>

            <span className="inline-flex rounded-full bg-brand-600/20 px-3 py-1 text-xs font-semibold text-indigo-200">
              {course.category}
            </span>

            <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
              {course.title}
            </h1>

            <p className="mt-5 max-w-2xl leading-7 text-slate-300">
              {details.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">

              <span className="inline-flex items-center gap-2">
                <Star
                  size={17}
                  className="fill-amber-400 text-amber-400"
                />

                <strong className="text-white">
                  {course.rating}
                </strong>

                ({course.reviewsCount} reviews)
              </span>

              <span className="inline-flex items-center gap-2">
                <Users size={17} />
                {course.studentsCount.toLocaleString()} students
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock3 size={17} />
                {course.duration}
              </span>
            </div>

            {/* Instructor Profile Link */}
            <p className="mt-5 text-sm text-slate-300">
              Created by{' '}

              {instructor ? (
                <Link
                  to={`/instructors/${instructor.slug}`}
                  className="font-semibold text-white underline-offset-4 hover:text-indigo-300 hover:underline"
                >
                  {course.instructor}
                </Link>
              ) : (
                <strong className="text-white">
                  {course.instructor}
                </strong>
              )}
            </p>
          </div>

          {/* Course Purchase Card */}
          <aside className="self-start overflow-hidden rounded-xl bg-white text-heading shadow-xl">

            <div className="aspect-video overflow-hidden bg-slate-100">
              <img
                src={course.imageUrl}
                alt={course.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5">

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold">
                  {course.price === 0
                    ? 'Free'
                    : `$${course.price.toFixed(2)}`}
                </span>

                {course.originalPrice > course.price && (
                  <span className="text-sm text-muted line-through">
                    ${course.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <button
                type="button"
                disabled
                title="Enrollment will be enabled after authentication and backend integration."
                className="mt-5 w-full cursor-not-allowed rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white opacity-70"
              >
                Enroll Now
              </button>

              <p className="mt-2 text-center text-xs text-muted">
                Enrollment will be available soon.
              </p>

              <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm text-body">

                <div className="flex items-center gap-3">
                  <Clock3 size={17} />
                  {course.duration} of content
                </div>

                <div className="flex items-center gap-3">
                  <PlayCircle size={17} />
                  {course.lessons} lessons
                </div>

                <div className="flex items-center gap-3">
                  <GraduationCap size={17} />
                  {course.level} level
                </div>

                <div className="flex items-center gap-3">
                  <BookOpen size={17} />
                  Self-paced learning
                </div>

              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Course Information */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="border-b border-border">
          <div className="flex flex-wrap gap-6">

            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 px-1 pb-4 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? 'border-brand-600 text-brand-600'
                    : 'border-transparent text-body hover:text-heading'
                }`}
              >
                {tab.label}
              </button>
            ))}

          </div>
        </div>

        <div className="mt-8 max-w-4xl">

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>

              <h2 className="text-2xl font-bold text-heading">
                What you'll learn
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {details.learningOutcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-brand-600"
                    />

                    <p className="text-sm leading-6 text-body">
                      {outcome}
                    </p>
                  </div>
                ))}

              </div>

              <div className="mt-10">

                <h2 className="text-2xl font-bold text-heading">
                  Course description
                </h2>

                <p className="mt-4 leading-7 text-body">
                  {details.description}
                </p>

              </div>
            </div>
          )}

          {/* Curriculum Tab */}
          {activeTab === 'curriculum' && (
            <div>

              <h2 className="text-2xl font-bold text-heading">
                Course curriculum
              </h2>

              <p className="mt-2 text-sm text-body">
                Explore the sections and lessons included in this course.
              </p>

              <div className="mt-6">
                <CurriculumSection
                  sections={details.curriculum}
                />
              </div>

            </div>
          )}

          {/* Instructor Tab */}
          {activeTab === 'instructor' && (
            <div>

              <h2 className="text-2xl font-bold text-heading">
                Your instructor
              </h2>

              <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-white p-5 sm:flex-row sm:items-start">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xl font-bold text-brand-600">
                  {instructor?.initials ||
                    course.instructor
                      .split(' ')
                      .map((name) => name[0])
                      .join('')}
                </div>

                <div className="flex-1">

                  <h3 className="text-lg font-semibold text-heading">
                    {course.instructor}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-body">
                    {instructor?.bio || details.instructorBio}
                  </p>

                  {instructor && (
                    <Link
                      to={`/instructors/${instructor.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      View Instructor Profile
                      <ArrowRight size={16} />
                    </Link>
                  )}

                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </main>
  )
}

export default CourseDetailsPage
