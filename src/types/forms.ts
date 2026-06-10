import type { UserRole } from './user'

export interface UserFormValues {
  username: string
  fullName: string
  password: string
  role: UserRole
}

export interface UserFormErrors {
  username?: string
  fullName?: string
  password?: string
  role?: string
}
