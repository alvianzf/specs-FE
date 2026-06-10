import { describe, it, expect, beforeEach, vi } from 'vitest'
import bcrypt from 'bcryptjs'
import { useAuthStore } from '@/stores/authStore'
import { userRepository } from '@/db/userRepository'
import { sessionRepository } from '@/db/sessionRepository'

vi.mock('@/db/userRepository')
vi.mock('@/db/sessionRepository')

const mockUser = {
  id: 1,
  username: 'admin',
  passwordHash: '',
  fullName: 'Administrator',
  role: 'admin' as const,
  createdAt: new Date(),
}

beforeEach(async () => {
  // Reset store state
  useAuthStore.setState({ currentUser: null, isLoading: false, error: null })
  vi.clearAllMocks()
  // Set up a real hash for testing
  mockUser.passwordHash = await bcrypt.hash('admin123', 10)
})

describe('authStore.login', () => {
  it('logs in successfully with correct credentials', async () => {
    vi.mocked(userRepository.getByUsername).mockResolvedValue(mockUser)
    vi.mocked(sessionRepository.save).mockResolvedValue(undefined)

    await useAuthStore.getState().login('admin', 'admin123')

    const state = useAuthStore.getState()
    expect(state.currentUser?.username).toBe('admin')
    expect(state.error).toBeNull()
    expect(state.isLoading).toBe(false)
  })

  it('sets error with wrong password', async () => {
    vi.mocked(userRepository.getByUsername).mockResolvedValue(mockUser)
    vi.mocked(sessionRepository.save).mockResolvedValue(undefined)

    await useAuthStore.getState().login('admin', 'wrongpassword')

    const state = useAuthStore.getState()
    expect(state.currentUser).toBeNull()
    expect(state.error).toMatch(/invalid/i)
  })

  it('sets error with unknown username', async () => {
    vi.mocked(userRepository.getByUsername).mockResolvedValue(undefined)

    await useAuthStore.getState().login('nobody', 'anything')

    const state = useAuthStore.getState()
    expect(state.currentUser).toBeNull()
    expect(state.error).toMatch(/invalid/i)
  })
})

describe('authStore.logout', () => {
  it('clears currentUser and session', async () => {
    useAuthStore.setState({ currentUser: mockUser })
    vi.mocked(sessionRepository.clear).mockResolvedValue(undefined)

    await useAuthStore.getState().logout()

    const state = useAuthStore.getState()
    expect(state.currentUser).toBeNull()
    expect(sessionRepository.clear).toHaveBeenCalledOnce()
  })
})

describe('authStore.restore', () => {
  it('restores user from existing session', async () => {
    vi.mocked(sessionRepository.get).mockResolvedValue({ id: 1, userId: 1, createdAt: new Date() })
    vi.mocked(userRepository.getById).mockResolvedValue(mockUser)

    await useAuthStore.getState().restore()

    const state = useAuthStore.getState()
    expect(state.currentUser?.username).toBe('admin')
  })

  it('does not restore when no session exists', async () => {
    vi.mocked(sessionRepository.get).mockResolvedValue(undefined)

    await useAuthStore.getState().restore()

    expect(useAuthStore.getState().currentUser).toBeNull()
  })

  it('clears stale session when user no longer exists', async () => {
    vi.mocked(sessionRepository.get).mockResolvedValue({ id: 1, userId: 99, createdAt: new Date() })
    vi.mocked(userRepository.getById).mockResolvedValue(undefined)
    vi.mocked(sessionRepository.clear).mockResolvedValue(undefined)

    await useAuthStore.getState().restore()

    expect(useAuthStore.getState().currentUser).toBeNull()
    expect(sessionRepository.clear).toHaveBeenCalledOnce()
  })
})
