import { supabase } from "./supabaseClient"
import type { AnalyticsReading } from "../types/analytics"

export async function getAnalyticsReadings(): Promise<AnalyticsReading[]> {
  const { data, error } = await supabase
    .from("analytics_readings")
    .select("id, period, category, value, target, created_at")
    .order("period", { ascending: true })

  if (error) {
    throw new Error(error.message)
  }

  return data ?? []
}
