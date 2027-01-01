
import {
  Award,
  BookOpenCheck,
  ChartNoAxesCombined,
  Target,
} from 'lucide-react'

const statIcons = {
  attempted: BookOpenCheck,
  passed: Award,
  average: ChartNoAxesCombined,
  success: Target,
}

function QuizResultStats({ stats }) {
  const items = [
    {
      id: 'attempted',
      label: 'Quizzes Attempted',
      value: stats.totalAttempted,
      description: 'Total quiz attempts',
      icon: statIcons.attempted,
      iconStyle: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'passed',
      label: 'Quizzes Passed',
      value: stats.totalPassed,
      description: 'Successfully completed',
      icon: statIcons.passed,
      iconStyle: 'bg-emerald-50 text-emerald-600',
    },
    {
      id: 'average',
      label: 'Average Score',
      value: `${stats.averageScore}%`,
      description: 'Across all attempts',
      icon: statIcons.average,
      iconStyle: 'bg-violet-50 text-violet-600',
    },
    {
      id: 'success',
      label: 'Pass Rate',
      value: `${stats.passRate}%`,
      description: 'Of attempted quizzes',
      icon: statIcons.success,
      iconStyle: 'bg-amber-50 text-amber-600',
    },
  ]

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon

        return (
          <article
            key={item.id}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconStyle}`}
              >
                <Icon size={21} />
              </div>

              <span className="text-xs font-medium text-muted">
                Overview
              </span>
            </div>

            <p className="mt-5 text-sm font-medium text-muted">
              {item.label}
            </p>

            <h3 className="mt-1 text-2xl font-bold text-heading">
              {item.value}
            </h3>

            <p className="mt-1 text-xs text-muted">
              {item.description}
            </p>
          </article>
        )
      })}
    </section>
  )
}

export default QuizResultStats
