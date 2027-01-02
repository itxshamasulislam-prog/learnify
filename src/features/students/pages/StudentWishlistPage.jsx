
import { useEffect, useState } from 'react'

import {
  Heart,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import studentService from '../services/studentService'
import WishlistCourseCard from '../components/WishlistCourseCard'

function StudentWishlistPage() {
  const [wishlistCourses, setWishlistCourses] = useState([])

  useEffect(() => {
    let isMounted = true

    studentService
      .getWishlist()
      .then((courses) => {
        if (isMounted) setWishlistCourses(courses)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const [searchQuery, setSearchQuery] = useState('')

  const filteredCourses = wishlistCourses.filter((course) => {
    const searchValue = searchQuery.toLowerCase()

    return (
      course.title.toLowerCase().includes(searchValue) ||
      course.instructor.toLowerCase().includes(searchValue) ||
      course.category.toLowerCase().includes(searchValue)
    )
  })

  const handleRemoveCourse = (courseId) => {
    const course = wishlistCourses.find((item) => item.id === courseId)

    if (!course) return

    studentService
      .removeFromWishlist(course.slug)
      .then(() => {
        setWishlistCourses((previousCourses) =>
          previousCourses.filter((item) => item.id !== courseId)
        )
      })
  }

  const handleClearWishlist = () => {
    studentService
      .clearWishlist()
      .then(() => setWishlistCourses([]))
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2 text-brand-600">
            <Heart size={19} />
            <span className="text-sm font-semibold">
              Your saved courses
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
            My Wishlist
          </h1>

          <p className="mt-2 text-sm text-body">
            Keep track of courses you want to learn.
          </p>
        </div>

        <Link
          to="/courses"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <ShoppingBag size={17} />
          Explore Courses
        </Link>

      </section>

      {/* Wishlist Summary */}
      <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
              <Heart size={23} fill="currentColor" />
            </div>

            <div>
              <p className="text-sm text-muted">
                Saved Courses
              </p>

              <p className="mt-1 text-2xl font-bold text-heading">
                {wishlistCourses.length}
              </p>
            </div>
          </div>

          {wishlistCourses.length > 0 && (
            <button
              type="button"
              onClick={handleClearWishlist}
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-rose-500 transition hover:text-rose-700"
            >
              <Trash2 size={16} />
              Clear Wishlist
            </button>
          )}

        </div>
      </section>

      {/* Search */}
      {wishlistCourses.length > 0 && (
        <section>
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search your wishlist..."
              className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </section>
      )}

      {/* Wishlist Courses */}
      {wishlistCourses.length > 0 ? (
        filteredCourses.length > 0 ? (
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-bold text-heading">
                Saved Courses
              </h2>

              <p className="mt-1 text-sm text-body">
                {filteredCourses.length} courses found in your wishlist.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => (
                <WishlistCourseCard
                  key={course.id}
                  course={course}
                  onRemove={handleRemoveCourse}
                />
              ))}
            </div>
          </section>
        ) : (
          <section className="rounded-xl border border-border bg-white px-5 py-12 text-center">
            <Search
              size={35}
              className="mx-auto text-muted"
            />

            <h2 className="mt-4 text-lg font-bold text-heading">
              No matching courses found
            </h2>

            <p className="mt-2 text-sm text-body">
              Try searching with another course name or instructor.
            </p>

            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-5 text-sm font-semibold text-brand-600 hover:underline"
            >
              Clear Search
            </button>
          </section>
        )
      ) : (
        /* Empty Wishlist */
        <section className="rounded-xl border border-border bg-white px-5 py-16 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-rose-50 text-rose-500">
            <Heart size={35} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-heading">
            Your wishlist is empty
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-body">
            You haven't saved any courses yet. Explore our course
            marketplace and save courses you'd like to learn later.
          </p>

          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <ShoppingBag size={17} />
            Explore Courses
          </Link>

        </section>
      )}

    </div>
  )
}

export default StudentWishlistPage
