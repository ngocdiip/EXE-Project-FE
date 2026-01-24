import { getMockUserByEmail, mockUsers } from '@/mocks/data'
import { useAuthStore } from '@/stores/authStore'
import { AuthToken, LoginRequest, RegisterRequest, User } from '@/types'

// ============= MOCK AUTH SERVICE =============
// Giả lập API authentication với mock data

const MOCK_DELAY = 800 // ms

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Mock login function
 */
export const login = async (
  credentials: LoginRequest
): Promise<{ user: User; token: AuthToken }> => {
  await delay(MOCK_DELAY)

  const user = getMockUserByEmail(credentials.email)

  if (!user) {
    throw new Error('Email hoặc mật khẩu không đúng')
  }

  // Mock token
  const token: AuthToken = {
    accessToken: `mock_token_${user.id}_${Date.now()}`,
    refreshToken: `mock_refresh_${user.id}_${Date.now()}`,
    expiresIn: 3600,
  }

  return { user, token }
}

/**
 * Mock register function
 */
export const register = async (
  data: RegisterRequest
): Promise<{ user: User; token: AuthToken }> => {
  await delay(MOCK_DELAY)

  // Check if email already exists
  const existing = getMockUserByEmail(data.email)
  if (existing) {
    throw new Error('Email đã được sử dụng')
  }

  // Create new user
  const newUser: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    role: data.role,
    fullName: data.fullName,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
    createdAt: new Date().toISOString(),
  }

  // Add to mock users (in memory only)
  mockUsers.push(newUser)

  // Mock token
  const token: AuthToken = {
    accessToken: `mock_token_${newUser.id}_${Date.now()}`,
    refreshToken: `mock_refresh_${newUser.id}_${Date.now()}`,
    expiresIn: 3600,
  }

  return { user: newUser, token }
}

/**
 * Mock logout function
 */
export const logout = async (): Promise<void> => {
  await delay(300)
  useAuthStore.getState().clearAuth()
}

/**
 * Mock refresh token function
 */
export const refreshToken = async (): Promise<AuthToken> => {
  await delay(MOCK_DELAY)

  const { user } = useAuthStore.getState()

  if (!user) {
    throw new Error('No user found')
  }

  const token: AuthToken = {
    accessToken: `mock_token_${user.id}_${Date.now()}`,
    refreshToken: `mock_refresh_${user.id}_${Date.now()}`,
    expiresIn: 3600,
  }

  return token
}

/**
 * Get current user info
 */
export const getCurrentUser = async (): Promise<User> => {
  await delay(300)

  const { user } = useAuthStore.getState()

  if (!user) {
    throw new Error('Not authenticated')
  }

  return user
}

/**
 * Check if user has required role
 */
export const hasRole = (requiredRoles: string[]): boolean => {
  const { user } = useAuthStore.getState()
  if (!user) return false
  return requiredRoles.includes(user.role)
}

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  const { isAuthenticated } = useAuthStore.getState()
  return isAuthenticated
}
