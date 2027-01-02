
import { useEffect, useMemo, useState } from 'react'
import { MessageSquare, Search, Star } from 'lucide-react'

import supabase from '../../../lib/supabase'
import useAuth from '../../auth/hooks/useAuth'
import InstructorReviewCard from '../components/reviews/InstructorReviewCard'

function InstructorReviewsPage() {
  const { user } = useAuth()
  const [instructorReviews, setInstructorReviews] = useState([])

  useEffect(() => {
    if (!user?.id) return

    let isMounted = true

    supabase
      .from('reviews')
      .select(`
        id,
        rating,
        comment,
        created_at,
        student:profiles(name),
        course:courses(title,instructor_id)
      `)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!isMounted) return

        if (error) {
          setInstructorReviews([])
          return
        }

        const rows = (data || []).filter(
          (item) => item.course?.instructor_id === user.id,
        )

        setInstructorReviews(rows.map((item) => {
          const name = item.student?.name || 'Student'

          return {
            id: item.id,
            studentName: name,
            initials: name
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase(),
            courseTitle: item.course?.title || 'Unknown Course',
            rating: Number(item.rating || 0),
            comment: item.comment || '',
            date: item.created_at?.slice(0, 10) || '',
            response: null,
          }
        }))
      })

    return () => {
      isMounted = false
    }
  }, [user])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeRating, setActiveRating] = useState('All')

  const ratingFilters = ['All', '5', '4', '3', '2', '1']

  const filteredReviews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return instructorReviews.filter((review) => {
      const matchesSearch =
        review.studentName.toLowerCase().includes(query) ||
        review.courseTitle.toLowerCase().includes(query) ||
        review.comment.toLowerCase().includes(query)

      const matchesRating =
        activeRating === 'All' ||
        review.rating === Number(activeRating)

      return matchesSearch && matchesRating
    })
  }, [searchQuery, activeRating, instructorReviews])

  const totalReviews = instructorReviews.length

  const averageRating =
    totalReviews > 0
      ? (
          instructorReviews.reduce(
            (total, review) => total + review.rating,
            0,
          ) / totalReviews
        ).toFixed(1)
      : '0.0'

  const respondedReviews = instructorReviews.filter(
    (review) => review.response,
  ).length

  return (
    <div className="space-y-7 pb-10">
      <div>
        <p className="text-sm font-semibold text-brand-600">
          Student Feedback
        </p>

        <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
          Reviews & Ratings
        </h1>

        <p className="mt-2 text-sm text-muted">
          See what students think about your courses.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Reviews"
          value={totalReviews}
          icon={<MessageSquare size={20} />}
        />

        <StatCard
          label="Average Rating"
          value={`${averageRating} / 5`}
          icon={<Star size={20} />}
        />

        <StatCard
          label="Instructor Responses"
          value={respondedReviews}
          icon={<MessageSquare size={20} />}
        />
      </div>

      <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search reviews, students, or courses..."
            className="w-full rounded-xl border border-border py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand-500"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {ratingFilters.map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => setActiveRating(rating)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeRating === rating
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-50 text-muted hover:bg-brand-50 hover:text-brand-600'
              }`}
            >
              {rating === 'All' ? 'All Ratings' : `${rating} Stars`}
            </button>
          ))}
        </div>
      </div>

      {filteredReviews.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredReviews.map((review) => (
            <InstructorReviewCard
              key={review.id}
              review={review}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
          <MessageSquare size={36} className="mx-auto text-muted" />

          <h3 className="mt-4 font-semibold text-heading">
            No reviews found
          </h3>

          <p className="mt-2 text-sm text-muted">
            Try another search or rating filter.
          </p>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5">
      <div className="flex items-center gap-3 text-brand-600">
        {icon}
        <span className="text-sm font-medium text-muted">{label}</span>
      </div>

      <p className="mt-3 text-2xl font-bold text-heading">{value}</p>
    </div>
  )
}

export default InstructorReviewsPage
