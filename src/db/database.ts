import Dexie, { type Table } from 'dexie'
import type { User } from '@/types/user'
import type { Session } from '@/types/session'

export class AppDatabase extends Dexie {
  users!: Table<User, number>
  sessions!: Table<Session, number>

  constructor() {
    super('local-user-mgmt')
    this.version(1).stores({
      users: '++id, &username, role, createdAt',
      sessions: '++id, userId, createdAt',
    })
  }
}

export const db = new AppDatabase()
