import { useCallback, useEffect, useState } from 'react'
import { getRequestErrorMessage } from '../../../shared/http/getRequestErrorMessage'
import { locationService } from '../services/locationService'
import type {
  GetLocationEquipmentParams,
  LocationEquipment,
  PaginatedResult,
} from '../types/location'

export function useLocationEquipment(
  locationId?: string,
  params: GetLocationEquipmentParams = {},
) {
  const { page, pageSize, status } = params
  const [data, setData] = useState<PaginatedResult<LocationEquipment>>()
  const [isLoading, setIsLoading] = useState(Boolean(locationId))
  const [errorMessage, setErrorMessage] = useState('')

  const loadLocationEquipment = useCallback(async () => {
    if (!locationId) {
      setData(undefined)
      setErrorMessage('Localização não informada.')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setErrorMessage('')

    try {
      const result = await locationService.getLocationEquipment(locationId, {
        page,
        pageSize,
        status,
      })
      setData(result)
    } catch (error) {
      setData(undefined)
      setErrorMessage(getRequestErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }, [locationId, page, pageSize, status])

  useEffect(() => {
  void Promise.resolve().then(loadLocationEquipment)
}, [loadLocationEquipment])

  return {
    data,
    isLoading,
    errorMessage,
    reload: loadLocationEquipment,
  }
}