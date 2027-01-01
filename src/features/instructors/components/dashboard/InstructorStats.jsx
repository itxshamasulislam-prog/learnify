
import {
  BookOpen,
  GraduationCap,
  DollarSign,
  Star,
} from 'lucide-react'

const iconMap = {
  book: BookOpen,
  students: GraduationCap,
  earnings: DollarSign,
  rating: Star,
}

function InstructorStats({ stats }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = iconMap[stat.icon] || BookOpen

        return (
          <article
            key={stat.id}
            className="rounded-xl border border-border bg-white p-5 transition hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-muted">
                  {stat.label}
                </p>

                <h2 className="mt-3 text-2xl font-bold text-heading">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={21} />
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-muted">
              {stat.description}
            </p>
          </article>
        )
      })}
    </section>
  )
}

export default InstructorStats
