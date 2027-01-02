
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import supabase from '../../../lib/supabase'
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Star,
  Users,
  BriefcaseBusiness,
} from 'lucide-react'

import CourseCard from '../../../components/shared/CourseCard'

function InstructorProfilePage() {
  const { slug } = useParams()

  const [instructor, setInstructor] = useState(null)
  const [instructorCourses, setInstructorCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadInstructor = async () => {
      try {
        setIsLoading(true)

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('id,name,slug,title,bio,avatar_url')
          .eq('slug', slug)
          .eq('role', 'instructor')
          .maybeSingle()

        if (profileError) throw profileError
        if (!profile) {
          if (isMounted) setInstructor(null)
          return
        }

        const { data: courses, error: coursesError } = await supabase
          .from('courses')
          .select(`
            id,title,slug,description,level,price,original_price,duration_text,thumbnail_url,status,
            category:categories(name),
            instructor:profiles(name,slug)
          `)
          .eq('instructor_id', profile.id)
          .eq('status', 'published')

        if (coursesError) throw coursesError

        const normalizedCourses = (courses || []).map((course) => ({
          id: course.id,
          title: course.title,
          slug: course.slug,
          description: course.description,
          level: course.level,
          price: Number(course.price || 0),
          originalPrice: Number(course.original_price || 0),
          duration: course.duration_text || 'Flexible',
          lessons: 0,
          rating: 0,
          reviewsCount: 0,
          studentsCount: 0,
          imageUrl:
            course.thumbnail_url ||
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
          category: course.category?.name || 'Course',
          instructor: course.instructor?.name || profile.name,
        }))

        if (isMounted) {
          setInstructor({
            name: profile.name,
            title: profile.title || 'Instructor',
            bio: profile.bio || 'This instructor has not added a biography yet.',
            slug: profile.slug,
            initials: profile.name
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase(),
          })
          setInstructorCourses(normalizedCourses)
        }
      } catch {
        if (isMounted) setInstructor(null)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    loadInstructor()

    return () => {
      isMounted = false
    }
  }, [slug])

  if (isLoading) {
    return (
      <main className="min-h-[65vh] px-4 py-16">
        <div className="mx-auto max-w-7xl h-64 animate-pulse rounded-xl bg-slate-100" />
      </main>
    )
  }

  if (!instructor) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-4">
        <div className="text-center">
          <GraduationCap
            size={44}
            className="mx-auto text-brand-600"
          />

          <h1 className="mt-4 text-2xl font-bold text-heading">
            Instructor not found
          </h1>

          <p className="mt-2 text-sm text-body">
            The instructor profile you're looking for doesn't exist.
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <ArrowLeft size={17} />
            Explore courses
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Profile Hero */}
      <section className="border-b border-border bg-brand-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-body hover:text-brand-600"
          >
            <ArrowLeft size={17} />
            Back to courses
          </Link>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-white bg-brand-600 text-3xl font-bold text-white shadow-md">
              {instructor.initials}
            </div>

            <div>
              <p className="font-semibold text-brand-600">
                Learn from experienced instructors
              </p>

              <h1 className="mt-2 text-3xl font-bold text-heading sm:text-4xl">
                {instructor.name}
              </h1>

              <p className="mt-2 text-body">
                {instructor.title}
              </p>

              <p className="mt-2 text-sm text-muted">
                </p>
            </div>
          </div>

          {/* Instructor Statistics */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard
              icon={Star}
              label="Instructor rating"
              value="Live"
            />

            <StatCard
              icon={Users}
              label="Total students"
              value="Live"
            />

            <StatCard
              icon={BookOpen}
              label="Published courses"
              value={instructorCourses.length}
            />

            <StatCard
              icon={BriefcaseBusiness}
              label="Experience"
              value="Profile"
            />
          </div>
        </div>
      </section>

      {/* Instructor Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-heading">
              About the instructor
            </h2>

            <p className="mt-4 leading-7 text-body">
              {instructor.bio}
            </p>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-heading">
                Areas of expertise
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {instructor.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-white px-3 py-2 text-sm font-medium text-body"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Published Courses */}
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-brand-600">
  Explore the instructor's content
</p>

                <h2 className="mt-2 text-2xl font-bold text-heading">
                  Published Courses
                </h2>
              </div>

              <span className="text-sm text-muted">
              {instructorCourses.length}{' '}
               {instructorCourses.length === 1 ? 'course' : 'courses'}
             </span>
            </div>

            {instructorCourses.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {instructorCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-white p-8 text-center">
                <BookOpen
                  size={32}
                  className="mx-auto text-muted"
                />

                <h3 className="mt-3 font-semibold text-heading">
                  No published courses yet
                </h3>

                <p className="mt-2 text-sm text-body">
                  This instructor hasn't published any courses yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-border bg-white p-4">
      <div className="flex items-center gap-2 text-brand-600">
        <Icon size={18} />
        <span className="text-xs font-medium text-body">
          {label}
        </span>
      </div>

      <p className="mt-3 text-xl font-bold text-heading">
        {value}
      </p>
    </div>
  )
}

export default InstructorProfilePage
