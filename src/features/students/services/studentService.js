import supabase from '../../../lib/supabase'

const getEnrollments = async () => {
  const { data, error } = await supabase
    .from('enrollments')
    .select(`
      id,
      status,
      enrolled_at,
      completed_at,
      course:courses(
        id,title,slug,description,level,duration_text,thumbnail_url,
        instructor:profiles(name)
      )
    `)
    .order('enrolled_at', { ascending: false })

  if (error) throw error

  const enrollments = data || []

  return Promise.all(enrollments.map(async (enrollment) => {
    const course = enrollment.course

    const [lessonsResult, progressResult] = await Promise.all([
      supabase
        .from('lessons')
        .select('id', { count: 'exact', head: true })
        .eq('course_id', course.id),
      supabase
        .from('lesson_progress')
        .select('lesson_id,completed')
        .eq('course_id', course.id)
        .eq('completed', true),
    ])

    const totalLessons = lessonsResult.count || 0
    const completedLessons = progressResult.data?.length || 0

    return {
      id: enrollment.id,
      slug: course.slug,
      title: course.title,
      instructor: course.instructor?.name || 'Unknown Instructor',
      category: 'Course',
      progress:
        totalLessons > 0
          ? Math.round((completedLessons / totalLessons) * 100)
          : 0,
      completedLessons,
      totalLessons,
      nextLesson:
        enrollment.status === 'completed'
          ? 'Course Completed'
          : 'Continue learning',
      level: course.level || 'All Levels',
      duration: course.duration_text || 'Flexible',
      icon: 'code',
      color: 'bg-indigo-100 text-indigo-600',
    }
  }))
}

const getWishlist = async () => {
  const { data, error } = await supabase
    .from('wishlists')
    .select(`
      created_at,
      course:courses(
        id,title,slug,level,price,original_price,duration_text,thumbnail_url,
        instructor:profiles(name),
        category:categories(name)
      )
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return (data || []).map((item, index) => ({
    id: index + 1,
    slug: item.course?.slug,
    title: item.course?.title,
    instructor: item.course?.instructor?.name || 'Unknown Instructor',
    category: item.course?.category?.name || 'Course',
    rating: 0,
    students: 0,
    price: Number(item.course?.price || 0),
    originalPrice: Number(item.course?.original_price || 0),
    level: item.course?.level || 'All Levels',
    duration: item.course?.duration_text || 'Flexible',
    icon: 'code',
    color: 'bg-indigo-100 text-indigo-600',
  }))
}

const getCertificates = async () => {
  const { data, error } = await supabase
    .from('certificates')
    .select(`
      id,
      certificate_number,
      verification_code,
      grade,
      completion_date,
      issued_at,
      course:courses(title,slug,duration_text,instructor:profiles(name)),
      student:profiles(name)
    `)
    .order('issued_at', { ascending: false })

  if (error) throw error

  return (data || []).map((certificate) => ({
    id: certificate.id,
    certificateId: certificate.certificate_number,
    verificationCode: certificate.verification_code,
    courseSlug: certificate.course?.slug,
    courseTitle: certificate.course?.title,
    instructor: certificate.course?.instructor?.name || 'Unknown Instructor',
    studentName: certificate.student?.name || 'Learner',
    category: 'Course',
    completionDate: certificate.completion_date,
    issueDate: certificate.issued_at?.slice(0, 10),
    duration: certificate.course?.duration_text || 'Flexible',
    grade: certificate.grade || 'Completed',
    color: 'bg-indigo-100 text-indigo-600',
  }))
}

const getQuizAttempts = async () => {
  const { data, error } = await supabase
    .from('quiz_attempts')
    .select(`
      id,
      score,
      total_questions,
      correct_answers,
      passing_score,
      status,
      attempted_at,
      quiz:quizzes(title,course:courses(title,slug,category:categories(name)))
    `)
    .order('attempted_at', { ascending: false })

  if (error) throw error

  return (data || []).map((attempt) => ({
    id: attempt.id,
    quizId: attempt.quiz?.id,
    courseSlug: attempt.quiz?.course?.slug,
    courseTitle: attempt.quiz?.course?.title,
    quizTitle: attempt.quiz?.title,
    category: attempt.quiz?.course?.category?.name || 'Course',
    score: Number(attempt.score || 0),
    totalQuestions: Number(attempt.total_questions || 0),
    correctAnswers: Number(attempt.correct_answers || 0),
    incorrectAnswers:
      Number(attempt.total_questions || 0) -
      Number(attempt.correct_answers || 0),
    passingScore: Number(attempt.passing_score || 0),
    status: attempt.status,
    attemptedAt: attempt.attempted_at?.slice(0, 10) || '',
  }))
}

const getQuizAttemptById = async (attemptId) => {
  const { data: attempt, error: attemptError } = await supabase
    .from('quiz_attempts')
    .select(`
      id,
      score,
      total_questions,
      correct_answers,
      passing_score,
      status,
      attempted_at,
      quiz:quizzes(title,course:courses(title,slug,category:categories(name)))
    `)
    .eq('id', attemptId)
    .maybeSingle()

  if (attemptError) throw attemptError
  if (!attempt) return null

  const { data: answers, error: answersError } = await supabase
    .from('quiz_answers')
    .select(`
      is_correct,
      selected_option_id,
      question:quiz_questions(question_text,explanation)
    `)
    .eq('attempt_id', attemptId)

  if (answersError) throw answersError

  const selectedOptionIds = (answers || [])
    .map((answer) => answer.selected_option_id)
    .filter(Boolean)

  let publicOptions = []

  if (selectedOptionIds.length) {
    const { data: optionRows, error: optionsError } = await supabase
      .from('quiz_options_public')
      .select('id,option_text')
      .in('id', selectedOptionIds)

    if (optionsError) throw optionsError
    publicOptions = optionRows || []
  }

  return {
    id: attempt.id,
    courseTitle: attempt.quiz?.course?.title,
    quizTitle: attempt.quiz?.title,
    category: attempt.quiz?.course?.category?.name || 'Course',
    score: Number(attempt.score || 0),
    totalQuestions: Number(attempt.total_questions || 0),
    correctAnswers: Number(attempt.correct_answers || 0),
    incorrectAnswers:
      Number(attempt.total_questions || 0) -
      Number(attempt.correct_answers || 0),
    passingScore: Number(attempt.passing_score || 0),
    status: attempt.status,
    attemptedAt: attempt.attempted_at?.slice(0, 10) || '',
    duration: 'Recorded',
    questions: (answers || []).map((answer, index) => ({
      id: index + 1,
      question: answer.question?.question_text,
      selectedAnswer:
        publicOptions.find((option) => option.id === answer.selected_option_id)
          ?.option_text || 'Unknown answer',
      correctAnswer: null,
      isCorrect: answer.is_correct,
      explanation: answer.question?.explanation,
    })),
  }
}

const removeFromWishlist = async (courseSlug) => {
  const { data: course, error: courseError } = await supabase
    .from('courses')
    .select('id')
    .eq('slug', courseSlug)
    .maybeSingle()

  if (courseError) throw courseError
  if (!course) return

  const { error } = await supabase
    .from('wishlists')
    .delete()
    .eq('course_id', course.id)

  if (error) throw error
}

const clearWishlist = async () => {
  const { error } = await supabase
    .from('wishlists')
    .delete()
    .neq('course_id', '00000000-0000-0000-0000-000000000000')

  if (error) throw error
}

const getLearningCourse = async (slug) => {
  const { data: course, error: courseError } = await supabase
    .from('courses')
    .select(`
      id,title,slug,description,level,duration_text,
      category:categories(name),
      instructor:profiles(name),
      sections:course_sections(id,title,position,lessons(id,title,lesson_type,duration_seconds,video_url,document_url,description,is_preview,position))
    `)
    .eq('slug', slug)
    .maybeSingle()

  if (courseError) throw courseError
  if (!course) return null

  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('lesson_id,completed')
    .eq('course_id', course.id)

  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    instructor: course.instructor?.name || 'Unknown Instructor',
    category: course.category?.name || 'Course',
    description: course.description,
    sections: (course.sections || [])
      .sort((a, b) => a.position - b.position)
      .map((section) => ({
        id: section.id,
        title: section.title,
        lessons: (section.lessons || [])
          .sort((a, b) => a.position - b.position)
          .map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            duration: lesson.duration_seconds
              ? `${Math.floor(lesson.duration_seconds / 60)}:${String(lesson.duration_seconds % 60).padStart(2, '0')}`
              : 'Flexible',
            videoUrl: lesson.video_url,
          })),
      })),
    progressLessonIds: (progress || [])
      .filter((item) => item.completed)
      .map((item) => item.lesson_id),
  }
}

const markLessonComplete = async (courseId, lessonId) => {
  const { data: authData, error: authError } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!authData.user) throw new Error('Authentication required')

  const { data: lesson, error: lessonError } = await supabase
    .from('lessons')
    .select('id')
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .maybeSingle()

  if (lessonError) throw lessonError
  if (!lesson) throw new Error('Lesson not found')

  const { error } = await supabase
    .from('lesson_progress')
    .upsert(
      {
        student_id: authData.user.id,
        course_id: courseId,
        lesson_id: lessonId,
        completed: true,
        completed_at: new Date().toISOString(),
      },
      { onConflict: 'student_id,lesson_id' },
    )

  if (error) throw error
}

const studentService = {
  clearWishlist,
  removeFromWishlist,
  getEnrollments,
  markLessonComplete,
  getLearningCourse,
  getWishlist,
  getCertificates,
  getQuizAttempts,
  getQuizAttemptById,
}

export default studentService
