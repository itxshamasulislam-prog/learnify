import { useState } from 'react'
import {
  Bell,
  Eye,
  EyeOff,
  LockKeyhole,
  Save,
  ShieldCheck,
} from 'lucide-react'
import { toast } from 'sonner'

function StudentSettingsPage() {
  const [notifications, setNotifications] = useState({
    courseUpdates: true,
    newLessons: true,
    announcements: true,
    learningReminders: false,
    emailNotifications: true,
  })

  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showLearningActivity: false,
  })

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [showPasswords, setShowPasswords] = useState(false)

  const handleNotificationChange = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }))
  }

  const handlePrivacyChange = (key) => {
    setPrivacy((previous) => ({
      ...previous,
      [key]: !previous[key],
    }))
  }

  const handlePasswordChange = (event) => {
    const { name, value } = event.target

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSavePreferences = () => {
    toast.success('Settings saved successfully.')
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      toast.error('Please complete all password fields.')
      return
    }

    if (passwords.newPassword.length < 8) {
      toast.error('New password must contain at least 8 characters.')
      return
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New password and confirmation do not match.')
      return
    }

    toast.info(
      'Password update will be connected to Supabase Authentication later.'
    )
  }

  const notificationItems = [
    {
      key: 'courseUpdates',
      title: 'Course Updates',
      description: 'Receive updates about your enrolled courses.',
    },
    {
      key: 'newLessons',
      title: 'New Lessons',
      description: 'Get notified when instructors publish new lessons.',
    },
    {
      key: 'announcements',
      title: 'Course Announcements',
      description: 'Receive important announcements from instructors.',
    },
    {
      key: 'learningReminders',
      title: 'Learning Reminders',
      description: 'Get reminders to continue your learning journey.',
    },
    {
      key: 'emailNotifications',
      title: 'Email Notifications',
      description: 'Receive Learnify notifications through email.',
    },
  ]

  const privacyItems = [
    {
      key: 'publicProfile',
      title: 'Public Profile',
      description: 'Allow others to view your public student profile.',
    },
    {
      key: 'showLearningActivity',
      title: 'Learning Activity',
      description: 'Allow others to see your learning activity.',
    },
  ]

  const toggleClass = (enabled) =>
    `relative h-6 w-11 rounded-full transition ${
      enabled ? 'bg-brand-600' : 'bg-slate-200'
    }`

  const inputClass =
    'mt-2 w-full rounded-lg border border-border px-4 py-3 text-sm text-heading outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100'

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="text-sm font-medium text-brand-600">
          Account Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-heading">
          Settings
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your account, notifications, privacy, and security.
        </p>
      </div>

      {/* Notification Settings */}
      <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Bell size={20} />
          </div>

          <div>
            <h2 className="font-bold text-heading">
              Notification Preferences
            </h2>
            <p className="mt-1 text-xs text-muted">
              Choose which notifications you want to receive.
            </p>
          </div>
        </div>

        <div className="divide-y divide-border">
          {notificationItems.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-heading">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notifications[item.key]}
                aria-label={item.title}
                onClick={() => handleNotificationChange(item.key)}
                className={`${toggleClass(notifications[item.key])} shrink-0`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                    notifications[item.key]
                      ? 'left-6'
                      : 'left-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy Settings */}
      <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2 className="font-bold text-heading">
              Privacy Settings
            </h2>
            <p className="mt-1 text-xs text-muted">
              Control the visibility of your student profile.
            </p>
          </div>
        </div>

        <div className="divide-y divide-border">
          {privacyItems.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-heading">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={privacy[item.key]}
                aria-label={item.title}
                onClick={() => handlePrivacyChange(item.key)}
                className={`${toggleClass(privacy[item.key])} shrink-0`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                    privacy[item.key] ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Password Settings */}
      <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <LockKeyhole size={20} />
          </div>

          <div>
            <h2 className="font-bold text-heading">
              Password & Security
            </h2>
            <p className="mt-1 text-xs text-muted">
              Manage your account password.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit}>
          <div className="space-y-4">
            {[
              {
                name: 'currentPassword',
                label: 'Current Password',
              },
              {
                name: 'newPassword',
                label: 'New Password',
              },
              {
                name: 'confirmPassword',
                label: 'Confirm New Password',
              },
            ].map((field) => (
              <label
                key={field.name}
                className="block text-sm font-medium text-body"
              >
                {field.label}

                <div className="relative">
                  <input
                    type={showPasswords ? 'text' : 'password'}
                    name={field.name}
                    value={passwords[field.name]}
                    onChange={handlePasswordChange}
                    className={`${inputClass} pr-12`}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                  />

                  {field.name === 'newPassword' && (
                    <button
                      type="button"
                      onClick={() =>
                        setShowPasswords((previous) => !previous)
                      }
                      aria-label={
                        showPasswords
                          ? 'Hide passwords'
                          : 'Show passwords'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-heading"
                    >
                      {showPasswords ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  )}
                </div>
              </label>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <LockKeyhole size={16} />
              Update Password
            </button>
          </div>
        </form>
      </section>

      {/* Save Settings */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSavePreferences}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <Save size={16} />
          Save Settings
        </button>
      </div>
    </div>
  )
}

export default StudentSettingsPage