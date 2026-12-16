import { useInView } from '../hooks/useInView'
import './Work.css'

// ─── Edit your case studies here ─────────────────────────────────────────────
// Set inProgress: true for work that has no results yet.
const caseStudies = [
  {
    id: 1,
    title: 'Warehouse operations app',
    points: [
      { label: 'What it is', text: 'An app that warehouse operators and managers use to run their daily work on the floor.' },
      { label: 'What I did', text: 'Owned it end to end. I wrote the product spec, designed the architecture, and built the Android app and the tablet web app.' },
      { label: 'Result', text: 'One product for phone and tablet, plus a shared component library that our other mobile and tablet products can reuse.' },
    ],
    tags: ['React', 'TypeScript', 'Ionic', 'Capacitor'],
  },
  {
    id: 2,
    title: 'Cloud platform overhaul',
    points: [
      { label: 'The problem', text: 'The management console shipped a bundle of about 18 MB, and background workers were leaking memory.' },
      { label: 'What I did', text: 'As the only frontend engineer on the project, I redesigned the UX, rebuilt the components, and fixed the leaks.' },
      { label: 'Result', text: 'The bundle went down to about 2 MB, and the first load became about 70% faster.' },
    ],
    tags: ['React', 'Webpack 5', 'Performance', 'Jest'],
  },
  {
    id: 3,
    title: 'Micro-frontends across products',
    points: [
      { label: 'What it is', text: 'A way to split a large frontend into smaller apps that are built separately and work together as one.' },
      { label: 'What I did', text: 'Introduced the approach at Rapyuta Robotics with Webpack Module Federation, starting with the Pick Assist robot product.' },
      { label: 'Result', text: 'It was later adopted across our frontend products.' },
    ],
    tags: ['Module Federation', 'React', 'Architecture'],
  },
  {
    id: 4,
    title: 'Continuous improvement process',
    inProgress: true,
    points: [
      { label: 'What I noticed', text: 'My colleagues and I kept seeing things to improve on site visits. Customers report bugs and blockers, but small improvements had no clear place to go.' },
      { label: 'What I am building', text: 'One simple form for anyone who visits a warehouse: engineers, customer success, or PMs. AI helps analyze the reports, then we sort them by priority and turn them into tickets.' },
      { label: 'The goal', text: 'Show that it works in our team first, then offer it to the whole company as an example.' },
    ],
    tags: ['Process design', 'AI-assisted analysis', 'Teamwork'],
  },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function Work() {
  const ref = useInView(0.05)
  return (
    <section id="work" className="work">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">Selected work</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          Problems I&apos;ve <em>worked on</em>
        </h2>
        <div className="section-divider fade-up" style={{ '--delay': '140ms' }} />

        <div className="work__grid">
          {caseStudies.map((study, i) => (
            <article key={study.id} className="work__card fade-up" style={{ '--delay': `${200 + i * 80}ms` }}>
              <div className="work__card-header">
                <h3 className="work__title">{study.title}</h3>
                {study.inProgress && <span className="work__badge">In progress</span>}
              </div>
              <dl className="work__points">
                {study.points.map((point) => (
                  <div key={point.label}>
                    <dt>{point.label}</dt>
                    <dd>{point.text}</dd>
                  </div>
                ))}
              </dl>
              <ul className="work__tags">
                {study.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
