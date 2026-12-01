import { siteConfig } from '../config/siteConfig.js'
import { images } from '../data/images.js'
import { getAbout, getExpertise, getMission, getProjects, getValues } from '../data/content.js'
import { DemoBadge, Eyebrow, Media } from './ui.jsx'

export const About = () => {
  const about = getAbout(siteConfig)
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container grid-12">
        <div className="about__head">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 id="about-title" className="display display--lg" data-reveal>
            {about.heading}
          </h2>
        </div>
        <div className="about__body">
          {about.body.map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'lead' : ''} data-reveal>
              {paragraph}
            </p>
          ))}
          <dl className="stats" data-reveal>
            {about.stats.map((stat) => (
              <div key={stat.label} className="stats__item">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="fine-print">Figures shown are sample content.</p>
        </div>
        <Media image={images.about} className="about__media" ratio="16 / 9" sizes="(min-width: 900px) 84vw, 100vw" />
      </div>
    </section>
  )
}

export const Mission = () => {
  const mission = getMission(siteConfig)
  return (
    <section className="section section--dark mission" aria-labelledby="mission-title">
      <div className="container grid-12">
        <Media image={images.mission} className="mission__media" ratio="4 / 5" sizes="(min-width: 900px) 40vw, 100vw" />
        <div className="mission__text">
          <Eyebrow className="eyebrow--light">{mission.eyebrow}</Eyebrow>
          <h2 id="mission-title" className="display display--md" data-reveal>
            {mission.statement}
          </h2>
          <p className="mission__body" data-reveal>
            {mission.body}
          </p>
        </div>
      </div>
    </section>
  )
}

export const Projects = () => {
  const projects = getProjects(siteConfig)
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 id="projects-title" className="display display--lg" data-reveal>
              Projects
            </h2>
          </div>
          <p className="section-head__note" data-reveal>
            <DemoBadge>Demo projects</DemoBadge>
            Sample work shown for illustration. Replace with {siteConfig.business}&rsquo;s own portfolio.
          </p>
        </div>

        <ol className="projects__list">
          {projects.map((project, i) => (
            <li key={project.name} className={`project project--${i + 1}`}>
              <article aria-labelledby={`project-${i}`}>
                <Media
                  image={project.image}
                  className="project__media"
                  sizes={i === 0 ? '100vw' : '(min-width: 900px) 50vw, 100vw'}
                />
                <div className="project__meta" data-reveal>
                  <span className="project__index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 id={`project-${i}`} className="project__name">
                      {project.name}
                    </h3>
                    <p className="project__facts">
                      <span>{project.location}</span>
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </p>
                    <p className="project__desc">{project.description}</p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export const Expertise = () => {
  const expertise = getExpertise(siteConfig)
  return (
    <section className="section expertise" aria-labelledby="expertise-title">
      <div className="container grid-12">
        <div className="expertise__head">
          <Eyebrow>{expertise.eyebrow}</Eyebrow>
          <h2 id="expertise-title" className="display display--xl" data-reveal>
            {expertise.statement}
          </h2>
        </div>
        <Media image={images.expertise} className="expertise__media" ratio="3 / 4" sizes="(min-width: 900px) 30vw, 100vw" />
        <div className="expertise__body">
          <p className="lead" data-reveal>
            {expertise.body}
          </p>
          <ul className="ruled-list" data-reveal>
            {expertise.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export const Values = () => {
  const values = getValues(siteConfig)
  return (
    <section className="values" aria-labelledby="values-title">
      <Media image={images.values} className="values__media" sizes="100vw" />
      <div className="values__shade" aria-hidden="true" />
      <div className="container values__content">
        <Eyebrow className="eyebrow--light">{values.eyebrow}</Eyebrow>
        <h2 id="values-title" className="display display--lg" data-reveal>
          {values.statement}
        </h2>
        <p data-reveal>{values.body}</p>
      </div>
    </section>
  )
}
