import { useEffect, useMemo, useRef } from "react"
import * as d3 from "d3"
import type { AnalyticsReading } from "../types/analytics"
import { buildChartPoints } from "../services/analyticsCalculations"

type Props = {
  data: AnalyticsReading[]
  categories: string[]
}

export function AdvancedReadingsChart({ data, categories }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null)

  const points = useMemo(() => {
    const selected = data.filter((item) => categories.includes(item.category))
    return buildChartPoints(selected, 3)
  }, [data, categories])

  useEffect(() => {
    const element = svgRef.current
    if (!element || points.length === 0) return

    const width = 1000
    const height = 520
    const margin = { top: 35, right: 32, bottom: 64, left: 72 }

    const svg = d3
      .select(element)
      .attr("viewBox", `0 0 \${width} \${height}`)
      .attr("preserveAspectRatio", "xMidYMid meet")

    svg.selectAll("*").remove()

    const plotWidth = width - margin.left - margin.right
    const plotHeight = height - margin.top - margin.bottom

    const chart = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    const minDate = d3.min(points, (item) => item.date)!
    const maxDate = d3.max(points, (item) => item.date)!

    const minValue = d3.min(points, (item) =>
      Math.min(item.value, item.target)
    )!

    const maxValue = d3.max(points, (item) =>
      Math.max(item.value, item.target)
    )!

    const x = d3
      .scaleTime()
      .domain([minDate, maxDate])
      .range([0, plotWidth])

    const y = d3
      .scaleLinear()
      .domain([Math.max(0, minValue * 0.88), maxValue * 1.1])
      .nice()
      .range([plotHeight, 0])

    const categoriesInData = [...new Set(points.map((item) => item.category))]
    const colors = d3
      .scaleOrdinal<string, string>()
      .domain(categoriesInData)
      .range(d3.schemeTableau10)

    const clipId = "analytics-plot-clip"

    svg
      .append("defs")
      .append("clipPath")
      .attr("id", clipId)
      .append("rect")
      .attr("width", plotWidth)
      .attr("height", plotHeight)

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

    chart
      .append("g")
      .attr("class", "chart-axis")
      .attr("transform", `translate(0,${plotHeight})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(Math.min(8, points.length))
          .tickFormat((date) => d3.timeFormat("%b %y")(date as Date))
      )

    chart
      .append("g")
      .attr("class", "chart-axis")
      .call(d3.axisLeft(y).ticks(6))

    const plot = chart
      .append("g")
      .attr("clip-path", `url(#${clipId})`)

    const lineFor = (value: (item: (typeof points)[number]) => number) =>
      d3
        .line<(typeof points)[number]>()
        .x((item) => x(item.date))
        .y((item) => y(value(item)))
        .curve(d3.curveMonotoneX)

    for (const category of categoriesInData) {
      const series = points
        .filter((item) => item.category === category)
        .sort((a, b) => a.date.getTime() - b.date.getTime())

      const color = colors(category)

      plot
        .append("path")
        .datum(series)
        .attr("class", "series-target")
        .attr("fill", "none")
        .attr("stroke", color)
        .attr("d", lineFor((item) => item.target))

      plot
        .append("path")
        .datum(series)
        .attr("class", "series-average")
        .attr("fill", "none")
        .attr("stroke", color)
        .attr("d", lineFor((item) => item.movingAverage))

      plot
        .append("path")
        .datum(series)
        .attr("class", "series-actual")
        .attr("fill", "none")
        .attr("stroke", color)
        .attr("d", lineFor((item) => item.value))

      plot
        .selectAll<SVGCircleElement, (typeof points)[number]>(
          `.point-${category.replace(/\W/g, "")}`
        )
        .data(series)
        .join("circle")
        .attr("class", `data-point point-${category.replace(/\W/g, "")}`)
        .attr("cx", (item) => x(item.date))
        .attr("cy", (item) => y(item.value))
        .attr("r", (item) => item.isAnomaly ? 6 : 2.5)
        .attr("fill", (item) => item.isAnomaly ? "#ff6b6b" : color)
        .attr("stroke", (item) => item.isAnomaly ? "#fff" : "none")
        .attr("stroke-width", 1.5)
        .append("title")
        .text((item) =>
          [
            `${item.category} · \${d3.timeFormat("%B %Y")(item.date)}`,
            `Wartość: \${item.value}`,
            `Cel: \${item.target}`,
            `Średnia krocząca (3 mies.): \${item.movingAverage.toFixed(1)}`,
            item.isAnomaly ? "Anomalia: wartość poza zakresem IQR" : ""
          ]
            .filter(Boolean)
            .join("\n")
        )
    }

    const legend = svg
      .append("g")
      .attr("class", "chart-legend")
      .attr("transform", `translate(${margin.left},${height - 17})`)

    const legendItems = [
      { label: "Wartość", className: "legend-actual" },
      { label: "Średnia krocząca (3 mies.)", className: "legend-average" },
      { label: "Cel", className: "legend-target" },
      { label: "Anomalia", className: "legend-anomaly" }
    ]

    let legendX = 0

    legendItems.forEach((item) => {
      const group = legend
        .append("g")
        .attr("transform", `translate(${legendX},0)`)

      if (item.className === "legend-anomaly") {
        group
          .append("circle")
          .attr("r", 5)
          .attr("cx", 5)
          .attr("cy", 0)
          .attr("fill", "#ff6b6b")
      } else {
        group
          .append("line")
          .attr("x1", 0)
          .attr("x2", 20)
          .attr("y1", 0)
          .attr("y2", 0)
          .attr("class", item.className)
      }

      group
        .append("text")
        .attr("x", 27)
        .attr("y", 4)
        .text(item.label)

      legendX += item.label.length * 7 + 48
    })
  }, [points])

  if (points.length === 0) {
    return <p className="notice">Brak danych dla wybranych kategorii.</p>
  }

  return (
    <div className="advanced-chart-viewport">
      <svg
        ref={svgRef}
        className="advanced-chart"
        role="img"
        aria-label="Wykres wartości, celu i średniej kroczącej z zaznaczonymi anomaliami"
      />
    </div>
  )
}
