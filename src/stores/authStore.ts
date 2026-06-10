import { create } from 'zustand'
import bcrypt from 'bcryptjs'
import { userRepository } from '@/db/userRepository'
import { sessionRepository } from '@/db/sessionRepository'
import type { User } from '@/types/user'

interface AuthState {
  currentUser: User | null
  isLoading: boolean
  error: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  restore: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: null,
  isLoading: false,
  error: null,

  login: async (username: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      const user = await userRepository.getByUsername(username)
      if (!user) {
        set({ error: 'Invalid username or password.', isLoading: false })
        return
      }
      const valid = await bcrypt.compare(password, user.passwordHash)
      if (!valid) {
        set({ error: 'Invalid username or password.', isLoading: false })
        return
      }
      await sessionRepository.save(user.id!)
      set({ currentUser: user, isLoading: false, error: null })
    } catch {
      set({ error: 'An unexpected error occurred. Please try again.', isLoading: false })
    }
  },

  logout: async () => {
    await sessionRepository.clear()
    set({ currentUser: null, error: null })
  },

  restore: async () => {
    set({ isLoading: true })
    try {
      const session = await sessionRepository.get()
      if (!session) {
        set({ isLoading: false })
        return
      }
      const user = await userRepository.getById(session.userId)
      if (!user) {
        await sessionRepository.clear()
        set({ isLoading: false })
        return
      }
      set({ currentUser: user, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))
