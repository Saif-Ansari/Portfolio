import { useInView } from '../hooks/useInView'
import './Projects.css'

const featured = {
  title: 'Engineering Mastery',
  image: '/projects/engineering-mastery.jpg',
  imageAlt: 'Engineering Mastery library with topic lists and study progress by subject',
  description: 'I built a study app where engineers can step through JavaScript execution, compare React rendering behaviour and practise system design interviews. It covers 97 topics across 12 subjects and saves progress in the browser.',
  tags: ['React', 'TypeScript', 'MDX', 'Vite'],
  github: 'https://github.com/Saif-Ansari/engineering-mastery',
  link: 'https://engineering-mastery-three.vercel.app/',
}

const projects = [
  {
    id: 1,
    title: 'Cadence — Habit & Goal Tracker',
    image: '/projects/cadence.jpg',
    imageAlt: 'Cadence dashboard with goals, tasks and a weekly habit grid',
    description: 'A full-stack app for goals, habits, and daily reflections. I built it to stay consistent myself.',
    tags: ['React 18', 'Node.js', 'Express', 'MongoDB', 'Vite'],
    github: 'https://github.com/Saif-Ansari/Cadence',
    link: 'https://cadence-tau-self.vercel.app',
  },
  {
    id: 2,
    title: 'FODMAP Tracker — Gut Health Logger',
    image: '/projects/fodmap.jpg',
    imageAlt: 'FODMAP Tracker insights page with averages and a weekly trend',
    description: 'Food apps tell you what is in a meal, but not how it affects you. This one logs meals and symptoms, shows patterns, and exports a CSV for doctor visits.',
    tags: ['React 18', 'Vite', 'Supabase', 'PostgreSQL', 'Vercel'],
    github: 'https://github.com/Saif-Ansari/fodmap-tracker',
    link: 'https://fodmap-tracker-inky.vercel.app/',
  },
  {
    id: 3,
    title: 'Shelf — Read-it-Later App',
    image: '/projects/shelf.jpg',
    imageAlt: 'Shelf page with saved articles, tags and read status',
    description: 'For articles you save and never read. Paste a link, the title is fetched for you, and you can tag it and track what you have read.',
    tags: ['React 18', 'TypeScript', 'Vite', 'Supabase', 'Zustand', 'Vercel'],
    github: 'https://github.com/Saif-Ansari/shelf',
    link: 'https://shelf-seven-kappa.vercel.app/',
  },
]
// ─────────────────────────────────────────────────────────────────────────────

function ProjectCard({ project }) {
  return (
    <div className="projects__card">
      {project.image && (
        <img className="projects__image" src={project.image} alt={project.imageAlt} width="1200" height="750" loading="lazy" />
      )}
      <div className="projects__card-header">
        <h3 className="projects__card-title">{project.title}</h3>
        <div className="projects__card-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
              </svg>
            </a>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>
      </div>
      <p className="projects__card-desc">{project.description}</p>
      <div className="projects__card-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="projects__tag">{tag}</span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useInView()
  return (
    <section id="projects" className="projects">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">Projects</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          Things I&apos;ve <em>built</em>
        </h2>
        <div className="section-divider fade-up" style={{ '--delay': '140ms' }} />

        <article className="projects__card projects__featured fade-up" style={{ '--delay': '180ms' }}>
          <img className="projects__image" src={featured.image} alt={featured.imageAlt} width="1200" height="750" loading="lazy" />
          <div>
            <h3 className="projects__card-title">{featured.title}</h3>
            <p className="projects__card-desc">{featured.description}</p>
            <div className="projects__card-tags">
              {featured.tags.map(tag => <span key={tag} className="projects__tag">{tag}</span>)}
            </div>
            <div className="projects__actions">
              <a href={featured.link} target="_blank" rel="noopener noreferrer">Try the app ↗</a>
              <a href={featured.github} target="_blank" rel="noopener noreferrer">View code ↗</a>
            </div>
          </div>
        </article>
        <div className="projects__grid fade-up" style={{ '--delay': '200ms' }}>
          {projects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  )
}
