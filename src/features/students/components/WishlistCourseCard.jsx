
import {
  BookOpen,
  Clock3,
  Heart,
  Star,
  Trash2,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function WishlistCourseCard({ course, onRemove }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      {/* Course Visual */}
      <div className="relative flex h-44 items-center justify-center bg-slate-50">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-2xl ${course.color}`}
        >
          <BookOpen size={38} strokeWidth={1.8} />
        </div>

        <button
          type="button"
          onClick={() => onRemove(course.id)}
          aria-label={`Remove ${course.title} from wishlist`}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-rose-500 shadow-sm transition hover:bg-rose-50"
        >
          <Heart size={19} fill="currentColor" />
        </button>
      </div>

      <div className="p-5">

        {/* Category */}
        <span className="text-xs font-semibold text-brand-600">
          {course.category}
        </span>

        {/* Course Information */}
        <h3 className="mt-2 min-h-12 text-base font-bold leading-6 text-heading">
          {course.title}
        </h3>

        <p className="mt-2 text-xs text-muted">
          Instructor: {course.instructor}
        </p>

        {/* Rating and Duration */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">

          <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
            <Star size={14} fill="currentColor" />
            <span>{course.rating}</span>
          </span>

          <span className="inline-flex items-center gap-1">
            <BookOpen size={14} />
            {course.level}
          </span>

          <span className="inline-flex items-center gap-1">
            <Clock3 size={14} />
            {course.duration}
          </span>

        </div>

        {/* Price and View Course Action */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">

          <div>
            <p className="text-lg font-bold text-heading">
              ${course.price}
            </p>

            {course.originalPrice && (
              <p className="text-xs text-muted line-through">
                ${course.originalPrice}
              </p>
            )}
          </div>

          <Link
            to={`/courses/${course.slug}`}
            className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            View Course
          </Link>

        </div>

        {/* Remove Action */}
        <button
          type="button"
          onClick={() => onRemove(course.id)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-xs font-semibold text-body transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 size={15} />
          Remove from Wishlist
        </button>

      </div>
    </article>
  )
}

export default WishlistCourseCard
