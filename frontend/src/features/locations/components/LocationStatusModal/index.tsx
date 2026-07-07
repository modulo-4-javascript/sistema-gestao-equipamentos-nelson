import { Form, Input, Modal, Select } from 'antd'
import { useEffect } from 'react'
import {
  getLocationStatusLabel,
  type LocationDetails,
  type LocationStatus,
} from '../../types/location'

export interface LocationStatusFormValues {
  status: LocationStatus
  note?: string
}

interface LocationStatusModalProps {
  location?: LocationDetails
  open: boolean
  confirmLoading?: boolean
  statusOptions: LocationStatus[]
  onCancel: () => void
  onSubmit: (values: LocationStatusFormValues) => void | Promise<void>
}

export function LocationStatusModal({
  location,
  open,
  confirmLoading = false,
  statusOptions,
  onCancel,
  onSubmit,
}: LocationStatusModalProps) {
  const [form] = Form.useForm<LocationStatusFormValues>()

  useEffect(() => {
    if (!open) {
      form.resetFields()
      return
    }

    form.setFieldsValue({
      status: location?.status,
      note: '',
    })
  }, [form, location, open])

  async function handleOk() {
    const values = await form.validateFields()
    await onSubmit(values)
  }

  return (
    <Modal
      destroyOnHidden
      confirmLoading={confirmLoading}
      okText="Salvar situação"
      open={open}
      title="Mudar situação do local"
      onCancel={onCancel}
      onOk={handleOk}
    >
      <Form form={form} layout="vertical" name="location-status-form">
        <Form.Item
          label="Local"
        >
          <Input value={location?.name ?? ''} disabled />
        </Form.Item>

        <Form.Item
          label="Nova situação"
          name="status"
          rules={[{ required: true, message: 'Selecione a nova situação.' }]}
        >
          <Select
            options={statusOptions.map((status) => ({
              label: getLocationStatusLabel(status),
              value: status,
            }))}
          />
        </Form.Item>

        <Form.Item label="Observação" name="note">
          <Input.TextArea
            placeholder="Informe o motivo da alteração, se necessário"
            rows={3}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}