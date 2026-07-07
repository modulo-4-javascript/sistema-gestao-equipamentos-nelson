import { Alert, Spin, Table } from 'antd'
import type { TableProps } from 'antd'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppLayout } from '../../../../app/layout/AppLayout'
import { SummaryCards, type SummaryCardItem } from '../../../../shared/components/SummaryCards'
import { useLocationDetails } from '../../hooks/useLocationDetails'
import { useLocationEquipment } from '../../hooks/useLocationEquipment'
import { useLocationHistory } from '../../hooks/useLocationHistory'
import {
  formatLocationDate,
  getLocationStatusLabel,
  getLocationTypeLabel,
  type LocationEquipment,
  type LocationHistoryItem,
} from '../../types/location'
import {
  BackButton,
  Card,
  CardTitle,
  Container,
  ContentGrid,
  HeaderCard,
  HeaderInfo,
  InfoGrid,
  InfoItem,
  InfoLabel,
  InfoValue,
  StarterBox,
  Subtitle,
  Title,
} from './styles'

const defaultPageSize = 10

function buildEquipmentSummaryCards(summary?: {
  total: number
  available: number
  inMaintenance: number
  inactive: number
}): SummaryCardItem[] {
  return [
    {
      id: 'total',
      title: 'Equipamentos',
      value: summary?.total ?? 0,
      icon: 'equipment',
      lineColor: 'linear-gradient(90deg, #002A64, #007C8C)',
      iconBackground: '#E1E8FD',
    },
    {
      id: 'available',
      title: 'Disponíveis',
      value: summary?.available ?? 0,
      icon: 'active',
      lineColor: '#25B8A7',
      iconBackground: '#E6FFFB',
    },
    {
      id: 'maintenance',
      title: 'Em manutenção',
      value: summary?.inMaintenance ?? 0,
      icon: 'maintenance',
      lineColor: '#007C8C',
      iconBackground: '#E6F4FF',
    },
    {
      id: 'inactive',
      title: 'Inativos',
      value: summary?.inactive ?? 0,
      icon: 'inactive',
      lineColor: '#6B7280',
      iconBackground: '#F3F4F6',
    },
  ]
}

export function LocationDetailsPage() {
  const navigate = useNavigate()
  const { locationId } = useParams()
  const [equipmentPage, setEquipmentPage] = useState(1)
  const [equipmentPageSize, setEquipmentPageSize] = useState(defaultPageSize)

  const locationQuery = useLocationDetails(locationId)
  const equipmentQuery = useLocationEquipment(locationId, {
    page: equipmentPage,
    pageSize: equipmentPageSize,
  })
  const historyQuery = useLocationHistory(locationId, {
    page: 1,
    pageSize: 10,
  })

  const location = locationQuery.data
  const equipment = equipmentQuery.data?.data ?? []
  const equipmentMeta = equipmentQuery.data?.meta
  const history = historyQuery.data?.data ?? []

  const equipmentColumns: TableProps<LocationEquipment>['columns'] = [
    {
      title: 'Equipamento',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Código',
      dataIndex: 'code',
      key: 'code',
    },
    {
      title: 'Tipo',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
  ]

  const historyColumns: TableProps<LocationHistoryItem>['columns'] = [
    {
      title: 'Evento',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Descrição',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Data',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (value?: string) => formatLocationDate(value),
    },
  ]

  const isLoading =
    locationQuery.isLoading ||
    equipmentQuery.isLoading ||
    historyQuery.isLoading

  const errorMessage =
    locationQuery.errorMessage ||
    equipmentQuery.errorMessage ||
    historyQuery.errorMessage

  if (!locationId) {
    return (
      <AppLayout currentPage="Localizações">
        <Container>
          <StarterBox>Localização não informada.</StarterBox>
        </Container>
      </AppLayout>
    )
  }

  if (isLoading && !location) {
    return (
      <AppLayout currentPage="Localizações">
        <Container>
          <Spin />
        </Container>
      </AppLayout>
    )
  }

  if (errorMessage && !location) {
    return (
      <AppLayout currentPage="Localizações">
        <Container>
          <Alert
            showIcon
            message="Erro ao carregar localização"
            description={errorMessage}
            type="error"
          />
        </Container>
      </AppLayout>
    )
  }

  if (!location) {
    return (
      <AppLayout currentPage="Localizações">
        <Container>
          <StarterBox>Localização não encontrada.</StarterBox>
        </Container>
      </AppLayout>
    )
  }

  return (
    <AppLayout currentPage="Localizações">
      <Container>
        <HeaderCard>
          <HeaderInfo>
            <BackButton type="button" onClick={() => navigate('/locations')}>
              ← Voltar para localizações
            </BackButton>

            <Title>{location.name}</Title>
            <Subtitle>
              {location.code} • {getLocationStatusLabel(location.status)}
            </Subtitle>
          </HeaderInfo>
        </HeaderCard>

        <SummaryCards
          ariaLabel="Resumo dos equipamentos vinculados"
          summaries={buildEquipmentSummaryCards(location.equipmentSummary)}
        />

        {errorMessage && (
          <Alert
            showIcon
            message="Alguns dados não puderam ser carregados"
            description={errorMessage}
            type="warning"
          />
        )}

        <ContentGrid>
          <Card>
            <CardTitle>Informações gerais</CardTitle>

            <InfoGrid>
              <InfoItem>
                <InfoLabel>Tipo</InfoLabel>
                <InfoValue>{getLocationTypeLabel(location.type)}</InfoValue>
              </InfoItem>

              <InfoItem>
                <InfoLabel>Prédio</InfoLabel>
                <InfoValue>{location.building ?? 'Não informado'}</InfoValue>
              </InfoItem>

              <InfoItem>
                <InfoLabel>Andar</InfoLabel>
                <InfoValue>{location.floor ?? 'Não informado'}</InfoValue>
              </InfoItem>

              <InfoItem>
                <InfoLabel>Sala</InfoLabel>
                <InfoValue>{location.room ?? 'Não informado'}</InfoValue>
              </InfoItem>

              <InfoItem>
                <InfoLabel>Criado em</InfoLabel>
                <InfoValue>{formatLocationDate(location.createdAt)}</InfoValue>
              </InfoItem>

              <InfoItem>
                <InfoLabel>Atualizado em</InfoLabel>
                <InfoValue>{formatLocationDate(location.updatedAt)}</InfoValue>
              </InfoItem>
            </InfoGrid>
          </Card>

          <Card>
            <CardTitle>Histórico</CardTitle>

            <Table
              columns={historyColumns}
              dataSource={history}
              loading={historyQuery.isLoading}
              pagination={false}
              rowKey="id"
              size="small"
            />
          </Card>
        </ContentGrid>

        <Card>
          <CardTitle>Equipamentos vinculados</CardTitle>

          <Table
            columns={equipmentColumns}
            dataSource={equipment}
            loading={equipmentQuery.isLoading}
            pagination={{
              current: equipmentPage,
              pageSize: equipmentPageSize,
              total: equipmentMeta?.total ?? 0,
              onChange: (page, nextPageSize) => {
                setEquipmentPage(page)
                setEquipmentPageSize(nextPageSize)
              },
            }}
            rowKey="id"
          />
        </Card>
      </Container>
    </AppLayout>
  )
}