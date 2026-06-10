import type { ReactNode } from 'react'

type Accent = 'blue' | 'green' | 'purple' | 'orange'

interface StatsCardProps {
  label: string
  value: string | number
  icon?: ReactNode
  accent?: Accent
}

export function StatsCard({ label, value, icon, accent = 'blue' }: StatsCardProps) {
  return (
    <div className={`stats-card stats-card--${accent}`}>
      {icon && <div className="stats-card__icon" aria-hidden="true">{icon}</div>}
      <div className="stats-card__body">
        <span className="stats-card__value">{value}</span>
        <span className="stats-card__label">{label}</span>
      </div>
    </div>
  )
}
