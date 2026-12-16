import { useEffect, useMemo, useRef } from "react"
import * as d3 from "d3"
import type { AnalyticsReading } from "../types/analytics"

type Props = {
  data: AnalyticsReading[]
}

export function BasicReadingsChart({ data }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null)

  const categories = useMemo(
    () => [...new Set(data.map((item) => item.category))],
    [data]
  )

  useEffect(() => {
    const element = svgRef.current
    if (!element || data.length === 0) return

    const width = 1000
    const height = 520
    const margin = { top: 30, right: 24, bottom: 70, left: 65 }

    const svg = d3
      .select(element)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("preserveAspectRatio", "xMidYMid meet")

    svg.selectAll("*").remove()

    const periods = [...new Set(data.map((item) => item.period))]
      .sort((a, b) => a.localeCompare(b))

    const plotWidth = width - margin.left - margin.right
    const plotHeight = height - margin.top - margin.bottom

    const x = d3
      .scaleBand<string>()
      .domain(periods)
      .range([0, plotWidth])
      .padding(0.16)

    const xCategory = d3
      .scaleBand<string>()
      .domain(categories)
      .range([0, x.bandwidth()])
      .padding(0.12)

    const maxValue = d3.max(data, (item) => Math.max(item.value, item.target)) ?? 1

    const y = d3
      .scaleLinear()
      .domain([0, maxValue * 1.12])
      .nice()
      .range([plotHeight, 0])

    const color = d3
      .scaleOrdinal<string, string>()
      .domain(categories)
      .range(d3.schemeTableau10)

    const chart = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    chart
      .append("g")
      .attr("class", "chart-grid")
      .call(
        d3
          .axisLeft(y)
          .ticks(6)
          .tickSize(-plotWidth)
          .tickFormat(() => "")
      )

    const shownPeriods = periods.filter(
      (_, index) => index % 3 === 0 || index === periods.length - 1
    )

    chart
      .append("g")
      .attr("class", "chart-axis")
      .attr("transform", `translate(0,${plotHeight})`)
      .call(
        d3
          .axisBottom(x)
          .tickValues(shownPeriods)
          .tickFormat((period) =>
            d3.timeFormat("%b %y")(new Date(`${period}T00:00:00`))
          )
      )

    chart
      .append("g")
      .attr("class", "chart-axis")
      .call(d3.axisLeft(y).ticks(6))

    const periodGroups = chart
      .append("g")
      .selectAll<SVGGElement, string>(".period-group")
      .data(periods)
      .join("g")
      .attr("class", "period-group")
      .attr("transform", (period) => `translate(${x(period) ?? 0},0)`)

    periodGroups
      .selectAll<SVGRectElement, AnalyticsReading>("rect")
      .data(
        (period) => data.filter((item) => item.period === period),
        (item) => item.category
      )
      .join("rect")
      .attr("class", "basic-bar")
      .attr("x", (item) => xCategory(item.category) ?? 0)
      .attr("y", (item) => y(item.value))
      .attr("width", xCategory.bandwidth())
      .attr("height", (item) => plotHeight - y(item.value))
      .attr("rx", 3)
      .attr("fill", (item) => color(item.category))
      .append("title")
      .text(
        (item) =>
          `${item.category} · ${d3.timeFormat("%B %Y")(
            new Date(`${item.period}T00:00:00`)
          )}\nWartość: ${item.value}\nCel: ${item.target}`
      )
  }, [data, categories])

  if (data.length === 0) {
    return <p className="notice">Brak danych do wyświetlenia.</p>
  }

  return (
    <>
      <div className="basic-chart-viewport">
        <svg
          ref={svgRef}
          className="basic-chart"
          role="img"
          aria-label="Grupowany wykres słupkowy miesięcznych wartości według kategorii"
        />
      </div>

      <div className="basic-chart-legend" aria-label="Kategorie">
        {categories.map((category, index) => (
          <span className="legend-item" key={category}>
            <i
              className="legend-swatch"
              style={{ backgroundColor: d3.schemeTableau10[index % 10] }}
            />
            {category}
          </span>
        ))}
      </div>
    </>
  )
}
