import bcrypt from 'bcryptjs'
import { db } from './database'

/**
 * Seeds the default admin account on first database population.
 * Dexie calls 'populate' only when the database is brand new.
 */
export async function seedDefaultAdmin(): Promise<void> {
  const count = await db.users.count()
  if (count > 0) return

  const passwordHash = await bcrypt.hash('admin123', 10)
  await db.users.add({
    username: 'admin',
    passwordHash,
    fullName: 'Administrator',
    role: 'admin',
    createdAt: new Date(),
  })
}
