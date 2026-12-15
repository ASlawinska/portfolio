import { Link } from "react-router-dom"
import { MeasurementsChart } from "../components/MeasurementsChart"
import { useMeasurements } from "../hooks/useMeasurements"

export function AnalyticsPage() {
  const { data, loading, error } = useMeasurements()

  return (
    <main className="analytics-page shell" id="top">
      <p className="eyebrow">STREFA DANYCH · D3.JS + POSTGRESQL</p>
      <h1>Analityka w <em>praktyce.</em></h1>
      <p className="page-intro">
        Przykładowe dane są pobierane z tabeli PostgreSQL w Supabase,
        a następnie wizualizowane za pomocą D3.js.
      </p>

      {loading && <p className="notice">Ładowanie danych z bazy…</p>}

      {error && (
        <div className="notice error">
          <p>Nie udało się pobrać danych: {error}</p>
          <p>Sprawdź konfigurację Supabase, tabelę `measurements` i jej politykę odczytu.</p>
        </div>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="notice">Tabela nie zawiera jeszcze danych do wyświetlenia.</p>
      )}

      {!loading && !error && data.length > 0 && (
        <>
          <section className="chart-card">
            <div className="chart-heading">
              <div>
                <p className="eyebrow">PRZYKŁADOWY ZBIÓR</p>
                <h2>Wartość pomiaru według miesiąca</h2>
              </div>
              <span>{data.length} rekordów</span>
            </div>

            <MeasurementsChart data={data} />
          </section>

          <section className="data-card">
            <h2>Dane źródłowe</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Etykieta</th>
                    <th>Wartość</th>
                    <th>Utworzono</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item) => (
                    <tr key={item.id}>
                      <td>{item.label}</td>
                      <td>{item.value}</td>
                      <td>{new Date(item.created_at).toLocaleDateString("pl-PL")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <Link className="text-link back-link" to="/">← Wróć do portfolio</Link>
    </main>
  )
}
