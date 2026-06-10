import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

interface LoginFormProps {
  onSubmit: (username: string, password: string) => Promise<void>
  isLoading: boolean
  error: string | null
}

export function LoginForm({ onSubmit, isLoading, error }: LoginFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({ username: '', password: '' })

  const validate = (): boolean => {
    const errs = { username: '', password: '' }
    if (!username.trim()) errs.username = 'Username is required.'
    if (!password) errs.password = 'Password is required.'
    setFieldErrors(errs)
    return !errs.username && !errs.password
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    await onSubmit(username.trim(), password)
  }

  return (
    <form onSubmit={handleSubmit} className="login-form" noValidate>
      {error && <ErrorMessage message={error} />}
      <Input
        id="login-username"
        label="Username"
        value={username}
        onChange={(v) => { setUsername(v); setFieldErrors((e) => ({ ...e, username: '' })) }}
        error={fieldErrors.username}
        required
        autoComplete="username"
        disabled={isLoading}
      />
      <Input
        id="login-password"
        label="Password"
        type="password"
        value={password}
        onChange={(v) => { setPassword(v); setFieldErrors((e) => ({ ...e, password: '' })) }}
        error={fieldErrors.password}
        required
        showPasswordToggle
        autoComplete="current-password"
        disabled={isLoading}
      />
      <Button
        type="submit"
        fullWidth
        isLoading={isLoading}
        id="login-submit"
      >
        Log In
      </Button>
    </form>
  )
}
