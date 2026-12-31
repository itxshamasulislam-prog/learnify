
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Clock3,
  Heart,
  PlayCircle,
  Star,
} from 'lucide-react'
import Badge from '../ui/Badge'

function CourseCard({ course }) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={course.imageUrl}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <button
          type="button"
          onClick={() => setIsWishlisted((current) => !current)}
          aria-label={
            isWishlisted
              ? 'Remove from wishlist'
              : 'Add to wishlist'
          }
          aria-pressed={isWishlisted}
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-slate-50"
        >
          <Heart
            size={18}
            className={
              isWishlisted
                ? 'fill-red-500 text-red-500'
                : 'text-slate-600'
            }
          />
        </button>

        <div className="absolute bottom-3 left-3">
          <Badge variant="primary">{course.category}</Badge>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted">
            {course.level}
          </span>

          <span className="inline-flex items-center gap-1 text-xs text-body">
            <Star
              size={14}
              className="fill-amber-400 text-amber-400"
            />
            {course.rating}
            <span className="text-muted">
              ({course.reviewsCount})
            </span>
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-12 font-semibold leading-6 text-heading">
          {course.title}
        </h3>

        <p className="mt-2 text-sm text-body">
          By {course.instructor}
        </p>

        <div className="mt-3 flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock3 size={14} />
            {course.duration}
          </span>

          <span className="inline-flex items-center gap-1">
            <PlayCircle size={14} />
            {course.lessons} lessons
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-heading">
              {course.price === 0
                ? 'Free'
                : `$${course.price.toFixed(2)}`}
            </span>

            {course.originalPrice > course.price && (
              <span className="text-xs text-muted line-through">
                ${course.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <Link
            to={`/courses/${course.slug}`}
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            View Course
          </Link>
        </div>
      </div>
    </article>
  )
}

export default CourseCard
