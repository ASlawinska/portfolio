import { useEffect, useState } from "react"
import { getMeasurements } from "../services/measurementsService"
import type { Measurement } from "../types/database"

export function useMeasurements() {
  const [data, setData] = useState<Measurement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const measurements = await getMeasurements()
        if (active) setData(measurements)
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Nie udało się pobrać danych.")
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  return { data, loading, error }
}
