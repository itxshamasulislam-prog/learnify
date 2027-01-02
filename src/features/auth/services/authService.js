import supabase from '../../../lib/supabase'

const getProfile = async (authUser) => {
  if (!authUser) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('id,name,email,role,avatar_url,verified')
    .eq('id', authUser.id)
    .maybeSingle()

  if (error) throw error

  if (!data) {
    throw new Error('Your account profile could not be loaded')
  }

  const role = ['student', 'instructor', 'admin'].includes(data.role)
    ? data.role
    : 'student'

  return {
    id: data.id,
    name: data.name,
    email: data.email,
    role,
    avatar: data.avatar_url,
    verified: data.verified,
  }
}

const getCurrentUser = async () => {
  const { data, error } = await supabase.auth.getSession()

  if (error) throw error
  if (!data.session?.user) return null

  return getProfile(data.session.user)
}

const login = async ({ email, password }) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  })

  if (error) throw error
  if (!data.user) throw new Error('Unable to login')

  return getProfile(data.user)
}

const register = async ({ name, email, password, role }) => {
  const safeRole = role === 'instructor' ? 'instructor' : 'student'

  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: {
      data: {
        name: name.trim(),
        role: safeRole,
      },
    },
  })

  if (error) throw error

  if (data.user) {
    return getProfile(data.user)
  }

  return null
}

const verifyEmail = async (email) => {
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: email.trim().toLowerCase(),
  })

  if (error) throw error
  return true
}

const sendPasswordReset = async (email) => {
  const { error } = await supabase.auth.resetPasswordForEmail(
    email.trim().toLowerCase(),
    {
      redirectTo: `${window.location.origin}/reset-password`,
    },
  )

  if (error) throw error
  return true
}

const resetPassword = async ({ password }) => {
  const { data, error } = await supabase.auth.updateUser({ password })

  if (error) throw error
  return Boolean(data.user)
}

const logout = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange(callback)
}

const getRedirectPath = (role) => {
  const paths = {
    student: '/student/dashboard',
    instructor: '/instructor/dashboard',
    admin: '/admin/dashboard',
  }

  return paths[role] || '/'
}

const authService = {
  getProfile,
  onAuthStateChange,
  login,
  register,
  verifyEmail,
  sendPasswordReset,
  resetPassword,
  logout,
  getCurrentUser,
  getRedirectPath,
}

export default authService