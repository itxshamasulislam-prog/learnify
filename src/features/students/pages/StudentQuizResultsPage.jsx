
import { useEffect, useMemo, useState } from 'react'
import { ClipboardCheck, Search } from 'lucide-react'

import studentService from '../services/studentService'
import QuizResultStats from '../components/quizzes/QuizResultStats'
import QuizResultCard from '../components/quizzes/QuizResultCard'
import QuizScoreChart from '../components/quizzes/QuizScoreChart'

function StudentQuizResultsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [studentQuizResults, setStudentQuizResults] = useState([])

  useEffect(() => {
    let isMounted = true

    studentService
      .getQuizAttempts()
      .then((attempts) => {
        if (isMounted) setStudentQuizResults(attempts)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const stats = useMemo(() => {
    const totalAttempted = studentQuizResults.length
    const totalPassed = studentQuizResults.filter(
      (result) => result.status === 'passed',
    ).length

    const totalScore = studentQuizResults.reduce(
      (sum, result) => sum + result.score,
      0,
    )

    return {
      totalAttempted,
      totalPassed,
      averageScore: totalAttempted
        ? Math.round(totalScore / totalAttempted)
        : 0,
      passRate: totalAttempted
        ? Math.round((totalPassed / totalAttempted) * 100)
        : 0,
    }
  }, [])

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return studentQuizResults.filter((result) => {
      const matchesFilter =
        activeFilter === 'all' || result.status === activeFilter

      const matchesSearch =
        !query ||
        result.quizTitle.toLowerCase().includes(query) ||
        result.courseTitle.toLowerCase().includes(query) ||
        result.category.toLowerCase().includes(query)

      return matchesFilter && matchesSearch
    })
  }, [activeFilter, searchQuery])

  const filters = [
    { label: 'All Results', value: 'all' },
    { label: 'Passed', value: 'passed' },
    { label: 'Failed', value: 'failed' },
  ]

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <ClipboardCheck size={21} />
            </div>

            <h1 className="text-2xl font-bold text-heading">
              Quiz Results
            </h1>
          </div>

          <p className="mt-2 text-sm text-muted">
            Review your quiz attempts and track your learning performance.
          </p>
        </div>
      </header>

      <QuizResultStats stats={stats} />

      <QuizScoreChart results={studentQuizResults} />

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-heading">
            Quiz History
          </h2>
          <p className="mt-1 text-sm text-muted">
            View and review your previous quiz attempts.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter.value
                    ? 'bg-brand-600 text-white'
                    : 'border border-border bg-white text-body hover:bg-slate-50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search quiz or course..."
              className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        {filteredResults.length > 0 ? (
          <div className="grid gap-4">
            {filteredResults.map((result) => (
              <QuizResultCard key={result.id} result={result} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-muted">
              <ClipboardCheck size={22} />
            </div>

            <h3 className="mt-4 font-semibold text-heading">
              No quiz results found
            </h3>

            <p className="mt-1 text-sm text-muted">
              Try another search term or change the selected filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveFilter('all')
              }}
              className="mt-4 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default StudentQuizResultsPage
