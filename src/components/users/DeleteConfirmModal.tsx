import { useState } from 'react'
import type { User } from '@/types/user'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

interface DeleteConfirmModalProps {
  user: User
  isOpen: boolean
  onClose: () => void
  onConfirm: () => Promise<void>
}

export function DeleteConfirmModal({ user, isOpen, onClose, onConfirm }: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleConfirm = async () => {
    setIsDeleting(true)
    try {
      await onConfirm()
      onClose()
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete User"
      size="sm"
      footer={
        <div className="modal-footer-actions">
          <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            isLoading={isDeleting}
            id="confirm-delete-user"
          >
            Delete
          </Button>
        </div>
      }
    >
      <p className="delete-confirm__message">
        Are you sure you want to delete{' '}
        <strong className="delete-confirm__username">"{user.username}"</strong>?
        This action cannot be undone.
      </p>
    </Modal>
  )
}
