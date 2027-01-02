import supabase from '../../../lib/supabase'

const normalizeCourse = (course) => {
  const instructor = course.instructor
  const category = course.category

  return {
    ...course,
    id: course.id,
    slug: course.slug,
    title: course.title,
    instructor:
      instructor?.name || course.instructor_name || 'Unknown Instructor',
    instructorSlug: instructor?.slug || course.instructor_slug || null,
    instructorBio: instructor?.bio || '',
    category:
      category?.name || course.category_name || 'Uncategorized',
    level: course.level || 'All Levels',
    rating: Number(course.rating || 0),
    reviewsCount: Number(course.reviews_count || 0),
    studentsCount: Number(course.students_count || 0),
    price: Number(course.price || 0),
    originalPrice: Number(course.original_price || 0),
    duration: course.duration_text || 'Flexible duration',
    lessons: Number(course.lessons_count || 0),
    imageUrl:
      course.thumbnail_url ||
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
  }
}

const getCourses = async () => {
  const { data, error } = await supabase
    .from('courses')
    .select(`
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
      instructor_id,
      category:categories(name)
    `)
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error) throw error

  const courses = data || []
  const instructorIds = [...new Set(courses.map((course) => course.instructor_id).filter(Boolean))]

  const { data: profiles } = await supabase
    .from('profiles')
    .select('id,name,slug,bio,avatar_url')
    .in('id', instructorIds)

  const profileById = Object.fromEntries(
    (profiles || []).map((profile) => [profile.id, profile]),
  )

  return courses.map((course) => {
    const normalized = normalizeCourse(course)
    const profile = profileById[course.instructor_id]

    return {
      ...normalized,
      category:
        course.category?.name || course.category_name || 'Uncategorized',
      instructor:
        profile?.name || 'Unknown Instructor',
      instructorSlug: profile?.slug || null,
      instructorBio: profile?.bio || '',
    }
  })
}

const getCourseBySlug = async (slug) => {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      id,instructor_id,title,slug,description,level,price,original_price,
      duration_text,thumbnail_url,status,category:categories(name)
    `)
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  const [reviewsResult, enrollmentsResult, lessonsResult, profileResult, objectivesResult, requirementsResult, sectionsResult] = await Promise.all([
    supabase
      .from('reviews')
      .select('rating')
      .eq('course_id', data.id),
    supabase
      .from('enrollments')
      .select('id', { count: 'exact', head: true })
      .eq('course_id', data.id),
    supabase
      .from('lessons')
      .select('id', { count: 'exact', head: true })
      .eq('course_id', data.id),
    supabase
      .from('profiles')
      .select('id,name,slug,bio,avatar_url')
      .eq('id', data.instructor_id)
      .maybeSingle(),
    supabase
      .from('course_objectives')
      .select('objective,position')
      .eq('course_id', data.id)
      .order('position'),
    supabase
      .from('course_requirements')
      .select('requirement,position')
      .eq('course_id', data.id)
      .order('position'),
    supabase
      .from('course_sections')
      .select('id,title,position,lessons(id,title,lesson_type,duration_seconds,video_url,document_url,description,is_preview,position)')
      .eq('course_id', data.id)
      .order('position'),
  ])

  const reviewRows = reviewsResult.data || []
  const averageRating = reviewRows.length
    ? reviewRows.reduce((sum, review) => sum + review.rating, 0) /
      reviewRows.length
    : 0

  const normalized = normalizeCourse(data)
  const profile = profileResult.data
  const objectives = objectivesResult.data || []
  const requirements = requirementsResult.data || []
  const sections = sectionsResult.data || []

  return {
    ...normalized,
    category:
      data.category?.name || data.category_name || 'Uncategorized',
    instructor:
      profile?.name || 'Unknown Instructor',
    instructorSlug: profile?.slug || null,
    instructorBio: profile?.bio || '',
    rating: Number(averageRating.toFixed(1)),
    reviewsCount: reviewRows.length,
    studentsCount: enrollmentsResult.count || 0,
    lessons: lessonsResult.count || 0,
    learningOutcomes: objectives
      .sort((a, b) => a.position - b.position)
      .map((item) => item.objective),
    curriculum: sections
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
            duration:
              lesson.duration_seconds
                ? `${Math.floor(lesson.duration_seconds / 60)} min`
                : 'Flexible',
          })),
      })),
  }
}

const enrollInFreeCourse = async (courseId) => {
  const { data, error } = await supabase.rpc('enroll_in_course', {
    p_course_id: courseId,
  })

  if (error) throw error
  return data
}

const getCategories = async () => {
  const { data, error } = await supabase
    .from('categories')
    .select('id,name,slug')
    .order('name')

  if (error) throw error
  return data || []
}

const courseService = {
  getCategories,
  getCourses,
  getCourseBySlug,
  enrollInFreeCourse,
}

export default courseService
