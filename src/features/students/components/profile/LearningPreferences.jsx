import { useState } from 'react'
import { BookOpen, Target } from 'lucide-react'
import { toast } from 'sonner'


const learningInterestOptions = [
  'Web Development',
  'UI/UX Design',
  'Data Science',
  'Artificial Intelligence',
  'Business',
  'Photography',
]

function LearningPreferences({ profile, onSave }) {
  const [interests, setInterests] = useState(profile.interests || [])
  const [learningGoal, setLearningGoal] = useState(profile.learningGoal || '')

  const handleInterestChange = (interest) => {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    )
  }

  const handleSave = () => {
    onSave({
      interests,
      learningGoal,
    })

    toast.success('Learning preferences updated successfully.')
  }

  return (
    <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-heading">
          Learning Preferences
        </h2>
        <p className="mt-1 text-sm text-muted">
          Customize your learning interests and personal goals.
        </p>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2">
          <BookOpen size={18} className="text-brand-600" />
          <h3 className="text-sm font-semibold text-heading">
            Your Interests
          </h3>
        </div>

        <p className="mb-4 text-xs text-muted">
          Select the topics you are interested in learning.
        </p>

        <div className="flex flex-wrap gap-2">
          {learningInterestOptions.map((interest) => {
            const selected = interests.includes(interest)

            return (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterestChange(interest)}
                aria-pressed={selected}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                  selected
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-border bg-white text-body hover:border-brand-300'
                }`}
              >
                {selected && <span className="mr-1">✓</span>}
                {interest}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-3 flex items-center gap-2">
          <Target size={18} className="text-brand-600" />
          <h3 className="text-sm font-semibold text-heading">
            Learning Goal
          </h3>
        </div>

        <input
          type="text"
          value={learningGoal}
          onChange={(event) => setLearningGoal(event.target.value)}
          placeholder="Enter your learning goal"
          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-heading outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Save Preferences
        </button>
      </div>
    </section>
  )
}

export default LearningPreferences