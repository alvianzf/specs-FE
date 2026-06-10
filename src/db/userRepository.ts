import { db } from './database'
import type { User } from '@/types/user'

export const userRepository = {
  async getAll(): Promise<User[]> {
    return db.users.orderBy('createdAt').toArray()
  },

  async getById(id: number): Promise<User | undefined> {
    return db.users.get(id)
  },

  async getByUsername(username: string): Promise<User | undefined> {
    return db.users
      .filter((u) => u.username.toLowerCase() === username.toLowerCase())
      .first()
  },

  async create(data: Omit<User, 'id' | 'createdAt'>): Promise<number> {
    return db.users.add({ ...data, createdAt: new Date() })
  },

  async update(id: number, data: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<void> {
    await db.users.update(id, data)
  },

  async delete(id: number): Promise<void> {
    await db.users.delete(id)
  },

  async count(): Promise<number> {
    return db.users.count()
  },

  async usernameExists(username: string, excludeId?: number): Promise<boolean> {
    const user = await userRepository.getByUsername(username)
    if (!user) return false
    if (excludeId !== undefined && user.id === excludeId) return false
    return true
  },
}
