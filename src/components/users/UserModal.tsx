import { useState } from 'react'
import type { User } from '@/types/user'
import type { UserFormValues, UserFormErrors } from '@/types/forms'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { userRepository } from '@/db/userRepository'

interface UserModalProps {
  mode: 'create' | 'edit'
  user?: User
  isOpen: boolean
  onClose: () => void
  onSave: (values: UserFormValues) => Promise<void>
}

const ROLE_OPTIONS = [
  { label: 'User', value: 'user' },
  { label: 'Admin', value: 'admin' },
]

function validate(values: UserFormValues, mode: 'create' | 'edit', isSelf: boolean): UserFormErrors {
  const errors: UserFormErrors = {}
  if (!values.username.trim()) {
    errors.username = 'Username is required.'
  } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(values.username)) {
    errors.username = 'Username must be 3–20 characters: letters, numbers, underscores only.'
  }
  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  } else if (values.fullName.trim().length < 2 || values.fullName.trim().length > 50) {
    errors.fullName = 'Full name must be 2–50 characters.'
  }
  if (mode === 'create') {
    if (!values.password) {
      errors.password = 'Password is required.'
    } else if (values.password.length < 8) {
      errors.password = 'Password must be at least 8 characters.'
    }
  } else if (values.password && values.password.length < 8) {
    errors.password = 'New password must be at least 8 characters.'
  }
  if (isSelf && values.role !== 'admin') {
    errors.role = 'You cannot remove your own admin role.'
  }
  return errors
}

interface UserModalPropsWithSelf extends UserModalProps {
  currentUserId?: number
}

export function UserModal({
  mode,
  user,
  isOpen,
  onClose,
  onSave,
  currentUserId,
}: UserModalPropsWithSelf) {
  const isSelf = !!user?.id && user.id === currentUserId

  const [values, setValues] = useState<UserFormValues>({
    username: user?.username ?? '',
    fullName: user?.fullName ?? '',
    password: '',
    role: user?.role ?? 'user',
  })
  const [errors, setErrors] = useState<UserFormErrors>({})
  const [globalError, setGlobalError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  // Reset form when modal opens/user changes
  const resetForm = () => {
    setValues({
      username: user?.username ?? '',
      fullName: user?.fullName ?? '',
      password: '',
      role: user?.role ?? 'user',
    })
    setErrors({})
    setGlobalError(null)
  }

  const set = (field: keyof UserFormValues) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
    setGlobalError(null)
  }

  const handleSave = async () => {
    const validationErrors = validate(values, mode, isSelf)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    // Check username uniqueness
    const exists = await userRepository.usernameExists(values.username, user?.id)
    if (exists) {
      setErrors((e) => ({ ...e, username: 'Username is already taken.' }))
      return
    }
    setIsSaving(true)
    try {
      await onSave(values)
      resetForm()
      onClose()
    } catch {
      setGlobalError('Failed to save user. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const title = mode === 'create' ? 'Add User' : `Edit User — ${user?.username ?? ''}`

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={title}
      size="md"
      footer={
        <div className="modal-footer-actions">
          <Button variant="secondary" onClick={handleClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            isLoading={isSaving}
            id={mode === 'create' ? 'save-create-user' : 'save-edit-user'}
          >
            {mode === 'create' ? 'Add User' : 'Save Changes'}
          </Button>
        </div>
      }
    >
      <div className="user-form">
        {globalError && <ErrorMessage message={globalError} />}
        <Input
          id="user-form-username"
          label="Username"
          value={values.username}
          onChange={set('username')}
          error={errors.username}
          required
          autoComplete="username"
          disabled={isSaving}
        />
        <Input
          id="user-form-fullname"
          label="Full Name"
          value={values.fullName}
          onChange={set('fullName')}
          error={errors.fullName}
          required
          autoComplete="name"
          disabled={isSaving}
        />
        <Input
          id="user-form-password"
          label={mode === 'edit' ? 'New Password (leave blank to keep existing)' : 'Password'}
          type="password"
          value={values.password}
          onChange={set('password')}
          error={errors.password}
          required={mode === 'create'}
          showPasswordToggle
          autoComplete={mode === 'create' ? 'new-password' : 'new-password'}
          disabled={isSaving}
        />
        <Select
          id="user-form-role"
          label="Role"
          value={values.role}
          onChange={set('role')}
          options={ROLE_OPTIONS}
          error={errors.role}
          required
          disabled={isSaving || isSelf}
        />
        {isSelf && (
          <p className="user-form__self-note">
            You cannot change your own role.
          </p>
        )}
      </div>
    </Modal>
  )
}
