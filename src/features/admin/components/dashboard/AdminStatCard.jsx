
import {
  BookOpen,
  GraduationCap,
  Users,
  Wallet,
  TrendingUp,
} from 'lucide-react'

const iconMap = {
  students: GraduationCap,
  instructors: Users,
  courses: BookOpen,
  revenue: Wallet,
}

function AdminStatCard({ stat }) {
  const Icon = iconMap[stat.icon] || BookOpen

  return (
    <div className="rounded-2xl border border-border bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-body">{stat.label}</p>
          <h2 className="mt-3 text-2xl font-bold text-heading">
            {stat.value}
          </h2>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
          <TrendingUp size={14} />
          {stat.change}
        </span>

        <span className="text-xs text-muted">{stat.description}</span>
      </div>
    </div>
  )
}

export default AdminStatCard
