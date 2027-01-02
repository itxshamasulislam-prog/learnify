
import supabase from '../../../lib/supabase'

const courseSelect = `
  id,
  title,
  slug,
  description,
  level,
  price,
  original_price,
  duration_text,
  thumbnail_url,
  status,
  rejection_reason,
  suspension_reason,
  submitted_at,
  reviewed_at,
  created_at,
  updated_at,
  category:categories(name),
  instructor:profiles(id,name,email)
`

const normalizeCourse = (course) => ({
  ...course,
  id: course.id,
  status: course.status
    ? course.status.charAt(0).toUpperCase() + course.status.slice(1)
    : 'Draft',
  instructor: {
    name: course.instructor?.name || 'Unknown Instructor',
    email: course.instructor?.email || '',
  },
  category: course.category?.name || 'Uncategorized',
  duration: course.duration_text || 'Flexible',
  totalLessons: 0,
  submittedAt: course.submitted_at?.slice(0, 10) || '',
})

export async function getAdminCourses() {
  const { data, error } = await supabase
    .from('courses')
    .select(courseSelect)
    .order('submitted_at', { ascending: false })

  if (error) throw error

  const courses = (data || []).map(normalizeCourse)

  await Promise.all(courses.map(async (course) => {
    const { count } = await supabase
      .from('lessons')
      .select('id', { count: 'exact', head: true })
      .eq('course_id', course.id)
    course.totalLessons = count || 0
  }))

  return courses
}

async function getCourses() {
  return getAdminCourses()
}

async function getCourseById(courseId) {
  const { data, error } = await supabase
    .from('courses')
    .select(`${courseSelect}, objectives:course_objectives(objective,position), requirements:course_requirements(requirement,position), sections:course_sections(id,title,position,lessons(id,title,lesson_type,duration_seconds,position))`)
    .eq('id', courseId)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  const course = normalizeCourse(data)
  course.learningObjectives = (data.objectives || [])
    .sort((a, b) => a.position - b.position)
    .map((item) => item.objective)
  course.requirements = (data.requirements || [])
    .sort((a, b) => a.position - b.position)
    .map((item) => item.requirement)
  course.curriculum = (data.sections || [])
    .sort((a, b) => a.position - b.position)
    .map((section) => ({
      id: section.id,
      title: section.title,
      lessons: (section.lessons || [])
        .sort((a, b) => a.position - b.position)
        .map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          type: lesson.lesson_type,
          duration: lesson.duration_seconds
            ? `${Math.floor(lesson.duration_seconds / 60)} min`
            : 'Flexible',
        })),
    }))
  course.totalLessons = course.curriculum.reduce(
    (total, section) => total + section.lessons.length,
    0,
  )

  return course
}

async function moderateCourse(courseId, action, reason) {
  const { data, error } = await supabase.rpc('moderate_course', {
    p_course_id: courseId,
    p_action: action,
    p_reason: reason || null,
  })

  if (error) throw error
  return data
}

async function updateCourse(courseId, updates) {
  const { data, error } = await supabase
    .from('courses')
    .update(updates)
    .eq('id', courseId)
    .select(courseSelect)
    .single()

  if (error) throw error
  return normalizeCourse(data)
}

async function approveCourse(courseId) {
  return moderateCourse(courseId, 'approve')
}

async function rejectCourse(courseId, reason) {
  const cleanReason = reason?.trim()

  if (!cleanReason) {
    throw new Error('Please provide a rejection reason.')
  }

  return moderateCourse(courseId, 'reject', cleanReason)
}

async function suspendCourse(courseId, reason) {
  const cleanReason = reason?.trim()

  if (!cleanReason) {
    throw new Error('Please provide a suspension reason.')
  }

  return moderateCourse(courseId, 'suspend', cleanReason)
}

async function restoreCourse(courseId) {
  return moderateCourse(courseId, 'restore')
}

async function publishCourse(courseId) {
  const { data, error } = await supabase.rpc('admin_publish_course', {
    p_course_id: courseId,
  })

  if (error) throw error
  return data
}

async function deleteCourse(courseId) {
  const { data, error } = await supabase.rpc('admin_delete_course', {
    p_course_id: courseId,
  })

  if (error) throw error
  return data
}

async function getInstructors() {
  const { data, error } = await supabase
    .from('profiles')
    .select('id,name,email,role')
    .eq('role', 'instructor')
    .order('name')

  if (error) throw error
  return data || []
}

async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('id,name')
    .order('name')

  if (error) throw error
  return data || []
}

async function createCourseAsAdmin(courseData) {
  const { data, error } = await supabase.rpc('admin_create_course', {
    p_instructor_id: courseData.instructorId,
    p_category_id: courseData.categoryId,
    p_title: courseData.title,
    p_slug: courseData.slug,
    p_description: courseData.description,
    p_level: courseData.level,
    p_price: courseData.price,
    p_original_price: courseData.originalPrice,
    p_duration_text: courseData.duration,
    p_thumbnail_url: courseData.thumbnailUrl,
  })

  if (error) throw error
  return data
}

async function assignCourse(courseId, instructorId) {
  const { data, error } = await supabase.rpc('admin_assign_course', {
    p_course_id: courseId,
    p_instructor_id: instructorId,
  })

  if (error) throw error
  return data
}

const adminCourseService = {
  getCourses,
  getCourseById,
  approveCourse,
  rejectCourse,
  suspendCourse,
  restoreCourse,
  publishCourse,
  deleteCourse,
  getInstructors,
  getCategories,
  createCourseAsAdmin,
  assignCourse,
}

export default adminCourseService
