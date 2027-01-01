
import {
  adminDashboardStats,
  adminRevenueData,
  adminCourseStatusData,
  adminRecentActivities,
} from '../../../data/adminDashboard'

import AdminWelcome from '../components/dashboard/AdminWelcome'
import AdminStatCard from '../components/dashboard/AdminStatCard'
import AdminRevenueChart from '../components/dashboard/AdminRevenueChart'
import AdminCourseStatusChart from '../components/dashboard/AdminCourseStatusChart'
import AdminRecentActivity from '../components/dashboard/AdminRecentActivity'

function AdminDashboardPage() {
  return (
    <div className="space-y-7">
      <AdminWelcome />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminDashboardStats.map((stat) => (
          <AdminStatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AdminRevenueChart data={adminRevenueData} />
        </div>

        <AdminCourseStatusChart data={adminCourseStatusData} />
      </section>

      <AdminRecentActivity activities={adminRecentActivities} />
    </div>
  )
}

export default AdminDashboardPage
