import { useState } from 'react'
import { getRequestErrorMessage } from '../../../shared/http/getRequestErrorMessage'
import { locationService } from '../services/locationService'
import type { UpdateLocationPayload } from '../types/location'

interface UpdateLocationParams {
  locationId: string
  payload: UpdateLocationPayload
}

export function useUpdateLocation() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function update({ locationId, payload }: UpdateLocationParams) {
    setIsLoading(true)
    setErrorMessage('')

    try {
      return await locationService.updateLocation(locationId, payload)
    } catch (error) {
      setErrorMessage(getRequestErrorMessage(error))
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    update,
    isLoading,
    errorMessage,
  }
}