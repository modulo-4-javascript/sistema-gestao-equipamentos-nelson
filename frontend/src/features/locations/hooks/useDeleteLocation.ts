import { useState } from 'react'
import { getRequestErrorMessage } from '../../../shared/http/getRequestErrorMessage'
import { locationService } from '../services/locationService'

export function useDeleteLocation() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function remove(locationId: string) {
    setIsLoading(true)
    setErrorMessage('')

    try {
      await locationService.deleteLocation(locationId)
    } catch (error) {
      setErrorMessage(getRequestErrorMessage(error))
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    remove,
    isLoading,
    errorMessage,
  }
}