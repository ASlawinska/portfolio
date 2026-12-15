import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import cv from "../data/cv.json"
import { usePortfolioStore } from "../store/usePortfolioStore"

export function ExperienceCarousel() {
  const index = usePortfolioStore((state) => state.experienceIndex)
  const next = usePortfolioStore((state) => state.nextExperience)
  const previous = usePortfolioStore((state) => state.previousExperience)
  const goTo = usePortfolioStore((state) => state.goToExperience)

  const job = cv.experience[index]

  return (
    <section className="section shell" id="experience">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DOŚWIADCZENIE</p>
          <h2>Moja zawodowa <em>droga.</em></h2>
        </div>

        <div className="carousel-controls">
          <button onClick={() => previous(cv.experience.length)} aria-label="Poprzednie stanowisko">
            <ChevronLeft />
          </button>
          <button onClick={() => next(cv.experience.length)} aria-label="Następne stanowisko">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="carousel" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.article
            key={job.role}
            className="job-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            <span className="job-period">{job.period}</span>
            <div>
              <p className="job-company">{job.company} · {job.location}</p>
              <h3>{job.role}</h3>
              <p>{job.description}</p>
            </div>
            <span className="job-count">
              {String(index + 1).padStart(2, "0")} / {String(cv.experience.length).padStart(2, "0")}
            </span>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="carousel-dots" aria-label="Wybierz stanowisko">
        {cv.experience.map((item, itemIndex) => (
          <button
            key={item.role}
            className={itemIndex === index ? "dot active" : "dot"}
            onClick={() => goTo(itemIndex)}
            aria-label={`Pokaż stanowisko: \${item.role}`}
            aria-current={itemIndex === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  )
}
