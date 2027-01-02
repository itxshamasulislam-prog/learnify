import { useEffect, useState } from 'react'
import useAuth from '../../auth/hooks/useAuth'
import studentDashboardService from '../services/studentDashboardService'
import {
  Award,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  PlayCircle,
  TrendingUp,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const statIcons = {
  book: BookOpen,
  completed: CheckCircle2,
  clock: Clock3,
  certificate: Award,
}

function StudentDashboardPage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({ name: user?.name || 'Student' })
  const [studentDashboardStats, setStudentDashboardStats] = useState([])
  const [continueLearningCourses, setContinueLearningCourses] = useState([])
  const [recentLearningActivity, setRecentLearningActivity] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (!user?.id) return

    let isMounted = true

    studentDashboardService
      .getDashboard(user)
      .then((dashboard) => {
        if (!isMounted) return
        setProfile(dashboard.profile)
        setStudentDashboardStats(dashboard.stats)
        setContinueLearningCourses(dashboard.continueLearningCourses)
        setRecentLearningActivity(dashboard.recentLearningActivity)
      })
      .catch((error) => {
        if (isMounted) setLoadError(error.message || 'Unable to load dashboard')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [user])

  if (isLoading) {
    return <div className="h-64 animate-pulse rounded-xl bg-slate-100" />
  }

  if (loadError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {loadError}
      </div>
    )
  }
  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-brand-600">
            Welcome back!
          </p>

          <h2 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
            Hello, {profile.name}!
          </h2>

          <p className="mt-2 text-sm text-body">
            Keep learning and make progress towards your goals.
          </p>
        </div>

        <Link
          to="/courses"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Explore Courses
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-heading">
            Your Learning Overview
          </h2>

          <p className="mt-1 text-sm text-body">
            Here's a summary of your learning activities.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {studentDashboardStats.map((stat) => {
            const Icon = statIcons[stat.icon]

            return (
              <div
                key={stat.id}
                className="rounded-xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon size={21} />
                  </div>

                  <TrendingUp
                    size={18}
                    className="text-emerald-500"
                  />
                </div>

                <p className="mt-5 text-2xl font-bold text-heading">
                  {stat.value}
                </p>

                <p className="mt-1 text-sm font-semibold text-heading">
                  {stat.label}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Continue Learning */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-heading">
              Continue Learning
            </h2>

            <p className="mt-1 text-sm text-body">
              Pick up where you left off.
            </p>
          </div>

          <Link
            to="/student/courses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline"
          >
            View all courses
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {continueLearningCourses.map((course) => (
            <article
              key={course.id}
              className="overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Course Visual */}
              <div className="flex h-36 items-center justify-center bg-brand-50">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${course.color}`}
                >
                  <BookOpen size={32} />
                </div>
              </div>

              <div className="p-5">

                <span className="text-xs font-semibold text-brand-600">
                  {course.category}
                </span>

                <h3 className="mt-2 line-clamp-2 font-bold text-heading">
                  {course.title}
                </h3>

                <p className="mt-2 text-xs text-muted">
                  Instructor: {course.instructor}
                </p>

                {/* Progress */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-body">
                      Learning progress
                    </span>

                    <span className="font-bold text-brand-600">
                      {course.progress}%
                    </span>
                  </div>

                  <div
                    className="h-2 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label={`${course.title} progress`}
                    aria-valuenow={course.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-brand-600 transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-muted">
                    {course.completedLessons} of {course.totalLessons} lessons completed
                  </p>
                </div>

                {/* Next Lesson */}
                <div className="mt-5 rounded-lg bg-slate-50 p-3">
                  <p className="text-xs font-semibold text-body">
                    Continue with
                  </p>

                  <p className="mt-1 text-sm font-medium text-heading">
                    {course.nextLesson}
                  </p>
                </div>

                <Link
  to={`/student/learn/${course.slug}`}
  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
>
  <PlayCircle size={17} />
  Continue Learning
</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recent Learning Activity */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-heading">
            Recent Learning Activity
          </h2>

          <p className="mt-1 text-sm text-body">
            Review your latest learning sessions.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-white">
          {recentLearningActivity.map((activity, index) => (
            <div
              key={activity.id}
              className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${
                index !== recentLearningActivity.length - 1
                  ? 'border-b border-border'
                  : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <PlayCircle size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-heading">
                    {activity.title}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {activity.course}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pl-13 text-xs text-muted sm:pl-0">
                <span>{activity.date}</span>

                <span className="inline-flex items-center gap-1">
                  <Clock3 size={14} />
                  {activity.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Motivation */}
      <section className="rounded-xl bg-brand-600 p-6 text-white sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Award size={23} />

              <span className="text-sm font-semibold text-indigo-100">
                Your learning journey
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold sm:text-2xl">
              Every lesson takes you forward!
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
              Stay consistent, complete your courses and build skills
              that help you achieve your goals.
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-600 transition hover:bg-indigo-50"
          >
            Discover Courses
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </div>
  )
}

export default StudentDashboardPage
