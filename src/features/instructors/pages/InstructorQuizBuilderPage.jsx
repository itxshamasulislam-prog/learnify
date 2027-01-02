
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Clock3,
  FileQuestion,
  Plus,
  Settings2,
  Trash2,
} from 'lucide-react'

import supabase from '../../../lib/supabase'
import instructorCourseService from '../services/instructorCourseService'

import QuizForm from '../components/quizzes/QuizForm'
import QuizQuestionCard from '../components/quizzes/QuizQuestionCard'
import QuizQuestionForm from '../components/quizzes/QuizQuestionForm'

export default function InstructorQuizBuilderPage() {
  const { slug } = useParams()

  const [course, setCourse] = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [activeQuizId, setActiveQuizId] = useState(null)

  useEffect(() => {
    let isMounted = true

    const loadBuilder = async () => {
      const courseData = await instructorCourseService.getCourseBySlug(slug)
      if (!isMounted) return

      setCourse(courseData)
      if (!courseData) return

      const { data: quizRows } = await supabase
        .from('quizzes')
        .select(`
          id,title,passing_score,duration_minutes,published,
          questions:quiz_questions(
            id,question_text,position,
            options:quiz_options(id,option_text,position,is_correct)
          )
        `)
        .eq('course_id', courseData.id)
        .order('created_at', { ascending: true })

      const normalized = (quizRows || []).map((quiz) => ({
        id: quiz.id,
        title: quiz.title,
        description: '',
        timeLimit: quiz.duration_minutes || 20,
        passingScore: quiz.passing_score,
        questions: (quiz.questions || [])
          .sort((a, b) => a.position - b.position)
          .map((question) => {
            const options = (question.options || []).sort(
              (a, b) => a.position - b.position,
            )

            return {
              id: question.id,
              question: question.question_text,
              options: options.map((option) => option.option_text),
              correctAnswer: Math.max(
                0,
                options.findIndex((option) => option.is_correct),
              ),
            }
          }),
      }))

      setQuizzes(normalized)
      setActiveQuizId(normalized[0]?.id || null)
    }

    loadBuilder()

    return () => {
      isMounted = false
    }
  }, [slug])

  const [showQuizForm, setShowQuizForm] = useState(false)
  const [showQuestionForm, setShowQuestionForm] = useState(false)
  const [editingQuiz, setEditingQuiz] = useState(null)
  const [editingQuestion, setEditingQuestion] = useState(null)

  const activeQuiz = quizzes.find((quiz) => quiz.id === activeQuizId)

  if (!course) {
    return (
      <div className="rounded-2xl border border-border bg-white p-10 text-center">
        <h2 className="text-xl font-semibold text-heading">
          Course Not Found
        </h2>
        <p className="mt-2 text-sm text-muted">
          The course you are looking for does not exist.
        </p>
        <Link
          to="/instructor/courses"
          className="mt-5 inline-flex rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
        >
          Back to My Courses
        </Link>
      </div>
    )
  }

  const openCreateQuiz = () => {
    setEditingQuiz(null)
    setShowQuizForm(true)
  }

  const openEditQuiz = () => {
    setEditingQuiz(activeQuiz)
    setShowQuizForm(true)
  }

  const saveQuiz = async (values) => {
    if (editingQuiz) {
      await supabase
        .from('quizzes')
        .update({
          title: values.title,
          passing_score: values.passingScore,
          duration_minutes: values.timeLimit,
          published: true,
        })
        .eq('id', editingQuiz.id)

      setQuizzes((prev) =>
        prev.map((quiz) =>
          quiz.id === editingQuiz.id
            ? { ...quiz, ...values }
            : quiz
        )
      )
    } else {
      const { data, error } = await supabase
        .from('quizzes')
        .insert({
          course_id: course.id,
          title: values.title,
          passing_score: values.passingScore,
          duration_minutes: values.timeLimit,
          published: true,
        })
        .select('id,title,passing_score,duration_minutes')
        .single()

      if (error) return

      const newQuiz = {
        id: data.id,
        title: data.title,
        description: values.description || '',
        timeLimit: data.duration_minutes,
        passingScore: data.passing_score,
        questions: [],
      }

      setQuizzes((prev) => [...prev, newQuiz])
      setActiveQuizId(newQuiz.id)
    }

    setShowQuizForm(false)
    setEditingQuiz(null)
  }

  const deleteQuiz = async (quizId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this quiz?'
    )

    if (!confirmed) return

    await supabase.from('quizzes').delete().eq('id', quizId)

    const remainingQuizzes = quizzes.filter(
      (quiz) => quiz.id !== quizId
    )

    setQuizzes(remainingQuizzes)

    if (activeQuizId === quizId) {
      setActiveQuizId(remainingQuizzes[0]?.id || null)
    }
  }

  const openCreateQuestion = () => {
    setEditingQuestion(null)
    setShowQuestionForm(true)
  }

  const openEditQuestion = (question) => {
    setEditingQuestion(question)
    setShowQuestionForm(true)
  }

  const saveQuestion = async (values) => {
    if (!activeQuiz) return

    if (editingQuestion) {
      const { error: questionError } = await supabase
        .from('quiz_questions')
        .update({ question_text: values.question })
        .eq('id', editingQuestion.id)

      if (questionError) return

      await supabase
        .from('quiz_options')
        .delete()
        .eq('question_id', editingQuestion.id)

      await supabase.from('quiz_options').insert(
        values.options.map((option, index) => ({
          question_id: editingQuestion.id,
          option_key: String.fromCharCode(65 + index),
          option_text: option,
          is_correct: index === values.correctAnswer,
          position: index,
        })),
      )

      setQuizzes((previous) =>
        previous.map((quiz) =>
          quiz.id === activeQuiz.id
            ? {
                ...quiz,
                questions: quiz.questions.map((question) =>
                  question.id === editingQuestion.id
                    ? { ...question, ...values }
                    : question,
                ),
              }
            : quiz,
        ),
      )
    } else {
      const { data: questionData, error: questionError } = await supabase
        .from('quiz_questions')
        .insert({
          quiz_id: activeQuiz.id,
          question_text: values.question,
          position: activeQuiz.questions.length,
        })
        .select('id')
        .single()

      if (questionError) return

      await supabase.from('quiz_options').insert(
        values.options.map((option, index) => ({
          question_id: questionData.id,
          option_key: String.fromCharCode(65 + index),
          option_text: option,
          is_correct: index === values.correctAnswer,
          position: index,
        })),
      )

      setQuizzes((previous) =>
        previous.map((quiz) =>
          quiz.id === activeQuiz.id
            ? {
                ...quiz,
                questions: [
                  ...quiz.questions,
                  { id: questionData.id, ...values },
                ],
              }
            : quiz,
        ),
      )
    }

    setShowQuestionForm(false)
    setEditingQuestion(null)
  }

  const deleteQuestion = async (questionId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this question?'
    )

    if (!confirmed) return

    await supabase.from('quiz_questions').delete().eq('id', questionId)

    setQuizzes((prev) =>
      prev.map((quiz) =>
        quiz.id === activeQuizId
          ? {
              ...quiz,
              questions: quiz.questions.filter(
                (question) => question.id !== questionId
              ),
            }
          : quiz
      )
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to={`/instructor/courses/${course.slug}/curriculum`}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-brand-600"
        >
          <ArrowLeft size={16} />
          Back to Curriculum
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm text-muted">{course.title}</p>
            <h1 className="text-2xl font-bold text-heading">
              Quiz Management
            </h1>
            <p className="mt-1 text-sm text-muted">
              Create quizzes and manage questions for your course.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateQuiz}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            <Plus size={18} />
            Create Quiz
          </button>
        </div>
      </div>

      {quizzes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <FileQuestion size={27} />
          </div>

          <h2 className="text-lg font-semibold text-heading">
            No quizzes created yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Create your first quiz to check students' understanding of this course.
          </p>

          <button
            type="button"
            onClick={openCreateQuiz}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
          >
            <Plus size={17} />
            Create Your First Quiz
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-border bg-white p-4">
            <h2 className="mb-4 text-sm font-semibold text-heading">
              Course Quizzes ({quizzes.length})
            </h2>

            <div className="space-y-2">
              {quizzes.map((quiz) => (
                <button
                  key={quiz.id}
                  type="button"
                  onClick={() => setActiveQuizId(quiz.id)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    activeQuizId === quiz.id
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-border hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-semibold text-heading">
                    {quiz.title}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {quiz.questions.length} questions
                  </p>
                </button>
              ))}
            </div>
          </aside>

          {activeQuiz && (
            <div className="min-w-0 space-y-5">
              <div className="rounded-2xl border border-border bg-white p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold text-heading">
                      {activeQuiz.title}
                    </h2>

                    <p className="mt-2 text-sm text-muted">
                      {activeQuiz.description || 'No description added.'}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
                      <span className="inline-flex items-center gap-2">
                        <FileQuestion size={16} />
                        {activeQuiz.questions.length} Questions
                      </span>

                      <span className="inline-flex items-center gap-2">
                        <Clock3 size={16} />
                        {activeQuiz.timeLimit} Minutes
                      </span>

                      <span>
                        Passing Score: {activeQuiz.passingScore}%
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={openEditQuiz}
                      className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm font-medium text-heading hover:bg-slate-50"
                    >
                      <Settings2 size={16} />
                      Settings
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteQuiz(activeQuiz.id)}
                      className="rounded-xl border border-border p-2.5 text-muted hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete quiz"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-heading">
                    Questions
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Manage the questions and correct answers.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openCreateQuestion}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
                >
                  <Plus size={17} />
                  Add Question
                </button>
              </div>

              {activeQuiz.questions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center">
                  <FileQuestion
                    size={30}
                    className="mx-auto text-muted"
                  />
                  <h3 className="mt-3 font-semibold text-heading">
                    No questions added
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Start building your quiz by adding a question.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeQuiz.questions.map((question, index) => (
                    <QuizQuestionCard
                      key={question.id}
                      question={question}
                      index={index}
                      onEdit={() => openEditQuestion(question)}
                      onDelete={() => deleteQuestion(question.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {showQuizForm && (
        <QuizForm
          quiz={editingQuiz}
          onSave={saveQuiz}
          onClose={() => {
            setShowQuizForm(false)
            setEditingQuiz(null)
          }}
        />
      )}

      {showQuestionForm && (
        <QuizQuestionForm
          question={editingQuestion}
          onSave={saveQuestion}
          onClose={() => {
            setShowQuestionForm(false)
            setEditingQuestion(null)
          }}
        />
      )}
    </div>
  )
}
