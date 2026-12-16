import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { BasicReadingsChart } from "../../src/components/BasicReadingsChart"
import type { AnalyticsReading } from "../../src/types/analytics"

const readings: AnalyticsReading[] = [
  {
    id: 1,
    period: "2026-01",
    category: "Woda",
    value: 12,
    target: 15,
    created_at: "2026-01-01T00:00:00.000Z"
  },
  {
    id: 2,
    period: "2026-01",
    category: "Energia",
    value: 20,
    target: 18,
    created_at: "2026-01-01T00:00:00.000Z"
  },
  {
    id: 3,
    period: "2026-02",
    category: "Woda",
    value: 14,
    target: 15,
    created_at: "2026-02-01T00:00:00.000Z"
  }
]

describe("BasicReadingsChart", () => {
  it("shows an empty state when there are no readings", () => {
    render(<BasicReadingsChart data={[]} />)

    expect(screen.getByText("Brak danych do wyświetlenia.")).toBeInTheDocument()
    expect(
      screen.queryByRole("img", {
        name: "Grupowany wykres słupkowy miesięcznych wartości według kategorii"
      })
    ).not.toBeInTheDocument()
  })

  it("renders a bar for each reading and lists each category once", () => {
    const { container } = render(<BasicReadingsChart data={readings} />)

    expect(
      screen.getByRole("img", {
        name: "Grupowany wykres słupkowy miesięcznych wartości według kategorii"
      })
    ).toBeInTheDocument()
    expect(container.querySelectorAll("rect.basic-bar")).toHaveLength(3)
    expect(screen.getByText("Woda")).toBeInTheDocument()
    expect(screen.getByText("Energia")).toBeInTheDocument()
    expect(container.querySelectorAll(".basic-chart-legend .legend-item"))
      .toHaveLength(2)
  })
})