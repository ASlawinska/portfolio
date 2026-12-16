import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { AdvancedReadingsChart } from "../../src/components/AdvancedReadingsChart"
import type { AnalyticsReading } from "../../src/types/analytics"

const readings: AnalyticsReading[] = [
  {
    id: 1,
    period: "2026-01",
    category: "Woda",
    value: 10,
    target: 20,
    created_at: "2026-01-01T00:00:00.000Z"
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
    id: 3,
    period: "2026-03",
    category: "Woda",
    value: 12,
    target: 20,
    created_at: "2026-03-01T00:00:00.000Z"
  },
  {
    id: 4,
    period: "2026-04",
    category: "Woda",
    value: 100,
    target: 20,
    created_at: "2026-04-01T00:00:00.000Z"
  },
  {
    id: 5,
    period: "2026-01",
    category: "Energia",
    value: 30,
    target: 25,
    created_at: "2026-01-01T00:00:00.000Z"
  }
]

describe("AdvancedReadingsChart", () => {
  it("shows an empty state when no readings match the selected categories", () => {
    render(<AdvancedReadingsChart data={readings} categories={[]} />)

    expect(
      screen.getByText("Brak danych dla wybranych kategorii.")
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("img", {
        name: "Wykres wartości, celu i średniej kroczącej z zaznaczonymi anomaliami"
      })
    ).not.toBeInTheDocument()
  })

  it("renders three series per selected category and highlights an outlier", () => {
    const { container } = render(
      <AdvancedReadingsChart data={readings} categories={["Woda"]} />
    )

    expect(
      screen.getByRole("img", {
        name: "Wykres wartości, celu i średniej kroczącej z zaznaczonymi anomaliami"
      })
    ).toBeInTheDocument()
    expect(container.querySelectorAll(".series-target")).toHaveLength(1)
    expect(container.querySelectorAll(".series-average")).toHaveLength(1)
    expect(container.querySelectorAll(".series-actual")).toHaveLength(1)
    expect(container.querySelectorAll(".data-point")).toHaveLength(4)
    expect(
      container.querySelector('.data-point[fill="#ff6b6b"]')
    ).toBeInTheDocument()
    expect(container.querySelector(".chart-legend")).toHaveTextContent("Anomalia")
  })
})