import { useInView } from '../hooks/useInView'
import './Projects.css'

const featured = {
  title: 'Engineering Mastery',
  image: '/projects/engineering-mastery.jpg',
  imageAlt: 'Engineering Mastery library with topic lists and study progress by subject',
  description: 'I built a study app where engineers can step through JavaScript execution, compare React rendering behaviour and practise system design interviews. Interactive diagrams and quizzes run in the browser, which also saves progress locally.',
  tags: ['React', 'TypeScript', 'MDX', 'Vite'],
  github: 'https://github.com/Saif-Ansari/engineering-mastery',
  link: 'https://engineering-mastery-three.vercel.app/',
}

const projects = [
  {
    id: 1,
    title: 'On Track',
    description: 'A weekly planner I use myself. It keeps daily habits separate from weekly commitments, saves where I stopped and lets me defer optional work without losing it.',
    tags: ['React', 'TypeScript', 'Supabase', 'TanStack Query'],
    link: 'https://on-track-rust.vercel.app/',
    action: 'Open sign-in',
  },
  {
    id: 2,
    title: 'Learn AI',
    description: 'An interactive course in development. I’m building the lessons around small experiments so developers can explore how language models work and practise reviewing AI-assisted code.',
    tags: ['React', 'TypeScript', 'React Router', 'MDX'],
    github: 'https://github.com/Saif-Ansari/learn-ai',
    link: 'https://learn-ai-sandy-three.vercel.app/',
    action: 'Explore lessons',
  },
  {
    id: 3,
    title: 'Shelf',
    description: 'A reading list that fetches an article’s title when you paste a URL. Tag articles, filter what you’ve saved and mark a story as read when you finish it.',
    tags: ['React', 'TypeScript', 'Supabase', 'Zustand'],
    github: 'https://github.com/Saif-Ansari/shelf',
    link: 'https://shelf-seven-kappa.vercel.app/',
    action: 'Open Shelf',
  },
]

function ProjectCard({ project }) {
  return (
    <article className="projects__card projects__compact">
      <h3 className="projects__card-title">{project.title}</h3>
      <p className="projects__card-desc">{project.description}</p>
      <div className="projects__card-tags">
        {project.tags.map(tag => <span key={tag} className="projects__tag">{tag}</span>)}
      </div>
      <div className="projects__actions">
        <a href={project.link} target="_blank" rel="noopener noreferrer">{project.action} ↗</a>
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View code for ${project.title}`}>View code ↗</a>}
      </div>
    </article>
  )
}

export default function Projects() {
  const ref = useInView()
  return (
    <section id="projects" className="projects">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">Projects</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          Personal <em>projects</em>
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
              <a aria-label="View code for Engineering Mastery" href={featured.github} target="_blank" rel="noopener noreferrer">View code ↗</a>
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
