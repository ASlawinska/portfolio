import type { AnalyticsReading } from "./analytics"

export type Measurement = {
  id: number
  label: string
  value: number
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      measurements: {
        Row: Measurement
        Insert: {
          id?: number
          label: string
          value: number
          created_at?: string
        }
        Update: {
          id?: number
          label?: string
          value?: number
          created_at?: string
        }
        Relationships: []
      }
      analytics_readings: {
        Row: AnalyticsReading
        Insert: Omit<AnalyticsReading, "id" | "created_at"> & {
          id?: number
          created_at?: string
        }
        Update: Partial<AnalyticsReading>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
