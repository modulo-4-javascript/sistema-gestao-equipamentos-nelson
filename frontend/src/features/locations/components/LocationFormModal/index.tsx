import { Form, Input, Modal, Select } from 'antd'
import { useEffect } from 'react'
import {
  getLocationStatusLabel,
  getLocationTypeLabel,
  type LocationDetails,
  type LocationStatus,
  type LocationType,
} from '../../types/location'

export type LocationFormMode = 'create' | 'edit'

export interface LocationFormValues {
  code: string
  name: string
  type: LocationType
  building?: string
  floor?: string
  room?: string
  description?: string
  status: LocationStatus
}

interface LocationFormModalProps {
  location?: LocationDetails
  mode: LocationFormMode
  open: boolean
  confirmLoading?: boolean
  statusOptions: LocationStatus[]
  typeOptions: LocationType[]
  onCancel: () => void
  onSubmit: (values: LocationFormValues) => void | Promise<void>
}

export function LocationFormModal({
  location,
  mode,
  open,
  confirmLoading = false,
  statusOptions,
  typeOptions,
  onCancel,
  onSubmit,
}: LocationFormModalProps) {
  const [form] = Form.useForm<LocationFormValues>()

  useEffect(() => {
    if (!open) {
      form.resetFields()
      return
    }

    if (mode === 'edit' && location) {
      form.setFieldsValue({
        code: location.code,
        name: location.name,
        type: location.type,
        building: location.building,
        floor: location.floor,
        room: location.room,
        description: location.description ?? undefined,
        status: location.status,
      })
      return
    }

    form.setFieldsValue({
      status: 'ACTIVE',
    })
  }, [form, location, mode, open])

  async function handleOk() {
    const values = await form.validateFields()
    await onSubmit(values)
  }

  const title =
    mode === 'edit' ? 'Editar local' : 'Novo local'

  return (
    <Modal
      destroyOnHidden
      confirmLoading={confirmLoading}
      okText={mode === 'edit' ? 'Salvar alterações' : 'Cadastrar local'}
      open={open}
      title={title}
      onCancel={onCancel}
      onOk={handleOk}
    >
      <Form
        form={form}
        layout="vertical"
        name="location-form"
      >
        <Form.Item
          label="Código"
          name="code"
          rules={[
            { required: true, message: 'Informe o código do local.' },
            { min: 2, message: 'O código deve ter pelo menos 2 caracteres.' },
            { max: 20, message: 'O código deve ter no máximo 20 caracteres.' },
            {
              pattern: /^[A-Z0-9-]+$/,
              message: 'Use apenas letras maiúsculas, números e hífen.',
            },
          ]}
        >
          <Input placeholder="Ex.: LAB-03" />
        </Form.Item>

        <Form.Item
          label="Nome"
          name="name"
          rules={[
            { required: true, message: 'Informe o nome do local.' },
            { min: 2, message: 'O nome deve ter pelo menos 2 caracteres.' },
          ]}
        >
          <Input placeholder="Ex.: Laboratório 03" />
        </Form.Item>

        <Form.Item
          label="Tipo"
          name="type"
          rules={[{ required: true, message: 'Selecione o tipo do local.' }]}
        >
          <Select
            placeholder="Selecione o tipo"
            options={typeOptions.map((type) => ({
              label: getLocationTypeLabel(type),
              value: type,
            }))}
          />
        </Form.Item>

        <Form.Item label="Prédio" name="building">
          <Input placeholder="Ex.: Bloco A" />
        </Form.Item>

        <Form.Item label="Andar" name="floor">
          <Input placeholder="Ex.: 1º andar" />
        </Form.Item>

        <Form.Item label="Sala" name="room">
          <Input placeholder="Ex.: A101" />
        </Form.Item>

        <Form.Item
          label="Situação"
          name="status"
          rules={[{ required: true, message: 'Selecione a situação.' }]}
        >
          <Select
            options={statusOptions.map((status) => ({
              label: getLocationStatusLabel(status),
              value: status,
            }))}
          />
        </Form.Item>

        <Form.Item label="Descrição" name="description">
          <Input.TextArea
            placeholder="Observações sobre o local"
            rows={3}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}