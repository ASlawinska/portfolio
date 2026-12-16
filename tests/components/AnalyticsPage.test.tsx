import { fireEvent, render, screen, within } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { AnalyticsPage } from "../../src/pages/AnalyticsPage"
import { useAnalyticsReadings } from "../../src/hooks/useAnalyticsReadings"
import type { AnalyticsReading } from "../../src/types/analytics"

vi.mock("../../src/hooks/useAnalyticsReadings", () => ({
  useAnalyticsReadings: vi.fn()
}))

const readings: AnalyticsReading[] = [
  {
    id: 1,
    period: "2026-01",
    category: "Woda",
    value: 10,
    target: 12,
    created_at: "2026-01-01T00:00:00.000Z"
  },
  {
    id: 2,
    period: "2026-02",
    category: "Woda",
    value: 20,
    target: 22,
    created_at: "2026-02-01T00:00:00.000Z"
  },
  {
    id: 3,
    period: "2026-01",
    category: "Energia",
    value: 5,
    target: 8,
    created_at: "2026-01-01T00:00:00.000Z"
  },
  {
    id: 4,
    period: "2026-02",
    category: "Energia",
    value: 10,
    target: 12,
    created_at: "2026-02-01T00:00:00.000Z"
  }
]

const mockUseAnalyticsReadings = vi.mocked(useAnalyticsReadings)

describe("AnalyticsPage", () => {
  beforeEach(() => {
    mockUseAnalyticsReadings.mockReset()
  })

  it("shows a loading state while readings are being fetched", () => {
    mockUseAnalyticsReadings.mockReturnValue({
      data: [],
      loading: true,
      error: null
    })

    render(<AnalyticsPage />)

    expect(screen.getByText("Ładowanie danych…")).toBeInTheDocument()
  })

  it("shows the data-loading error", () => {
    mockUseAnalyticsReadings.mockReturnValue({
      data: [],
      loading: false,
      error: "Nie udało się połączyć z bazą."
    })

    render(<AnalyticsPage />)

    expect(
      screen.getByText("Nie udało się połączyć z bazą.")
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Podstawowy" })
    ).not.toBeInTheDocument()
  })

  it("renders summary metrics and changes chart mode", () => {
    mockUseAnalyticsReadings.mockReturnValue({
      data: readings,
      loading: false,
      error: null
    })

    render(<AnalyticsPage />)

    const summary = screen.getByRole("region", { name: "Podsumowanie danych" })
    expect(within(summary).getByText("4")).toBeInTheDocument()
    expect(within(summary).getByText("2")).toBeInTheDocument()
    expect(within(summary).getByText("0")).toBeInTheDocument()
    expect(within(summary).getByText("+100.0%")).toBeInTheDocument()
    expect(
      screen.getByRole("img", {
        name: "Wykres wartości, celu i średniej kroczącej z zaznaczonymi anomaliami"
      })
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Podstawowy" }))

    expect(
      screen.getByRole("button", { name: "Podstawowy" })
    ).toHaveAttribute("aria-pressed", "true")
    expect(
      screen.getByRole("img", {
        name: "Grupowany wykres słupkowy miesięcznych wartości według kategorii"
      })
    ).toBeInTheDocument()
  })

  it("filters the readings when a category is toggled", () => {
    mockUseAnalyticsReadings.mockReturnValue({
      data: readings,
      loading: false,
      error: null
    })

    const { container } = render(<AnalyticsPage />)

    fireEvent.click(screen.getByRole("button", { name: "Energia" }))

    const summary = screen.getByRole("region", { name: "Podsumowanie danych" })
    expect(within(summary).getByText("2")).toBeInTheDocument()
    expect(within(summary).getByText("1")).toBeInTheDocument()
    expect(container.querySelectorAll(".data-point")).toHaveLength(2)
    expect(
      screen.getByRole("button", { name: "Energia" })
    ).toHaveAttribute("aria-pressed", "false")
    expect(
      screen.getByRole("button", { name: "Woda" })
    ).toHaveAttribute("aria-pressed", "true")
  })
})