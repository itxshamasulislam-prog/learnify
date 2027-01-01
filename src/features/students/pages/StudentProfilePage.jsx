import { useState } from 'react'

import { studentProfile } from '../../../data/studentProfile'

import ProfileHeader from '../components/profile/ProfileHeader'
import ProfileInformation from '../components/profile/ProfileInformation'
import LearningPreferences from '../components/profile/LearningPreferences'

function StudentProfilePage() {
  const [profile, setProfile] = useState(studentProfile)

  const handleProfileSave = (updatedInformation) => {
    setProfile((previous) => ({
      ...previous,
      ...updatedInformation,
    }))
  }

  const handlePreferencesSave = (updatedPreferences) => {
    setProfile((previous) => ({
      ...previous,
      ...updatedPreferences,
    }))
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="text-sm font-medium text-brand-600">
          Account Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-heading">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your personal information and learning preferences.
        </p>
      </div>

      <ProfileHeader profile={profile} />

      <ProfileInformation
        profile={profile}
        onSave={handleProfileSave}
      />

      <LearningPreferences
        profile={profile}
        onSave={handlePreferencesSave}
      />
    </div>
  )
}

export default StudentProfilePage