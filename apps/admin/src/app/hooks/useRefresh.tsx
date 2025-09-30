import { useCallback, useState } from 'react'
import { useToast } from '@athlon/ui'

export function useRefresh(refreshFn?: () => Promise<void> | void) {
    const [isRefreshing, setIsRefreshing] = useState(false)
    const toast = useToast()
    const refresh = useCallback(async () => {
        setIsRefreshing(true)
        try {
            if (refreshFn) {
                await refreshFn()
            } else {
                // Simulate refresh delay if no function provided
                await new Promise((resolve) => setTimeout(resolve, 800))
            }
            toast.success('Refreshed successfully. The data has been updated.')
        } catch (err) {
            toast.error('Refresh failed. There was an error refreshing the data.')
        } finally {
            setIsRefreshing(false)
        }
    }, [refreshFn, toast])
    return {
        isRefreshing,
        refresh,
    }
}
