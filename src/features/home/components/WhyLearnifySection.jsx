
import { Award, BookOpen, Users } from 'lucide-react'

const benefits = [
  {
    icon: BookOpen,
    title: 'Expert-led Courses',
    description: 'Learn practical skills from experienced instructors.',
  },
  {
    icon: Users,
    title: 'Learning Community',
    description: 'Connect with learners and grow together.',
  },
  {
    icon: Award,
    title: 'Recognize Your Growth',
    description: 'Track your progress and earn course certificates.',
  },
]

function WhyLearnifySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-semibold text-brand-600">Why Learnify?</p>

        <h2 className="mt-2 text-3xl font-bold text-heading">
          Everything You Need to Grow
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {benefits.map((benefit) => {
          const Icon = benefit.icon

          return (
            <div key={benefit.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={27} />
              </div>

              <h3 className="mt-5 font-semibold text-heading">
                {benefit.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-body">
                {benefit.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default WhyLearnifySection
