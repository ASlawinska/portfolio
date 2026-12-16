import * as d3 from "d3"
import type { AnalyticsReading } from "../types/analytics"

export type ChartPoint = AnalyticsReading & {
  date: Date
  movingAverage: number
  isAnomaly: boolean
}

export function buildChartPoints(
  readings: AnalyticsReading[],
  windowSize = 3
): ChartPoint[] {
  const groups = d3.group(readings, (item) => item.category)
  const result: ChartPoint[] = []

  for (const [, group] of groups) {
    const sorted = [...group].sort((a, b) =>
      a.period.localeCompare(b.period)
    )

    const sortedValues = sorted
      .map((item) => item.value)
      .sort(d3.ascending)

    const q1 = d3.quantile(sortedValues, 0.25) ?? 0
    const q3 = d3.quantile(sortedValues, 0.75) ?? 0
    const iqr = q3 - q1
    const lowerBound = q1 - 1.5 * iqr
    const upperBound = q3 + 1.5 * iqr

    sorted.forEach((item, index) => {
      const window = sorted.slice(
        Math.max(0, index - windowSize + 1),
        index + 1
      )
      const movingAverage = d3.mean(window, (point) => point.value) ?? item.value

      result.push({
        ...item,
        date: new Date(`${item.period}T00:00:00`),
        movingAverage,
        isAnomaly: item.value < lowerBound || item.value > upperBound
      })
    })
  }

  return result.sort((a, b) => a.period.localeCompare(b.period))
}

export function getLatestPeriodChange(readings: AnalyticsReading[]) {
  const periods = [...new Set(readings.map((item) => item.period))]
    .sort((a, b) => a.localeCompare(b))

  if (periods.length < 2) return null

  const latestPeriod = periods.at(-1)!
  const previousPeriod = periods.at(-2)!

  const latestTotal = d3.sum(
    readings.filter((item) => item.period === latestPeriod),
    (item) => item.value
  )

  const previousTotal = d3.sum(
    readings.filter((item) => item.period === previousPeriod),
    (item) => item.value
  )

  if (previousTotal === 0) return null

  return {
    latestPeriod,
    previousPeriod,
    absoluteChange: latestTotal - previousTotal,
    percentageChange: ((latestTotal - previousTotal) / previousTotal) * 100
  }
}
