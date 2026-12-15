import { Heart } from "lucide-react"
import { motion } from "framer-motion"
import cv from "../data/cv.json"
import { usePortfolioStore } from "../store/usePortfolioStore"

export function ProjectGrid() {
  const filter = usePortfolioStore((state) => state.projectFilter)
  const setFilter = usePortfolioStore((state) => state.setProjectFilter)
  const favorites = usePortfolioStore((state) => state.favorites)
  const toggleFavorite = usePortfolioStore((state) => state.toggleFavorite)

  const filters = ["Wszystkie", ...new Set(cv.projects.map((project) => project.category))]
  const projects =
    filter === "Wszystkie"
      ? cv.projects
      : cv.projects.filter((project) => project.category === filter)

  return (
    <section className="section shell" id="projects">
      <p className="eyebrow">PROJEKTY</p>
      <h2>Wybrane <em>realizacje.</em></h2>

      <div className="filters">
        {filters.map((item) => (
          <button
            key={item}
            className={filter === item ? "filter active" : "filter"}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {projects.map((project) => {
          const favorite = favorites.includes(project.id)

          return (
            <motion.article
              key={project.id}
              className="project-card"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="project-card-top">
                <span>{project.category}</span>
                <button
                  className={favorite ? "favorite active" : "favorite"}
                  onClick={() => toggleFavorite(project.id)}
                  aria-label={favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
                >
                  <Heart size={18} fill={favorite ? "currentColor" : "none"} />
                </button>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
