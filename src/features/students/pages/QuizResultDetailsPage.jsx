
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock3,
  XCircle,
} from 'lucide-react'

import studentService from '../services/studentService'

function QuizResultDetailsPage() {
  const { resultId } = useParams()
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    studentService
      .getQuizAttemptById(resultId)
      .then((attempt) => {
        if (isMounted) setResult(attempt)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [resultId])

  if (isLoading) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-border bg-slate-100" />
    )
  }

  if (!result) {
    return (
      <div className="rounded-2xl border border-border bg-white px-5 py-14 text-center">
        <h1 className="text-xl font-bold text-heading">
          Quiz result not found
        </h1>

        <p className="mt-2 text-sm text-muted">
          This quiz result may not exist or may no longer be available.
        </p>

        <Link
          to="/student/quiz-results"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft size={16} />
          Back to Quiz Results
        </Link>
      </div>
    )
  }

  const isPassed = result.status === 'passed'

  const visibleQuestions = result.questions || []

  return (
    <div className="space-y-7">
      <Link
        to="/student/quiz-results"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-brand-600"
      >
        <ArrowLeft size={17} />
        Back to Quiz Results
      </Link>

      <header>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-600">
              {result.category}
            </p>

            <h1 className="mt-1 text-2xl font-bold text-heading">
              {result.quizTitle}
            </h1>

            <p className="mt-2 text-sm text-muted">
              {result.courseTitle}
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${
              isPassed
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {isPassed ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
            {isPassed ? 'Passed' : 'Failed'}
          </span>
        </div>
      </header>

      <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm text-muted">Your Score</p>
            <h2 className="mt-2 text-3xl font-bold text-heading">
              {result.score}%
            </h2>
          </div>

          <div>
            <p className="text-sm text-muted">Correct Answers</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
              {result.correctAnswers}
              <span className="text-lg text-muted">
                /{result.totalQuestions}
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm text-muted">Passing Score</p>
            <h2 className="mt-2 text-3xl font-bold text-heading">
              {result.passingScore}%
            </h2>
          </div>

          <div>
            <p className="text-sm text-muted">Time Taken</p>
            <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold text-heading">
              <Clock3 size={21} className="text-muted" />
              {result.duration}
            </h2>
          </div>
        </div>

        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-body">Your score</span>
            <span className="font-semibold text-heading">
              {result.score}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${
                isPassed ? 'bg-emerald-500' : 'bg-red-500'
              }`}
              style={{
                width: `${Math.min(100, Math.max(0, result.score))}%`,
              }}
            />
          </div>

          <p className="mt-2 text-xs text-muted">
            You needed {result.passingScore}% to pass this quiz.
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 size={19} />
            <span className="text-sm font-semibold">Correct Answers</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-emerald-700">
            {result.correctAnswers}
          </p>
        </div>

        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <div className="flex items-center gap-2 text-red-700">
            <XCircle size={19} />
            <span className="text-sm font-semibold">Incorrect Answers</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-red-700">
            {result.incorrectAnswers}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-heading">
            Answer Review
          </h2>

          <p className="mt-1 text-sm text-muted">
            Review the questions and understand your answers.
          </p>
        </div>

        {visibleQuestions.length > 0 ? (
          visibleQuestions.map((question, index) => (
            <article
              key={question.id}
              className="rounded-2xl border border-border bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Question {index + 1}
                  </p>

                  <h3 className="mt-2 font-semibold text-heading">
                    {question.question}
                  </h3>
                </div>

                {question.isCorrect ? (
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-emerald-600"
                  />
                ) : (
                  <XCircle
                    size={21}
                    className="shrink-0 text-red-600"
                  />
                )}
              </div>

              <div className="mt-4 space-y-3">
                <div
                  className={`rounded-xl border p-3 ${
                    question.isCorrect
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-red-200 bg-red-50'
                  }`}
                >
                  <p className="text-xs font-semibold text-muted">
                    Your Answer
                  </p>

                  <p className="mt-1 text-sm font-medium text-heading">
                    {question.selectedAnswer}
                  </p>
                </div>

                {!question.isCorrect && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <p className="text-xs font-semibold text-emerald-700">
                      Correct Answer
                    </p>

                    <p className="mt-1 text-sm font-medium text-heading">
                      {question.correctAnswer}
                    </p>
                  </div>
                )}

                {question.explanation && (
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-muted">
                      Explanation
                    </p>

                    <p className="mt-1 text-sm leading-6 text-body">
                      {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-border bg-white p-6 text-sm text-muted">
            Detailed question review is not available for this attempt.
          </div>
        )}
      </section>

      <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <div className="flex items-start gap-3">
          <Award size={23} className="shrink-0 text-brand-600" />

          <div>
            <h3 className="font-semibold text-heading">
              Keep improving your skills
            </h3>

            <p className="mt-1 text-sm leading-6 text-body">
              Review your answers, revisit the course lessons, and continue
              practicing to strengthen your understanding.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuizResultDetailsPage
