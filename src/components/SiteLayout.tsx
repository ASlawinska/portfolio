import { NavLink, Outlet } from "react-router-dom"
import { Moon, Sun } from "lucide-react"
import { useEffect } from "react"
import { usePortfolioStore } from "../store/usePortfolioStore"

export function SiteLayout() {
  const theme = usePortfolioStore((state) => state.theme)
  const toggleTheme = usePortfolioStore((state) => state.toggleTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="logo">AS<span>.</span></NavLink>

        <nav className="main-nav">
          <NavLink to="/">Portfolio</NavLink>
          <NavLink to="/analityka">Analityka D3</NavLink>
        </nav>

        <button className="theme-button" onClick={toggleTheme} aria-label="Zmień motyw">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>

      <Outlet />

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Adrianna Sławińska</span>
        <a href="#top">Powrót na górę ↑</a>
      </footer>
    </>
  )
}
