
import { useEffect, useState } from 'react'
import useAuth from '../../auth/hooks/useAuth'
import instructorDashboardService from '../services/instructorDashboardService'

import InstructorWelcome from '../components/dashboard/InstructorWelcome'
import InstructorStats from '../components/dashboard/InstructorStats'
import InstructorCoursePerformance from '../components/dashboard/InstructorCoursePerformance'
import InstructorRecentActivity from '../components/dashboard/InstructorRecentActivity'

function InstructorDashboardPage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({ name: user?.name || 'Instructor' })
  const [stats, setStats] = useState([])
  const [coursePerformance, setCoursePerformance] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (!user?.id) return

    let isMounted = true

    instructorDashboardService
      .getDashboard(user)
      .then((dashboard) => {
        if (!isMounted) return
        setProfile(dashboard.profile)
        setStats(dashboard.stats)
        setCoursePerformance(dashboard.coursePerformance)
        setRecentActivities(dashboard.recentActivities)
        setLoadError('')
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
    return (
      <div className="grid gap-6">
        <div className="h-44 animate-pulse rounded-xl bg-slate-200" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-32 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {loadError}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome Section */}
      <InstructorWelcome instructor={profile} />

      {/* Statistics */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-heading">
            Dashboard Overview
          </h2>
          <p className="mt-1 text-sm text-muted">
            Here's how your teaching business is performing.
          </p>
        </div>

        <InstructorStats stats={stats} />
      </div>

      {/* Course Performance and Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <InstructorCoursePerformance
            courses={coursePerformance}
          />
        </div>

        <div className="xl:col-span-1">
          <InstructorRecentActivity
            activities={recentActivities}
          />
        </div>
      </div>
    </div>
  )
}

export default InstructorDashboardPage
