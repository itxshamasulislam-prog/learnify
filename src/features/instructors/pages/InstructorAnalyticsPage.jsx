import { useEffect, useState } from 'react'
import {
  Activity,
  ChartNoAxesCombined,
} from 'lucide-react'

import AnalyticsOverview from '../components/analytics/AnalyticsOverview'
import EnrollmentChart from '../components/analytics/EnrollmentChart'
import RevenueChart from '../components/analytics/RevenueChart'
import CoursePerformanceTable from '../components/analytics/CoursePerformanceTable'

import instructorAnalyticsService from '../services/instructorAnalyticsService'

function InstructorAnalyticsPage() {
  const [overview, setOverview] = useState([])
  const [enrollmentTrends, setEnrollmentTrends] = useState([])
  const [revenueAnalytics, setRevenueAnalytics] = useState([])
  const [courseAnalytics, setCourseAnalytics] = useState([])
  const [engagementMetrics, setEngagementMetrics] = useState([])

  useEffect(() => {
    let isMounted = true

    Promise.all([
      instructorAnalyticsService.getOverview(),
      instructorAnalyticsService.getEnrollmentTrends(),
      instructorAnalyticsService.getRevenueAnalytics(),
      instructorAnalyticsService.getCourseAnalytics(),
      instructorAnalyticsService.getEngagementMetrics(),
    ]).then(([
      overviewData,
      enrollmentData,
      revenueData,
      courseData,
      engagementData,
    ]) => {
      if (!isMounted) return
      setOverview(overviewData)
      setEnrollmentTrends(enrollmentData)
      setRevenueAnalytics(revenueData)
      setCourseAnalytics(courseData)
      setEngagementMetrics(engagementData)
    })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-600">
            Instructor Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
            Analytics
          </h1>

          <p className="mt-2 text-sm text-muted">
            Monitor your course performance, student engagement, and revenue.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <ChartNoAxesCombined size={24} />
        </div>
      </div>

      {/* Analytics Summary */}
      <AnalyticsOverview data={overview} />

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-2">
        <EnrollmentChart data={enrollmentTrends} />
        <RevenueChart data={revenueAnalytics} />
      </div>

      {/* Course Performance */}
      <CoursePerformanceTable courses={courseAnalytics} />

      {/* Student Engagement */}
      <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <Activity size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-heading">
              Student Engagement
            </h2>

            <p className="mt-1 text-sm text-muted">
              Understand how students interact with your courses.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {engagementMetrics.map((metric) => (
            <div
              key={metric.id}
              className="rounded-xl bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted">
                  {metric.label}
                </p>

                <span className="text-sm font-bold text-heading">
                  {metric.value}%
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-brand-600"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, metric.value),
                    )}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default InstructorAnalyticsPage