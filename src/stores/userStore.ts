import { create } from 'zustand'
import { userRepository } from '@/db/userRepository'
import type { User } from '@/types/user'
import type { UserFormValues } from '@/types/forms'
import bcrypt from 'bcryptjs'

interface UserState {
  users: User[]
  isLoading: boolean
  error: string | null
  fetchAll: () => Promise<void>
  createUser: (data: UserFormValues) => Promise<void>
  updateUser: (id: number, data: UserFormValues, existingHash: string) => Promise<void>
  deleteUser: (id: number) => Promise<void>
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null })
    try {
      const users = await userRepository.getAll()
      set({ users, isLoading: false })
    } catch {
      set({ error: 'Failed to load users.', isLoading: false })
    }
  },

  createUser: async (data: UserFormValues) => {
    set({ isLoading: true, error: null })
    try {
      const passwordHash = await bcrypt.hash(data.password, 10)
      await userRepository.create({
        username: data.username,
        fullName: data.fullName,
        passwordHash,
        role: data.role,
      })
      const users = await userRepository.getAll()
      set({ users, isLoading: false })
    } catch {
      set({ error: 'Failed to create user.', isLoading: false })
      throw new Error('Failed to create user.')
    }
  },

  updateUser: async (id: number, data: UserFormValues, existingHash: string) => {
    set({ isLoading: true, error: null })
    try {
      const passwordHash = data.password
        ? await bcrypt.hash(data.password, 10)
        : existingHash
      await userRepository.update(id, {
        username: data.username,
        fullName: data.fullName,
        passwordHash,
        role: data.role,
      })
      const users = await userRepository.getAll()
      set({ users, isLoading: false })
    } catch {
      set({ error: 'Failed to update user.', isLoading: false })
      throw new Error('Failed to update user.')
    }
  },

  deleteUser: async (id: number) => {
    set({ isLoading: true, error: null })
    try {
      await userRepository.delete(id)
      const users = await userRepository.getAll()
      set({ users, isLoading: false })
    } catch {
      set({ error: 'Failed to delete user.', isLoading: false })
      throw new Error('Failed to delete user.')
    }
  },
}))
