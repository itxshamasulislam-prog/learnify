import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, Save } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import adminCourseService from '../services/adminCourseService'

function AdminCreateCoursePage() {
  const navigate = useNavigate()
  const [instructors, setInstructors] = useState([])
  const [categories, setCategories] = useState([])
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
      adminCourseService.getInstructors(),
      adminCourseService.getCategories(),
    ]).then(([instructorRows, categoryRows]) => {
      if (!isMounted) return
      setInstructors(instructorRows)
      setCategories(categoryRows)
    })

    return () => {
      isMounted = false
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => {
      const next = { ...previous, [name]: value }

      if (name === 'title' && !previous.slug) {
        next.slug = value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      }

      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!formData.instructorId) {
      toast.error('Select an instructor')
      return
    }

    try {
      setIsSubmitting(true)

      await adminCourseService.createCourseAsAdmin({
        instructorId: formData.instructorId,
        categoryId: formData.categoryId || null,
        title: formData.title,
        slug: formData.slug,
        description: formData.description,
        level: formData.level,
        price: Number(formData.price || 0),
        originalPrice:
          formData.originalPrice === ''
            ? null
            : Number(formData.originalPrice),
        duration: formData.duration,
        thumbnailUrl: formData.thumbnailUrl || null,
      })

      toast.success('Course created and assigned')
      navigate('/admin/courses')
    } catch (error) {
      toast.error(error.message || 'Unable to create course')
    } finally {
      setIsSubmitting(false)
    }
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
          Create Course
        </h1>
        <p className="mt-2 text-sm text-muted">
          Create a course and assign it to an instructor account.
        </p>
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
            <input name="duration" value={formData.duration} onChange={handleChange} placeholder="18 hours" className="input" />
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
            {isSubmitting ? 'Creating...' : 'Create & Assign'}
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

export default AdminCreateCoursePage
