import {
  BookOpen,
  CalendarDays,
  Clock3,
  GraduationCap,
} from 'lucide-react'

function ProfileHeader({ profile }) {
  const initials = profile.fullName
    .split(' ')
    .map((name) => name[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const stats = [
    {
      label: 'Enrolled Courses',
      value: profile.enrolledCourses,
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Completed Courses',
      value: profile.completedCourses,
      icon: GraduationCap,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Learning Hours',
      value: profile.learningHours,
      icon: Clock3,
      color: 'bg-amber-50 text-amber-600',
    },
  ]

  return (
    <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600">
          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.fullName}
              className="h-full w-full object-cover"
            />
          ) : (
            initials
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-heading">
            {profile.fullName}
          </h2>

          <p className="mt-1 text-sm text-muted">
            {profile.email}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} />
              Joined {profile.joinedDate}
            </span>

            <span className="hidden text-slate-300 sm:inline">•</span>

            <span className="rounded-full bg-indigo-50 px-3 py-1 font-medium text-indigo-600">
              Student Account
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-lg border border-border p-4"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.color}`}
              >
                <Icon size={19} />
              </div>

              <div>
                <p className="text-xl font-bold text-heading">
                  {stat.value}
                </p>
                <p className="text-xs text-muted">{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ProfileHeader