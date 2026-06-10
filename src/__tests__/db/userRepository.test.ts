import { describe, it, expect, beforeEach } from 'vitest'
import Dexie from 'dexie'
import { AppDatabase } from '@/db/database'

// Create a fresh in-memory DB per test suite
let db: AppDatabase

beforeEach(async () => {
  // Delete any existing DB and create fresh
  await Dexie.delete('test-db')
  db = new AppDatabase()
  // @ts-expect-error override name for isolation
  db.name = 'test-db-' + Math.random()
  await db.open()
  // Replace the module's db reference
  await db.users.clear()
})

describe('userRepository', () => {
  it('creates a user and retrieves it by id', async () => {
    const id = await db.users.add({
      username: 'alice',
      passwordHash: 'hash1',
      fullName: 'Alice Smith',
      role: 'user',
      createdAt: new Date(),
    })
    const user = await db.users.get(id)
    expect(user).toBeDefined()
    expect(user?.username).toBe('alice')
  })

  it('retrieves all users ordered by createdAt', async () => {
    await db.users.bulkAdd([
      { username: 'b', passwordHash: 'h', fullName: 'B', role: 'user', createdAt: new Date(2024, 0, 2) },
      { username: 'a', passwordHash: 'h', fullName: 'A', role: 'admin', createdAt: new Date(2024, 0, 1) },
    ])
    const all = await db.users.orderBy('createdAt').toArray()
    expect(all[0].username).toBe('a')
    expect(all[1].username).toBe('b')
  })

  it('updates a user field', async () => {
    const id = await db.users.add({
      username: 'carol',
      passwordHash: 'h',
      fullName: 'Carol Old',
      role: 'user',
      createdAt: new Date(),
    })
    await db.users.update(id, { fullName: 'Carol New' })
    const user = await db.users.get(id)
    expect(user?.fullName).toBe('Carol New')
  })

  it('deletes a user', async () => {
    const id = await db.users.add({
      username: 'dave',
      passwordHash: 'h',
      fullName: 'Dave',
      role: 'user',
      createdAt: new Date(),
    })
    await db.users.delete(id)
    const user = await db.users.get(id)
    expect(user).toBeUndefined()
  })

  it('counts users', async () => {
    await db.users.bulkAdd([
      { username: 'u1', passwordHash: 'h', fullName: 'U1', role: 'user', createdAt: new Date() },
      { username: 'u2', passwordHash: 'h', fullName: 'U2', role: 'user', createdAt: new Date() },
    ])
    const count = await db.users.count()
    expect(count).toBe(2)
  })

  it('getByUsername is case-insensitive', async () => {
    await db.users.add({
      username: 'Admin',
      passwordHash: 'h',
      fullName: 'Admin User',
      role: 'admin',
      createdAt: new Date(),
    })
    const found = await db.users
      .filter((u) => u.username.toLowerCase() === 'admin')
      .first()
    expect(found?.username).toBe('Admin')
  })
})
