
import { useEffect, useState } from 'react'
import adminDashboardService from '../services/adminDashboardService'

import AdminWelcome from '../components/dashboard/AdminWelcome'
import AdminStatCard from '../components/dashboard/AdminStatCard'
import AdminRevenueChart from '../components/dashboard/AdminRevenueChart'
import AdminCourseStatusChart from '../components/dashboard/AdminCourseStatusChart'
import AdminRecentActivity from '../components/dashboard/AdminRecentActivity'

function AdminDashboardPage() {
  const [stats, setStats] = useState([])
  const [revenueData, setRevenueData] = useState([])
  const [courseStatusData, setCourseStatusData] = useState([])
  const [recentActivities, setRecentActivities] = useState([])

  useEffect(() => {
    let isMounted = true

    adminDashboardService
      .getDashboard()
      .then((dashboard) => {
        if (!isMounted) return
        setStats(dashboard.stats)
        setRevenueData(dashboard.revenueData)
        setCourseStatusData(dashboard.courseStatusData)
        setRecentActivities(dashboard.recentActivities)
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="space-y-7">
      <AdminWelcome />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <AdminStatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AdminRevenueChart data={revenueData} />
        </div>

        <AdminCourseStatusChart data={courseStatusData} />
      </section>

      <AdminRecentActivity activities={recentActivities} />
    </div>
  )
}

export default AdminDashboardPage
