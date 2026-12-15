import { ArrowDownRight, MapPin } from "lucide-react"
import cv from "../data/cv.json"
import { ExperienceCarousel } from "../components/ExperienceCarousel"
import { ProjectGrid } from "../components/ProjectGrid"

export function PortfolioPage() {
  return (
    <main id="top">
      <section className="hero shell">
        <div>
          <p className="eyebrow">SOFTWARE · DATA · MOBILE</p>
          <h1>
            Ciekawość
            <br />
            <em>w działaniu.</em>
          </h1>
          <p className="hero-intro">{cv.profile.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Zobacz projekty ↓</a>
            <a className="text-link" href={`mailto:${cv.profile.email}`}>
              Napisz do mnie <ArrowDownRight size={17} />
            </a>
          </div>
          <p className="location"><MapPin size={16} /> {cv.profile.location}</p>
        </div>

        <div className="hero-art" aria-label="AS — web, data, mobile">
          <div className="art-orbit" />
          <div className="art-core">
            <strong>AS</strong>
            <span>WEB · DATA · MOBILE</span>
          </div>
          <span className="art-chip chip-one">React · Next.js</span>
          <span className="art-chip chip-two">PhD · Chemistry</span>
        </div>
      </section>

      <section className="section shell about-section" id="about">
        <div>
          <p className="eyebrow">O MNIE</p>
          <h2>Technologia to narzędzie.<br /><em>Ciekawość — kompas.</em></h2>
        </div>
        <div>
          <p>{cv.profile.about}</p>
          <div className="tags">
            {cv.profile.interests.map((interest) => <span key={interest}>{interest}</span>)}
          </div>
        </div>
      </section>

      <section className="section shell">
        <p className="eyebrow">UMIEJĘTNOŚCI</p>
        <div className="skills-grid">
          {cv.skills.map((group) => (
            <article className="skill-card" key={group.category}>
              <h3>{group.category}</h3>
              <div className="tags">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mobile-section shell">
        <p className="eyebrow">WEB TO MOBILE</p>
        <h2>{cv.mobile.title}</h2>
        <p>{cv.mobile.description}</p>
      </section>

      <ProjectGrid />
      <ExperienceCarousel />

      <section className="section shell education-section">
        <div>
          <p className="eyebrow">EDUKACJA</p>
          <h2>Nauka, która zmienia <em>perspektywę.</em></h2>
          <p>{cv.languages.join(" · ")}</p>
        </div>
        <div className="education-list">
          {cv.education.map((item) => (
            <article className="education-item" key={item.title}>
              <span>{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
                {item.detail && <small>{item.detail}</small>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section shell" id="contact">
        <p className="eyebrow">KONTAKT</p>
        <h2>Dobry pomysł zaczyna<br />się od <em>rozmowy.</em></h2>
        <a className="contact-email" href={`mailto:${cv.profile.email}`}>
          {cv.profile.email} ↗
        </a>
        <div className="contact-links">
          <a href={`tel:${cv.profile.phone.replaceAll(" ", "")}`}>{cv.profile.phone}</a>
          <a href={cv.profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </section>
    </main>
  )
}
