import supabase from '../../../lib/supabase'

const getCourses = async () => {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      id,title,slug,description,level,price,original_price,
      duration_text,thumbnail_url,status,updated_at,
      category:categories(name),
      reviews(rating)
    `)
    .order('updated_at', { ascending: false })

  if (error) throw error

  return Promise.all((data || []).map(async (course) => {
    const [enrollmentResult, lessonResult] = await Promise.all([
      supabase
        .from('enrollments')
        .select('id', { count: 'exact', head: true })
        .eq('course_id', course.id),
      supabase
        .from('lessons')
        .select('id', { count: 'exact', head: true })
        .eq('course_id', course.id),
    ])

    const ratings = course.reviews || []
    const rating = ratings.length
      ? ratings.reduce((sum, review) => sum + Number(review.rating), 0) /
        ratings.length
      : 0

    return {
      ...course,
      category: course.category?.name || 'Uncategorized',
      students: enrollmentResult.count || 0,
      rating: Number(rating.toFixed(1)),
      lessons: lessonResult.count || 0,
      duration: course.duration_text || 'Flexible',
      thumbnail: course.thumbnail_url,
      status:
        course.status
          ? course.status.charAt(0).toUpperCase() + course.status.slice(1)
          : 'Draft',
      lastUpdated: course.updated_at?.slice(0, 10) || '',
    }
  }))
}

const getCourseBySlug = async (slug) => {
  const courses = await getCourses()
  return courses.find((course) => course.slug === slug) || null
}

const createCourse = async (courseData) => {
  const { data: authData, error: authError } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!authData.user) throw new Error('Authentication required')

  let categoryId = null

  if (courseData.categoryName) {
    const { data: category } = await supabase
      .from('categories')
      .select('id')
      .eq('name', courseData.categoryName)
      .maybeSingle()

    categoryId = category?.id || null
  }

  const slug =
    courseData.slug ||
    courseData.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const { data, error } = await supabase
    .from('courses')
    .insert({
      instructor_id: authData.user.id,
      category_id: categoryId,
      title: courseData.title,
      slug,
      description: courseData.description,
      level: courseData.level,
      price: courseData.price,
      original_price: courseData.originalPrice || null,
      duration_text: courseData.duration,
      thumbnail_url: courseData.thumbnailUrl || null,
      status: 'draft',
    })
    .select('id,slug')
    .single()

  if (error) throw error
  return data
}

const updateCourse = async (courseId, updates) => {
  const { data, error } = await supabase
    .from('courses')
    .update(updates)
    .eq('id', courseId)
    .select('id,slug,title,status')
    .single()

  if (error) throw error
  return data
}

const submitCourseForReview = async (courseId) => {
  const { data, error } = await supabase
    .from('courses')
    .update({
      status: 'pending',
      submitted_at: new Date().toISOString(),
    })
    .eq('id', courseId)
    .select('id,status')
    .single()

  if (error) throw error
  return data
}

const instructorCourseService = {
  getCourses,
  getCourseBySlug,
  createCourse,
  updateCourse,
  submitCourseForReview,
}

export default instructorCourseService
