import { useAuthStore } from '@/stores/authStore'

export function useAuth() {
  const currentUser = useAuthStore((s) => s.currentUser)
  const isLoading = useAuthStore((s) => s.isLoading)
  const error = useAuthStore((s) => s.error)
  const login = useAuthStore((s) => s.login)
  const logout = useAuthStore((s) => s.logout)
  const restore = useAuthStore((s) => s.restore)
  const clearError = useAuthStore((s) => s.clearError)

  return { currentUser, isLoading, error, login, logout, restore, clearError }
}
