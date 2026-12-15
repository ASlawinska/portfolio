import { useEffect, useRef } from "react"
import * as d3 from "d3"
import type { Measurement } from "../types/database"

type Props = {
  data: Measurement[]
}

export function MeasurementsChart({ data }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    const element = svgRef.current
    if (!element || data.length === 0) return

    const width = 760
    const height = 400
    const margin = { top: 24, right: 20, bottom: 58, left: 52 }

const svg = d3
  .select(element)
  .attr("viewBox", `0 0 \${width} \${height}`)
  .attr("preserveAspectRatio", "xMidYMid meet")

svg.selectAll("*").remove()

    const x = d3
      .scaleBand<string>()
      .domain(data.map((item) => item.label))
      .range([margin.left, width - margin.right])
      .padding(0.24)

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (item) => item.value) ?? 0])
      .nice()
      .range([height - margin.bottom, margin.top])

    svg
      .append("g")
      .attr("class", "chart-axis")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))

    svg
      .append("g")
      .attr("class", "chart-axis")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y).ticks(5))

    svg
      .append("g")
      .selectAll<SVGRectElement, Measurement>(".bar")
      .data(data)
      .join("rect")
      .attr("class", "bar")
      .attr("x", (item) => x(item.label) ?? 0)
      .attr("y", (item) => y(item.value))
      .attr("width", x.bandwidth())
      .attr("height", (item) => y(0) - y(item.value))
      .attr("rx", 7)

    svg
      .append("g")
      .selectAll<SVGTextElement, Measurement>(".bar-label")
      .data(data)
      .join("text")
      .attr("class", "bar-label")
      .attr("x", (item) => (x(item.label) ?? 0) + x.bandwidth() / 2)
      .attr("y", (item) => y(item.value) - 9)
      .attr("text-anchor", "middle")
      .text((item) => item.value)
  }, [data])

return (
  <div className="chart-viewport">
    <svg
      ref={svgRef}
      className="measurements-chart"
      role="img"
      aria-label="Wykres wartości pomiarów"
    />
  </div>
)
}
