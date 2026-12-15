import { BrowserRouter, Route, Routes } from "react-router-dom"
import { SiteLayout } from "./components/SiteLayout"
import { PortfolioPage } from "./pages/PortfolioPage"
import { AnalyticsPage } from "./pages/AnalyticsPage"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/analityka" element={<AnalyticsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
