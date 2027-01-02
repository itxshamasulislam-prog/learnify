
import { useEffect, useState } from 'react'
import { ArrowLeft, ImagePlus, Save } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import instructorCourseService from '../services/instructorCourseService'

function InstructorEditCoursePage() {
  const { slug } = useParams()

  const [course, setCourse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    instructorCourseService
      .getCourseBySlug(slug)
      .then((courseData) => {
        if (isMounted) setCourse(courseData)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [slug])

  const [thumbnailPreview, setThumbnailPreview] = useState('')
  const [message, setMessage] = useState('')

  const [formData, setFormData] = useState({
    title: course?.title || '',
    description: course?.description || '',
    category: course?.category || '',
    price: course?.price ?? 0,
    duration: course?.duration || '',
    level: 'Beginner',
    language: 'English',
    subtitle: '',
  })

  useEffect(() => {
    if (!course) return

    setThumbnailPreview(course.thumbnail || '')
    setFormData({
      title: course.title || '',
      description: course.description || '',
      category: course.category || '',
      price: course.price ?? 0,
      duration: course.duration || '',
      level: course.level || 'Beginner',
      language: 'English',
      subtitle: '',
    })
  }, [course])

  useEffect(() => {
    return () => {
      if (thumbnailPreview.startsWith('blob:')) {
        URL.revokeObjectURL(thumbnailPreview)
      }
    }
  }, [thumbnailPreview])

  if (isLoading) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-border bg-slate-100" />
    )
  }

  if (!course) {
    return (
      <div className="rounded-2xl border border-border bg-white p-10 text-center">
        <h1 className="text-xl font-bold text-heading">
          Course Not Found
        </h1>

        <p className="mt-2 text-sm text-muted">
          The course you're trying to edit does not exist.
        </p>

        <Link
          to="/instructor/courses"
          className="mt-5 inline-flex rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Back to My Courses
        </Link>
      </div>
    )
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setMessage('')
  }

  const handleThumbnailChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image file.')
      return
    }

    setThumbnailPreview(URL.createObjectURL(file))
    setMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await instructorCourseService.updateCourse(course.id, {
        title: formData.title,
        description: formData.description,
        level: formData.level,
        price: Number(formData.price || 0),
        duration_text: formData.duration,
      })

      setMessage('Course changes saved successfully.')
    } catch (error) {
      setMessage(error.message || 'Unable to save course changes.')
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-10">
      <div>
        <Link
          to="/instructor/courses"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Back to My Courses
        </Link>

        <h1 className="text-2xl font-bold text-heading sm:text-3xl">
          Edit Course
        </h1>

        <p className="mt-2 text-sm text-muted">
          Update your course information and details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">
            Basic Information
          </h2>

          <div className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Title *
              </label>

              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                maxLength={100}
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Subtitle
              </label>

              <input
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                maxLength={150}
                placeholder="Enter a short course subtitle"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={6}
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">
            Course Thumbnail
          </h2>

          <label className="mt-5 block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-border bg-slate-50">
            {thumbnailPreview ? (
              <img
                src={thumbnailPreview}
                alt="Course thumbnail"
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-muted">
                <ImagePlus size={35} />
                <span className="text-sm font-medium">
                  Upload course thumbnail
                </span>
              </div>
            )}

            <div className="flex justify-center border-t border-border p-3 text-sm font-semibold text-brand-600">
              Change Thumbnail
            </div>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleThumbnailChange}
              className="hidden"
            />
          </label>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">
            Course Details
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
              >
                {[
                  'Web Development',
                  'Programming',
                  'Backend Development',
                  'Design',
                  'Business',
                  'Data Science',
                  'Marketing',
                ].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Level
              </label>

              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>All Levels</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Language
              </label>

              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
              >
                <option>English</option>
                <option>Urdu</option>
                <option>Arabic</option>
                <option>Spanish</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Duration
              </label>

              <input
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g. 18h 30m"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Price (USD)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />

              <p className="mt-1 text-xs text-muted">
                Enter 0 for a free course.
              </p>
            </div>
          </div>
        </section>

        {message && (
          <div
            role="status"
            className="rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-700"
          >
            {message}
          </div>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-border pt-6 sm:flex-row">
          <Link
            to="/instructor/courses"
            className="rounded-xl border border-border px-6 py-3 text-center text-sm font-semibold text-heading hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}

export default InstructorEditCoursePage
