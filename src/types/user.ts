export type UserRole = 'admin' | 'user'

export interface User {
  id?: number
  username: string
  passwordHash: string
  fullName: string
  role: UserRole
  createdAt: Date
}
