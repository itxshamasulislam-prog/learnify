import { useEffect, useState } from 'react'
import { ArrowLeft, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import adminCourseService from '../services/adminCourseService'

function AdminEditCoursePage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [instructors, setInstructors] = useState([])
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    instructorId: '',
    categoryId: '',
    title: '',
    slug: '',
    description: '',
    level: 'Beginner',
    price: 0,
    originalPrice: 0,
    duration: '',
    thumbnailUrl: '',
  })

  useEffect(() => {
    let isMounted = true

    Promise.all([
      adminCourseService.getCourseById(courseId),
      adminCourseService.getInstructors(),
      adminCourseService.getCategories(),
    ]).then(([courseRow, instructorRows, categoryRows]) => {
      if (!isMounted) return

      setCourse(courseRow)
      setInstructors(instructorRows)
      setCategories(categoryRows)

      if (courseRow) {
        setFormData({
          instructorId: courseRow.instructor_id || '',
          categoryId: courseRow.category_id || '',
          title: courseRow.title || '',
          slug: courseRow.slug || '',
          description: courseRow.description || '',
          level: courseRow.level || 'Beginner',
          price: courseRow.price || 0,
          originalPrice: courseRow.original_price || 0,
          duration: courseRow.duration_text || '',
          thumbnailUrl: courseRow.thumbnail_url || '',
        })
      }
    }).finally(() => {
      if (isMounted) setIsLoading(false)
    })

    return () => {
      isMounted = false
    }
  }, [courseId])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setIsSubmitting(true)

      await adminCourseService.updateCourse(course.id, {
        title: formData.title,
        slug: formData.slug,
        description: formData.description,
        category_id: formData.categoryId || null,
        level: formData.level,
        price: Number(formData.price || 0),
        original_price:
          formData.originalPrice === ''
            ? null
            : Number(formData.originalPrice),
        duration_text: formData.duration,
        thumbnail_url: formData.thumbnailUrl || null,
      })

      if (formData.instructorId && formData.instructorId !== course.instructor_id) {
        await adminCourseService.assignCourse(course.id, formData.instructorId)
      }

      toast.success('Course updated successfully.')
      navigate('/admin/courses')
    } catch (error) {
      toast.error(error.message || 'Unable to update course')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return <div className="h-64 animate-pulse rounded-2xl border border-border bg-slate-100" />
  }

  if (!course) {
    return (
      <div className="rounded-2xl border border-border bg-white p-10 text-center">
        <h1 className="text-xl font-bold text-heading">Course not found</h1>
        <Link
          to="/admin/courses"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to="/admin/courses"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Back to courses
        </Link>

        <h1 className="mt-5 text-2xl font-bold text-heading sm:text-3xl">
          Edit Course
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-border bg-white p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Instructor" name="instructorId">
            <select name="instructorId" value={formData.instructorId} onChange={handleChange} required className="input">
              <option value="">Select instructor</option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>{instructor.name} - {instructor.email}</option>
              ))}
            </select>
          </Field>

          <Field label="Category" name="categoryId">
            <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="input">
              <option value="">No category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </Field>

          <Field label="Course title" name="title">
            <input name="title" value={formData.title} onChange={handleChange} required className="input" />
          </Field>

          <Field label="Slug" name="slug">
            <input name="slug" value={formData.slug} onChange={handleChange} required className="input" />
          </Field>

          <Field label="Level" name="level">
            <select name="level" value={formData.level} onChange={handleChange} className="input">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </Field>

          <Field label="Duration" name="duration">
            <input name="duration" value={formData.duration} onChange={handleChange} className="input" />
          </Field>

          <Field label="Price" name="price">
            <input type="number" min="0" step="0.01" name="price" value={formData.price} onChange={handleChange} className="input" />
          </Field>

          <Field label="Original price" name="originalPrice">
            <input type="number" min="0" step="0.01" name="originalPrice" value={formData.originalPrice} onChange={handleChange} className="input" />
          </Field>

          <Field label="Thumbnail URL" name="thumbnailUrl">
            <input type="url" name="thumbnailUrl" value={formData.thumbnailUrl} onChange={handleChange} className="input" />
          </Field>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-heading">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={5} className="input resize-y" />
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
            <Save size={17} />
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({ label, name, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold text-heading">{label}</label>
      {children}
    </div>
  )
}

export default AdminEditCoursePage
