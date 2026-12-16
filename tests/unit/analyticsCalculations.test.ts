import { describe, expect, it } from "vitest"
import {
  buildChartPoints,
  getLatestPeriodChange
} from "../../src/services/analyticsCalculations"
import type { AnalyticsReading } from "../../src/types/analytics"

const readings: AnalyticsReading[] = [
  {
    id: 4,
    period: "2026-04",
    category: "Woda",
    value: 100,
    target: 20,
    created_at: "2026-04-01T00:00:00.000Z"
  },
  {
    id: 2,
    period: "2026-02",
    category: "Woda",
    value: 11,
    target: 20,
    created_at: "2026-02-01T00:00:00.000Z"
  },
  {
    id: 1,
    period: "2026-01",
    category: "Woda",
    value: 10,
    target: 20,
    created_at: "2026-01-01T00:00:00.000Z"
  },
  {
    id: 3,
    period: "2026-03",
    category: "Woda",
    value: 12,
    target: 20,
    created_at: "2026-03-01T00:00:00.000Z"
  },
  {
    id: 5,
    period: "2026-01",
    category: "Energia",
    value: 50,
    target: 60,
    created_at: "2026-01-01T00:00:00.000Z"
  }
]

describe("buildChartPoints", () => {
  it("sorts readings, calculates per-category moving averages and flags outliers", () => {
    const points = buildChartPoints(readings, 2)
    const waterPoints = points.filter((point) => point.category === "Woda")

    expect(waterPoints.map((point) => point.period)).toEqual([
      "2026-01",
      "2026-02",
      "2026-03",
      "2026-04"
    ])
    expect(waterPoints.map((point) => point.movingAverage)).toEqual([
      10,
      10.5,
      11.5,
      56
    ])
    expect(waterPoints.map((point) => point.isAnomaly)).toEqual([
      false,
      false,
      false,
      true
    ])
    expect(waterPoints[0]?.date).toEqual(new Date("2026-01-01T00:00:00"))
    expect(points.find((point) => point.category === "Energia")?.movingAverage)
      .toBe(50)
  })

  it("returns no points for an empty input", () => {
    expect(buildChartPoints([])).toEqual([])
  })
})

describe("getLatestPeriodChange", () => {
  it("compares aggregate values from the two latest periods", () => {
    const result = getLatestPeriodChange([
      ...readings,
      {
        id: 6,
        period: "2026-03",
        category: "Energia",
        value: 8,
        target: 10,
        created_at: "2026-03-01T00:00:00.000Z"
      },
      {
        id: 7,
        period: "2026-04",
        category: "Energia",
        value: 20,
        target: 10,
        created_at: "2026-04-01T00:00:00.000Z"
      }
    ])

    expect(result).toEqual({
      latestPeriod: "2026-04",
      previousPeriod: "2026-03",
      absoluteChange: 100,
      percentageChange: 500
    })
  })

  it("returns null when there are fewer than two periods or the previous total is zero", () => {
    expect(getLatestPeriodChange([])).toBeNull()
    expect(getLatestPeriodChange([readings[0]!])).toBeNull()
    expect(
      getLatestPeriodChange([
        {
          ...readings[0]!,
          period: "2026-01",
          value: 0
        },
        {
          ...readings[0]!,
          id: 8,
          period: "2026-02",
          value: 5
        }
      ])
    ).toBeNull()
  })
})