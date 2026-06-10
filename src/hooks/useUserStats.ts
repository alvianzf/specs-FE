import { useEffect } from 'react'
import { useUserStore } from '@/stores/userStore'
import { useAuth } from './useAuth'

export function useUserStats() {
  const { currentUser } = useAuth()
  const { users, fetchAll, isLoading } = useUserStore()

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  return {
    totalUsers: users.length,
    currentUser,
    isLoading,
  }
}
