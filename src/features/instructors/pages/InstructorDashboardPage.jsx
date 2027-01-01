
import {
  instructorProfile,
  instructorDashboardStats,
  instructorCoursePerformance,
  instructorRecentActivity,
} from '../../../data/instructorDashboard'

import InstructorWelcome from '../components/dashboard/InstructorWelcome'
import InstructorStats from '../components/dashboard/InstructorStats'
import InstructorCoursePerformance from '../components/dashboard/InstructorCoursePerformance'
import InstructorRecentActivity from '../components/dashboard/InstructorRecentActivity'

function InstructorDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome Section */}
      <InstructorWelcome instructor={instructorProfile} />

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

        <InstructorStats stats={instructorDashboardStats} />
      </div>

      {/* Course Performance and Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <InstructorCoursePerformance
            courses={instructorCoursePerformance}
          />
        </div>

        <div className="xl:col-span-1">
          <InstructorRecentActivity
            activities={instructorRecentActivity}
          />
        </div>
      </div>
    </div>
  )
}

export default InstructorDashboardPage
