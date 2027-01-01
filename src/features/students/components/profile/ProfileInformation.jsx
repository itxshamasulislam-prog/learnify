import { useState } from 'react'
import { Save } from 'lucide-react'
import { toast } from 'sonner'

function ProfileInformation({ profile, onSave }) {
  const [formData, setFormData] = useState({
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    bio: profile.bio,
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.fullName.trim() || !formData.email.trim()) {
      toast.error('Name and email are required.')
      return
    }

    onSave(formData)
    toast.success('Profile information updated successfully.')
  }

  const inputClass =
    'mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100'

  return (
    <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-heading">
          Personal Information
        </h2>
        <p className="mt-1 text-sm text-muted">
          Update your personal details and profile information.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium text-body">
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputClass}
              required
            />
          </label>

          <label className="block text-sm font-medium text-body">
            Email Address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={inputClass}
              required
            />
          </label>

          <label className="block text-sm font-medium text-body">
            Phone Number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-medium text-body">
            Location
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your location"
              className={inputClass}
            />
          </label>
        </div>

        <label className="mt-5 block text-sm font-medium text-body">
          About Me
          <textarea
            name="bio"
            rows={4}
            value={formData.bio}
            onChange={handleChange}
            placeholder="Tell us something about yourself..."
            className={`${inputClass} resize-y`}
          />
        </label>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProfileInformation