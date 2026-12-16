// import { Link } from "react-router-dom"
// import { MeasurementsChart } from "../components/MeasurementsChart"
// import { useMeasurements } from "../hooks/useMeasurements"
// import { useState } from "react"
// import { BasicReadingsChart } from "../components/BasicReadingsChart"


// export function AnalyticsPage() {
//   const { data, loading, error } = useMeasurements()
//   const [chartMode, setChartMode] = useState<"basic" | "advanced">("advanced")


//   return (
//     <main className="analytics-page shell" id="top">
//       <p className="eyebrow">STREFA DANYCH · D3.JS + POSTGRESQL</p>
//       <h1>Analityka w <em>praktyce.</em></h1>
//       <p className="page-intro">
//         Przykładowe dane są pobierane z tabeli PostgreSQL w Supabase,
//         a następnie wizualizowane za pomocą D3.js.
//       </p>

//       {loading && <p className="notice">Ładowanie danych z bazy…</p>}

//       {error && (
//         <div className="notice error">
//           <p>Nie udało się pobrać danych: {error}</p>
//           <p>Sprawdź konfigurację Supabase, tabelę `measurements` i jej politykę odczytu.</p>
//         </div>
//       )}

//       {!loading && !error && data.length === 0 && (
//         <p className="notice">Tabela nie zawiera jeszcze danych do wyświetlenia.</p>
//       )}

//       {!loading && !error && data.length > 0 && (
//         <>
//           <section className="chart-card">
//             <div className="chart-heading">
//               <div>
//                 <p className="eyebrow">PRZYKŁADOWY ZBIÓR</p>
//                 <h2>Wartość pomiaru według miesiąca</h2>
//               </div>
//               <span>{data.length} rekordów</span>
//             </div>

// <div className="chart-mode-switch" role="group" aria-label="Tryb wykresu">
//   <button
//     type="button"
//     className={chartMode === "basic" ? "mode-button active" : "mode-button"}
//     onClick={() => setChartMode("basic")}
//     aria-pressed={chartMode === "basic"}
//   >
//     Podstawowy
//   </button>

//   <button
//     type="button"
//     className={chartMode === "advanced" ? "mode-button active" : "mode-button"}
//     onClick={() => setChartMode("advanced")}
//     aria-pressed={chartMode === "advanced"}
//   >
//     Zaawansowany
//   </button>
// </div>

// <p className="chart-mode-description">
//   {chartMode === "basic"
//     ? "Porównanie wartości w kategoriach dla kolejnych miesięcy."
//     : "Trend, średnia krocząca, cel i anomalie wykryte metodą IQR."}
// </p>

// {chartMode === "basic" ? (
//   <BasicReadingsChart data={visibleData} />
// ) : (
//   <AdvancedReadingsChart
//     data={visibleData}
//     categories={activeCategories}
//   />
// )}

//           </section>

//           <section className="data-card">
//             <h2>Dane źródłowe</h2>
//             <div className="table-scroll">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Etykieta</th>
//                     <th>Wartość</th>
//                     <th>Utworzono</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.map((item) => (
//                     <tr key={item.id}>
//                       <td>{item.label}</td>
//                       <td>{item.value}</td>
//                       <td>{new Date(item.created_at).toLocaleDateString("pl-PL")}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </section>
//         </>
//       )}

//       <Link className="text-link back-link" to="/">← Wróć do portfolio</Link>
//     </main>
//   )
// }
import { useMemo, useState } from "react"
import { AdvancedReadingsChart } from "../components/AdvancedReadingsChart"
import { useAnalyticsReadings } from "../hooks/useAnalyticsReadings"
import { BasicReadingsChart } from "../components/BasicReadingsChart"

import {
  buildChartPoints,
  getLatestPeriodChange
} from "../services/analyticsCalculations"

export function AnalyticsPage() {
  const { data, loading, error } = useAnalyticsReadings()
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [chartMode, setChartMode] = useState<"basic" | "advanced">("advanced")


  const categories = useMemo(
    () => [...new Set(data.map((item) => item.category))],
    [data]
  )

  const activeCategories =
    selectedCategories.length === 0 ? categories : selectedCategories

  const visibleData = data.filter((item) =>
    activeCategories.includes(item.category)
  )

  const points = useMemo(
    () => buildChartPoints(visibleData),
    [visibleData]
  )

  const anomalyCount = points.filter((item) => item.isAnomaly).length
  const periodChange = getLatestPeriodChange(visibleData)

  function toggleCategory(category: string) {
    setSelectedCategories((current) => {
      const active = current.length === 0 ? categories : current

      if (active.includes(category)) {
        const next = active.filter((item) => item !== category)
        return next.length === categories.length ? [] : next
      }

      const next = [...active, category]
      return next.length === categories.length ? [] : next
    })
  }

  if (loading) {
    return <main className="analytics-page shell"><p>Ładowanie danych…</p></main>
  }

  if (error) {
    return (
      <main className="analytics-page shell">
        <h1>Analityka</h1>
        <p className="notice error">{error}</p>
      </main>
    )
  }

  return (
    <main className="analytics-page shell" id="top">
      <p className="eyebrow">ANALITYKA · D3.JS · SUPABASE</p>
      <h1>Od danych do <em>wniosków.</em></h1>
      <p className="page-intro">
        Dane demonstracyjne z PostgreSQL. Linie pokazują wartość, cel i średnią
        kroczącą; metoda IQR oznacza potencjalne anomalie.
      </p>

      <section className="kpi-grid" aria-label="Podsumowanie danych">
        <article className="kpi-card">
          <span>Rekordy</span>
          <strong>{visibleData.length}</strong>
        </article>
        <article className="kpi-card">
          <span>Serie</span>
          <strong>{activeCategories.length}</strong>
        </article>
        <article className="kpi-card">
          <span>Anomalie IQR</span>
          <strong>{anomalyCount}</strong>
        </article>
        <article className="kpi-card">
          <span>Zmiana vs poprzedni miesiąc</span>
          <strong>
            {periodChange
              ? `${periodChange.percentageChange > 0 ? "+" : ""}${periodChange.percentageChange.toFixed(1)}%`
              : "—"}
          </strong>
        </article>
      </section>

      <section className="chart-card">
        <div className="chart-heading">
          <div>
            <p className="eyebrow">TREND · CEL · ANOMALIE</p>
            <h2>Wyniki według miesiąca</h2>
          </div>
          <span className="chart-note">Średnia krocząca: okno 3-miesięczne</span>
        </div>

        <div className="category-filters" aria-label="Filtruj kategorie">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategories.includes(category)
                  ? "category-filter active"
                  : "category-filter"
              }
              onClick={() => toggleCategory(category)}
              aria-pressed={activeCategories.includes(category)}
            >
              {category}
            </button>
          ))}
        </div>

<div className="chart-mode-switch" role="group" aria-label="Tryb wykresu">
  <button
    type="button"
    className={chartMode === "basic" ? "mode-button active" : "mode-button"}
    onClick={() => setChartMode("basic")}
    aria-pressed={chartMode === "basic"}
  >
    Podstawowy
  </button>

  <button
    type="button"
    className={chartMode === "advanced" ? "mode-button active" : "mode-button"}
    onClick={() => setChartMode("advanced")}
    aria-pressed={chartMode === "advanced"}
  >
    Zaawansowany
  </button>
</div>

<p className="chart-mode-description">
  {chartMode === "basic"
    ? "Porównanie wartości w kategoriach dla kolejnych miesięcy."
    : "Trend, średnia krocząca, cel i anomalie wykryte metodą IQR."}
</p>

{chartMode === "basic" ? (
  <BasicReadingsChart data={visibleData} />
) : (
  <AdvancedReadingsChart
    data={visibleData}
    categories={activeCategories}
  />
)}

      </section>

      {periodChange && (
        <section className="insight-card">
          <p className="eyebrow">AUTOMATYCZNY WNIOSEK</p>
          <p>
            Łączna wartość dla miesiąca <strong>{periodChange.latestPeriod}</strong>{" "}
            zmieniła się o{" "}
            <strong>{periodChange.absoluteChange.toFixed(1)}</strong> względem{" "}
            <strong>{periodChange.previousPeriod}</strong>, czyli o{" "}
            <strong>{periodChange.percentageChange.toFixed(1)}%</strong>.
          </p>
          <small>
            Obliczenie: suma wartości z najnowszego miesiąca porównana z sumą
            wartości z miesiąca poprzedniego.
          </small>
        </section>
      )}
    </main>
  )
}
