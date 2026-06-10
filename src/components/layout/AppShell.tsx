import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const initials = currentUser?.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?'

  return (
    <div className="app-shell">
      <header className="app-nav">
        <div className="app-nav__brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span className="app-nav__brand-name">UserManager</span>
        </div>
        {currentUser && (
          <div className="app-nav__user">
            <div className="app-nav__avatar" aria-hidden="true">{initials}</div>
            <div className="app-nav__user-info">
              <span className="app-nav__user-name">{currentUser.fullName}</span>
              <span className={`app-nav__role-badge app-nav__role-badge--${currentUser.role}`}>
                {currentUser.role}
              </span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleLogout}
              id="logout-button"
            >
              Logout
            </Button>
          </div>
        )}
      </header>
      <main className="app-main">{children}</main>
    </div>
  )
}
