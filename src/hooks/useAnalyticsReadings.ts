import { useEffect, useState } from "react"
import { getAnalyticsReadings } from "../services/analyticsService"
import type { AnalyticsReading } from "../types/analytics"

export function useAnalyticsReadings() {
  const [data, setData] = useState<AnalyticsReading[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const readings = await getAnalyticsReadings()
        if (active) setData(readings)
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Nie udało się pobrać danych."
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void load()

    return () => {
      active = false
    }
  }, [])

  return { data, loading, error }
}
