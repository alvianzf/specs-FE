import { db } from './database'
import type { Session } from '@/types/session'

export const sessionRepository = {
  async get(): Promise<Session | undefined> {
    return db.sessions.orderBy('createdAt').last()
  },

  async save(userId: number): Promise<void> {
    await db.sessions.clear()
    await db.sessions.add({ userId, createdAt: new Date() })
  },

  async clear(): Promise<void> {
    await db.sessions.clear()
  },
}
