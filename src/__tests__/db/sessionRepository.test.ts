import { describe, it, expect, beforeEach } from 'vitest'
import Dexie from 'dexie'
import { AppDatabase } from '@/db/database'

let db: AppDatabase

beforeEach(async () => {
  await Dexie.delete('session-test')
  db = new AppDatabase()
  // @ts-expect-error override name for isolation
  db.name = 'session-test-' + Math.random()
  await db.open()
  await db.sessions.clear()
})

describe('sessionRepository', () => {
  it('saves and retrieves a session', async () => {
    await db.sessions.clear()
    await db.sessions.add({ userId: 42, createdAt: new Date() })
    const session = await db.sessions.orderBy('createdAt').last()
    expect(session?.userId).toBe(42)
  })

  it('returns undefined when no session exists', async () => {
    await db.sessions.clear()
    const session = await db.sessions.orderBy('createdAt').last()
    expect(session).toBeUndefined()
  })

  it('clears all sessions', async () => {
    await db.sessions.add({ userId: 1, createdAt: new Date() })
    await db.sessions.add({ userId: 2, createdAt: new Date() })
    await db.sessions.clear()
    const count = await db.sessions.count()
    expect(count).toBe(0)
  })

  it('replacing session: clear then add gives exactly one record', async () => {
    await db.sessions.add({ userId: 1, createdAt: new Date() })
    await db.sessions.clear()
    await db.sessions.add({ userId: 99, createdAt: new Date() })
    const count = await db.sessions.count()
    expect(count).toBe(1)
    const session = await db.sessions.orderBy('createdAt').last()
    expect(session?.userId).toBe(99)
  })
})
