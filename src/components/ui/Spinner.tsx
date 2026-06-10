type SpinnerSize = 'sm' | 'md' | 'lg'
type SpinnerColor = 'brand' | 'white' | 'neutral'

const sizes: Record<SpinnerSize, number> = { sm: 16, md: 24, lg: 40 }
const colors: Record<SpinnerColor, string> = {
  brand: 'var(--color-brand)',
  white: '#fff',
  neutral: 'var(--color-neutral-400)',
}

interface SpinnerProps {
  size?: SpinnerSize
  color?: SpinnerColor
  label?: string
}

export function Spinner({ size = 'md', color = 'brand', label = 'Loading…' }: SpinnerProps) {
  const dim = sizes[size]
  const stroke = colors[color]
  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label={label}
      className="spinner"
    >
      <circle cx="12" cy="12" r="10" stroke={stroke} strokeWidth="3" strokeOpacity="0.2" />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
