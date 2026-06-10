import { useState } from 'react'
import type { User } from '@/types/user'
import { UserTableRow } from './UserTableRow'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

type SortField = 'username' | 'fullName' | 'role' | 'createdAt'
type SortDir = 'asc' | 'desc'

interface UserTableProps {
  users: User[]
  currentUserId: number
  isAdmin: boolean
  isLoading: boolean
  onEdit: (user: User) => void
  onDelete: (user: User) => void
  onAddUser?: () => void
}

function sortUsers(users: User[], field: SortField, dir: SortDir): User[] {
  return [...users].sort((a, b) => {
    let aVal: string | Date = a[field] as string | Date
    let bVal: string | Date = b[field] as string | Date
    if (field === 'createdAt') {
      aVal = new Date(aVal)
      bVal = new Date(bVal)
      return dir === 'asc'
        ? (aVal as Date).getTime() - (bVal as Date).getTime()
        : (bVal as Date).getTime() - (aVal as Date).getTime()
    }
    const cmp = String(aVal).localeCompare(String(bVal))
    return dir === 'asc' ? cmp : -cmp
  })
}

export function UserTable({
  users,
  currentUserId,
  isAdmin,
  isLoading,
  onEdit,
  onDelete,
  onAddUser,
}: UserTableProps) {
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const sorted = sortUsers(users, sortField, sortDir)

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="sort-icon sort-icon--inactive">
          <polyline points="6 9 12 3 18 9" /><polyline points="6 15 12 21 18 15" />
        </svg>
      )
    }
    return sortDir === 'asc' ? (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="sort-icon">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    ) : (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="sort-icon">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    )
  }

  if (isLoading) {
    return (
      <div className="user-table-container">
        <div className="user-table-skeleton">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-row" />
          ))}
        </div>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <EmptyState
        title="No users yet"
        description="Get started by creating the first user account."
        icon={
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-neutral-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
          </svg>
        }
        action={
          isAdmin && onAddUser ? (
            <Button onClick={onAddUser} id="empty-state-add-user">
              Add First User
            </Button>
          ) : undefined
        }
      />
    )
  }

  return (
    <div className="user-table-container">
      <div className="user-table-scroll">
        <table className="user-table" aria-label="Users">
          <thead>
            <tr className="user-table__head-row">
              <th className="user-table__th">
                <button className="sort-btn" onClick={() => handleSort('username')} aria-label="Sort by username">
                  Username <SortIcon field="username" />
                </button>
              </th>
              <th className="user-table__th">
                <button className="sort-btn" onClick={() => handleSort('fullName')} aria-label="Sort by full name">
                  Full Name <SortIcon field="fullName" />
                </button>
              </th>
              <th className="user-table__th">
                <button className="sort-btn" onClick={() => handleSort('role')} aria-label="Sort by role">
                  Role <SortIcon field="role" />
                </button>
              </th>
              <th className="user-table__th">
                <button className="sort-btn" onClick={() => handleSort('createdAt')} aria-label="Sort by created date">
                  Created <SortIcon field="createdAt" />
                </button>
              </th>
              {isAdmin && <th className="user-table__th user-table__th--actions">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sorted.map((user) => (
              <UserTableRow
                key={user.id}
                user={user}
                isSelf={user.id === currentUserId}
                isAdmin={isAdmin}
                onEdit={() => onEdit(user)}
                onDelete={() => onDelete(user)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
