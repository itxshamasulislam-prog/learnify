import { demoUsers } from '../../../data/auth'

const USERS_KEY = 'learnify_demo_users'
const SESSION_KEY = 'learnify_demo_session'

const getUsers = () => {
  try {
    const storedUsers = localStorage.getItem(USERS_KEY)
    return storedUsers ? JSON.parse(storedUsers) : demoUsers
  } catch {
    return demoUsers
  }
}

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const publicUser = (user) => {
  const safeUser = { ...user }
  delete safeUser.password

  return safeUser
}

const getCurrentUser = () => {
  try {
    const session = localStorage.getItem(SESSION_KEY)

    if (!session) return null

    const parsedSession = JSON.parse(session)
    const user = getUsers().find(
      (item) => item.id === parsedSession.userId,
    )

    return user ? publicUser(user) : null
  } catch {
    return null
  }
}

const login = async ({ email, password }) => {
  const user = getUsers().find(
    (item) =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      item.password === password,
  )

  if (!user) {
    throw new Error('Invalid email address or password')
  }

  if (!user.verified) {
    throw new Error('Please verify your email address first')
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      userId: user.id,
      createdAt: new Date().toISOString(),
    }),
  )

  return publicUser(user)
}

const register = async ({ name, email, password, role }) => {
  const users = getUsers()

  const existingUser = users.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
  )

  if (existingUser) {
    throw new Error('An account with this email already exists')
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role,
    verified: false,
    avatar: null,
  }

  saveUsers([...users, newUser])

  return publicUser(newUser)
}

const verifyEmail = async (email) => {
  const users = getUsers()

  const normalizedEmail = email.trim().toLowerCase()

  const userExists = users.some(
    (user) => user.email.toLowerCase() === normalizedEmail,
  )

  if (!userExists) {
    throw new Error('Account not found')
  }

  const updatedUsers = users.map((user) =>
    user.email.toLowerCase() === normalizedEmail
      ? { ...user, verified: true }
      : user,
  )

  saveUsers(updatedUsers)

  return true
}

const resetPassword = async ({ email, password }) => {
  const users = getUsers()
  const normalizedEmail = email.trim().toLowerCase()

  const userExists = users.some(
    (user) => user.email.toLowerCase() === normalizedEmail,
  )

  if (!userExists) {
    throw new Error('Account not found')
  }

  saveUsers(
    users.map((user) =>
      user.email.toLowerCase() === normalizedEmail
        ? { ...user, password }
        : user,
    ),
  )

  return true
}

const logout = () => {
  localStorage.removeItem(SESSION_KEY)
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
  login,
  register,
  verifyEmail,
  resetPassword,
  logout,
  getCurrentUser,
  getRedirectPath,
}

export default authService