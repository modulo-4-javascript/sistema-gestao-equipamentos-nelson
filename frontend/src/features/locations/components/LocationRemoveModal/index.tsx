import { Modal, Typography } from 'antd'
import type { LocationDetails } from '../../types/location'

interface LocationRemoveModalProps {
  location?: LocationDetails
  open: boolean
  confirmLoading?: boolean
  onCancel: () => void
  onConfirm: () => void | Promise<void>
}

export function LocationRemoveModal({
  location,
  open,
  confirmLoading = false,
  onCancel,
  onConfirm,
}: LocationRemoveModalProps) {
  return (
    <Modal
      centered
      confirmLoading={confirmLoading}
      okButtonProps={{ danger: true }}
      okText="Excluir local"
      open={open}
      title="Excluir localização"
      onCancel={onCancel}
      onOk={onConfirm}
    >
      <Typography.Paragraph>
        Tem certeza que deseja excluir o local{' '}
        <Typography.Text strong>{location?.name}</Typography.Text>?
      </Typography.Paragraph>

      <Typography.Paragraph type="secondary">
        Se existirem equipamentos vinculados a esta localização, a API pode
        bloquear a exclusão e mostrar uma mensagem de erro.
      </Typography.Paragraph>
    </Modal>
  )
}