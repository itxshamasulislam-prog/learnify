
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  ImagePlus,
  Plus,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import instructorCourseService from '../services/instructorCourseService'

function InstructorCreateCoursePage() {
  const navigate = useNavigate()
  const [thumbnailPreview, setThumbnailPreview] = useState('')
  const [courseType, setCourseType] = useState('paid')
  const [submitAction, setSubmitAction] = useState('Draft')
  const [message, setMessage] = useState('')

  const [objectives, setObjectives] = useState([''])
  const [requirements, setRequirements] = useState([''])

  useEffect(() => {
    return () => {
      if (thumbnailPreview) {
        URL.revokeObjectURL(thumbnailPreview)
      }
    }
  }, [thumbnailPreview])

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

  const updateListItem = (list, setList, index, value) => {
    setList(
      list.map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    )
  }

  const addListItem = (list, setList) => {
    setList([...list, ''])
  }

  const removeListItem = (list, setList, index) => {
    setList(list.filter((_, itemIndex) => itemIndex !== index))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    try {
      const createdCourse = await instructorCourseService.createCourse({
        title: formData.get('title')?.toString().trim(),
        description: formData.get('description')?.toString().trim(),
        categoryName: formData.get('category')?.toString(),
        level: formData.get('level')?.toString(),
        duration: formData.get('duration')?.toString(),
        price:
          courseType === 'free'
            ? 0
            : Number(formData.get('price') || 0),
        objectives,
        requirements,
        submitForReview: submitAction === 'Review',
      })

      setMessage(
        submitAction === 'Draft'
          ? 'Course saved as a draft.'
          : 'Course submitted for administrator review.',
      )

      navigate(`/instructor/courses/${createdCourse.slug}/edit`)
    } catch (error) {
      setMessage(error.message || 'Unable to save the course.')
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/instructor/courses"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Back to My Courses
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-heading sm:text-3xl">
            Create New Course
          </h1>

          <p className="mt-2 text-sm text-muted">
            Share your knowledge by creating a new learning experience.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Basic Information */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 p-3 text-brand-600">
              <BookOpen size={21} />
            </div>

            <div>
              <h2 className="font-bold text-heading">
                Basic Information
              </h2>
              <p className="mt-1 text-sm text-muted">
                Introduce your course to potential students.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Title *
              </label>

              <input
                type="text"
                name="title"
                required
                maxLength={100}
                placeholder="e.g. Complete React Developer Course"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Subtitle *
              </label>

              <input
                type="text"
                name="subtitle"
                required
                maxLength={150}
                placeholder="What will students learn from this course?"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Description *
              </label>

              <textarea
                name="description"
                required
                rows={6}
                placeholder="Describe your course, what it covers, and who should take it..."
                className="w-full resize-y rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>
        </section>

        {/* Thumbnail */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">Course Thumbnail</h2>

          <p className="mt-1 text-sm text-muted">
            Upload an attractive image representing your course.
          </p>

          <label className="mt-5 flex min-h-56 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border bg-slate-50 text-center transition hover:border-brand-500">
            {thumbnailPreview ? (
              <img
                src={thumbnailPreview}
                alt="Course thumbnail preview"
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="p-6">
                <ImagePlus
                  size={38}
                  className="mx-auto text-brand-600"
                />

                <p className="mt-3 font-semibold text-heading">
                  Click to upload course thumbnail
                </p>

                <p className="mt-2 text-xs text-muted">
                  PNG, JPG or WEBP
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
                  <UploadCloud size={16} />
                  Choose Image
                </div>
              </div>
            )}

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleThumbnailChange}
              className="hidden"
            />
          </label>
        </section>

        {/* Course Details */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">Course Details</h2>

          <p className="mt-1 text-sm text-muted">
            Help students understand the level and subject of your course.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Category *
              </label>

              <select
                name="category"
                required
                defaultValue=""
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="Web Development">Web Development</option>
                <option value="Programming">Programming</option>
                <option value="Backend Development">Backend Development</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
                <option value="Data Science">Data Science</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Level *
              </label>

              <select
                name="level"
                required
                defaultValue=""
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
              >
                <option value="" disabled>
                  Select level
                </option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="All Levels">All Levels</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Language *
              </label>

              <select
                name="language"
                required
                defaultValue="English"
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
              >
                <option value="English">English</option>
                <option value="Urdu">Urdu</option>
                <option value="Arabic">Arabic</option>
                <option value="Spanish">Spanish</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Estimated Duration
              </label>

              <input
                type="text"
                name="duration"
                placeholder="e.g. 12 hours"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>
          </div>
        </section>

        {/* Learning Objectives */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">What Students Will Learn</h2>

          <p className="mt-1 text-sm text-muted">
            Add the main skills and outcomes students will achieve.
          </p>

          <div className="mt-5 space-y-3">
            {objectives.map((objective, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={objective}
                  onChange={(event) =>
                    updateListItem(
                      objectives,
                      setObjectives,
                      index,
                      event.target.value,
                    )
                  }
                  placeholder={`Learning objective ${index + 1}`}
                  className="min-w-0 flex-1 rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
                />

                {objectives.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeListItem(objectives, setObjectives, index)
                    }
                    aria-label="Remove learning objective"
                    className="rounded-xl border border-border px-3 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => addListItem(objectives, setObjectives)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            <Plus size={17} />
            Add Learning Objective
          </button>
        </section>

        {/* Requirements */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">Requirements</h2>

          <p className="mt-1 text-sm text-muted">
            Tell students what they should know before taking this course.
          </p>

          <div className="mt-5 space-y-3">
            {requirements.map((requirement, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={requirement}
                  onChange={(event) =>
                    updateListItem(
                      requirements,
                      setRequirements,
                      index,
                      event.target.value,
                    )
                  }
                  placeholder={`Requirement ${index + 1}`}
                  className="min-w-0 flex-1 rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
                />

                {requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeListItem(requirements, setRequirements, index)
                    }
                    aria-label="Remove requirement"
                    className="rounded-xl border border-border px-3 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => addListItem(requirements, setRequirements)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            <Plus size={17} />
            Add Requirement
          </button>
        </section>

        {/* Pricing */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          <h2 className="font-bold text-heading">Course Pricing</h2>

          <p className="mt-1 text-sm text-muted">
            Choose whether your course will be free or paid.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label
              className={`cursor-pointer rounded-xl border p-5 transition ${
                courseType === 'free'
                  ? 'border-brand-500 bg-brand-50'
                  : 'border-border'
              }`}
            >
              <input
                type="radio"
                name="courseType"
                value="free"
                checked={courseType === 'free'}
                onChange={() => setCourseType('free')}
                className="accent-brand-600"
              />

              <p className="mt-3 font-bold text-heading">Free Course</p>
              <p className="mt-1 text-sm text-muted">
                Students can enroll without payment.
              </p>
            </label>

            <label
              className={`cursor-pointer rounded-xl border p-5 transition ${
                courseType === 'paid'
                  ? 'border-brand-500 bg-brand-50'
                  : 'border-border'
              }`}
            >
              <input
                type="radio"
                name="courseType"
                value="paid"
                checked={courseType === 'paid'}
                onChange={() => setCourseType('paid')}
                className="accent-brand-600"
              />

              <p className="mt-3 font-bold text-heading">Paid Course</p>
              <p className="mt-1 text-sm text-muted">
                Set a price for student enrollment.
              </p>
            </label>
          </div>

          {courseType === 'paid' && (
            <div className="mt-5 max-w-sm">
              <label className="mb-2 block text-sm font-semibold text-heading">
                Course Price (USD) *
              </label>

              <div className="flex items-center rounded-xl border border-border px-4 focus-within:border-brand-500">
                <span className="font-semibold text-muted">$</span>
                <input
                  type="number"
                  name="price"
                  required
                  min="1"
                  step="0.01"
                  placeholder="49.99"
                  className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                />
              </div>
            </div>
          )}
        </section>

        {/* Form Feedback */}
        {message && (
          <div
            role="status"
            className="rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-700"
          >
            {message}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-border pt-6 sm:flex-row">
          <Link
            to="/instructor/courses"
            className="rounded-xl border border-border px-6 py-3 text-center text-sm font-semibold text-heading transition hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            onClick={() => setSubmitAction('Draft')}
            className="rounded-xl border border-brand-600 px-6 py-3 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
          >
            Save as Draft
          </button>

          <button
            type="submit"
            onClick={() => setSubmitAction('Review')}
            className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Submit for Review
          </button>
        </div>
      </form>
    </div>
  )
}

export default InstructorCreateCoursePage
