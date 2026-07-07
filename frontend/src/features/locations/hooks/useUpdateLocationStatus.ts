import { useState } from 'react'
import { getRequestErrorMessage } from '../../../shared/http/getRequestErrorMessage'
import { locationService } from '../services/locationService'
import type { UpdateLocationStatusPayload } from '../types/location'

interface UpdateLocationStatusParams {
  locationId: string
  payload: UpdateLocationStatusPayload
}

export function useUpdateLocationStatus() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function updateStatus({
    locationId,
    payload,
  }: UpdateLocationStatusParams) {
    setIsLoading(true)
    setErrorMessage('')

    try {
      return await locationService.updateLocationStatus(locationId, payload)
    } catch (error) {
      setErrorMessage(getRequestErrorMessage(error))
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    updateStatus,
    isLoading,
    errorMessage,
  }
}