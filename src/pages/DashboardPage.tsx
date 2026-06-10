import { useEffect, useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { StatsGrid } from '@/components/dashboard/StatsGrid'
import { UserTable } from '@/components/users/UserTable'
import { UserModal } from '@/components/users/UserModal'
import { DeleteConfirmModal } from '@/components/users/DeleteConfirmModal'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import { useUsers } from '@/hooks/useUsers'
import type { User } from '@/types/user'
import type { UserFormValues } from '@/types/forms'

export function DashboardPage() {
  const { currentUser } = useAuth()
  const { users, isLoading, fetchAll, createUser, updateUser, deleteUser } = useUsers()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editTarget, setEditTarget] = useState<User | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null)

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  if (!currentUser) return null
  const isAdmin = currentUser.role === 'admin'

  const handleCreate = async (values: UserFormValues) => {
    await createUser(values)
  }

  const handleUpdate = async (values: UserFormValues) => {
    if (!editTarget?.id) return
    await updateUser(editTarget.id, values, editTarget.passwordHash)
  }

  const handleDelete = async () => {
    if (!deleteTarget?.id) return
    await deleteUser(deleteTarget.id)
  }

  return (
    <AppShell>
      <div className="dashboard">
        <div className="dashboard__header">
          <div>
            <h1 className="dashboard__title">Dashboard</h1>
            <p className="dashboard__subtitle">Manage users and view statistics</p>
          </div>
          {isAdmin && (
            <Button
              onClick={() => setShowCreateModal(true)}
              id="add-user-button"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add User
            </Button>
          )}
        </div>

        <StatsGrid totalUsers={users.length} currentUser={currentUser} />

        <section className="dashboard__section">
          <h2 className="dashboard__section-title">Users</h2>
          <UserTable
            users={users}
            currentUserId={currentUser.id!}
            isAdmin={isAdmin}
            isLoading={isLoading}
            onEdit={(user) => setEditTarget(user)}
            onDelete={(user) => setDeleteTarget(user)}
            onAddUser={isAdmin ? () => setShowCreateModal(true) : undefined}
          />
        </section>
      </div>

      {/* Create modal */}
      <UserModal
        mode="create"
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreate}
        currentUserId={currentUser.id}
      />

      {/* Edit modal */}
      {editTarget && (
        <UserModal
          mode="edit"
          user={editTarget}
          isOpen={!!editTarget}
          onClose={() => setEditTarget(null)}
          onSave={handleUpdate}
          currentUserId={currentUser.id}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <DeleteConfirmModal
          user={deleteTarget}
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
        />
      )}
    </AppShell>
  )
}
