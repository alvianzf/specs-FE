import { useUserStore } from '@/stores/userStore'

export function useUsers() {
  const users = useUserStore((s) => s.users)
  const isLoading = useUserStore((s) => s.isLoading)
  const error = useUserStore((s) => s.error)
  const fetchAll = useUserStore((s) => s.fetchAll)
  const createUser = useUserStore((s) => s.createUser)
  const updateUser = useUserStore((s) => s.updateUser)
  const deleteUser = useUserStore((s) => s.deleteUser)

  return { users, isLoading, error, fetchAll, createUser, updateUser, deleteUser }
}
