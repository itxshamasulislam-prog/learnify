import { useEffect, useState } from 'react'
import useAuth from '../../auth/hooks/useAuth'
import supabase from '../../../lib/supabase'

import ProfileHeader from '../components/profile/ProfileHeader'
import ProfileInformation from '../components/profile/ProfileInformation'
import LearningPreferences from '../components/profile/LearningPreferences'

function StudentProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
  })

  useEffect(() => {
    if (!user?.id) return

    supabase
      .from('profiles')
      .select('name,email,avatar_url,slug,title,bio')
      .eq('id', user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error && data) {
          setProfile((previous) => ({
            ...previous,
            name: data.name,
            email: data.email,
            avatar: data.avatar_url,
            slug: data.slug,
            title: data.title,
            bio: data.bio,
          }))
        }
      })
  }, [user])

  const handleProfileSave = async (updatedInformation) => {
    if (!user?.id) return

    const { error } = await supabase
      .from('profiles')
      .update({
        name: updatedInformation.name,
        bio: updatedInformation.bio,
      })
      .eq('id', user.id)

    if (error) throw error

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