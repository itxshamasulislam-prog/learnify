
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import courseService from '../../courses/services/courseService'
import CourseCard from '../../../components/shared/CourseCard'

function FeaturedCoursesSection() {
  const [featuredCourses, setFeaturedCourses] = useState([])

  useEffect(() => {
    let isMounted = true

    courseService
      .getCourses()
      .then((courses) => {
        if (isMounted) setFeaturedCourses(courses.slice(0, 4))
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-semibold text-brand-600">
              Learn from experts
            </p>

            <h2 className="mt-2 text-3xl font-bold text-heading">
              Featured Courses
            </h2>

            <p className="mt-2 text-sm text-body">
              Discover courses selected to help you grow.
            </p>
          </div>

          <Link
            to="/courses"
            className="hidden items-center gap-2 text-sm font-semibold text-brand-600 sm:flex"
          >
            Explore all
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCoursesSection
