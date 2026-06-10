import { StatsCard } from './StatsCard'
import type { User } from '@/types/user'

interface StatsGridProps {
  totalUsers: number
  currentUser: User
}

export function StatsGrid({ totalUsers, currentUser }: StatsGridProps) {
  return (
    <div className="stats-grid">
      <StatsCard
        label="Total Users"
        value={totalUsers}
        accent="blue"
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        }
      />
      <StatsCard
        label="Logged in as"
        value={currentUser.fullName}
        accent="green"
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        }
      />
      <StatsCard
        label="Your Role"
        value={currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
        accent={currentUser.role === 'admin' ? 'purple' : 'orange'}
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        }
      />
    </div>
  )
}
