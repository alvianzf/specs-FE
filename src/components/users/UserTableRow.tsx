import type { User } from '@/types/user'
import { Button } from '@/components/ui/Button'

interface UserTableRowProps {
  user: User
  isSelf: boolean
  isAdmin: boolean
  onEdit: () => void
  onDelete: () => void
}

const ROLE_LABELS: Record<string, string> = {
  admin: 'Admin',
  user: 'User',
}

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function UserTableRow({ user, isSelf, isAdmin, onEdit, onDelete }: UserTableRowProps) {
  return (
    <tr className={`user-row${isSelf ? ' user-row--self' : ''}`}>
      <td className="user-row__cell">
        <span className="user-row__username">{user.username}</span>
        {isSelf && <span className="user-row__self-badge">You</span>}
      </td>
      <td className="user-row__cell">{user.fullName}</td>
      <td className="user-row__cell">
        <span className={`role-badge role-badge--${user.role}`}>
          {ROLE_LABELS[user.role] ?? user.role}
        </span>
      </td>
      <td className="user-row__cell user-row__cell--date">{formatDate(user.createdAt)}</td>
      {isAdmin && (
        <td className="user-row__cell user-row__cell--actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            aria-label={`Edit ${user.username}`}
            id={`edit-user-${user.id}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={onDelete}
            disabled={isSelf}
            aria-label={isSelf ? 'Cannot delete your own account' : `Delete ${user.username}`}
            title={isSelf ? 'Cannot delete your own account' : undefined}
            id={`delete-user-${user.id}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete
          </Button>
        </td>
      )}
    </tr>
  )
}
