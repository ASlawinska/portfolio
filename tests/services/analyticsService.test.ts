import { beforeEach, describe, expect, it, vi } from "vitest"
import { getAnalyticsReadings } from "../../src/services/analyticsService"
import { supabase } from "../../src/services/supabaseClient"
import type { AnalyticsReading } from "../../src/types/analytics"

vi.mock("../../src/services/supabaseClient", () => ({
  supabase: {
    from: vi.fn()
  }
}))

const mockSupabase = vi.mocked(supabase)
const mockSelect = vi.fn()
const mockOrder = vi.fn()

const readings: AnalyticsReading[] = [
  {
    id: 1,
    period: "2026-01",
    category: "Woda",
    value: 12,
    target: 15,
    created_at: "2026-01-01T00:00:00.000Z"
  }
]

describe("getAnalyticsReadings", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSupabase.from.mockReturnValue({
      select: mockSelect
    } as never)
    mockSelect.mockReturnValue({
      order: mockOrder
    })
  })

  it("queries ordered readings and returns the rows from Supabase", async () => {
    mockOrder.mockResolvedValue({ data: readings, error: null })

    await expect(getAnalyticsReadings()).resolves.toEqual(readings)
    expect(mockSupabase.from).toHaveBeenCalledWith("analytics_readings")
    expect(mockSelect).toHaveBeenCalledWith(
      "id, period, category, value, target, created_at"
    )
    expect(mockOrder).toHaveBeenCalledWith("period", { ascending: true })
  })

  it("returns an empty list when Supabase returns null data", async () => {
    mockOrder.mockResolvedValue({ data: null, error: null })

    await expect(getAnalyticsReadings()).resolves.toEqual([])
  })

  it("throws the Supabase error instead of hiding it", async () => {
    mockOrder.mockResolvedValue({
      data: null,
      error: { message: "Permission denied" }
    })

    await expect(getAnalyticsReadings()).rejects.toThrow("Permission denied")
  })
})
