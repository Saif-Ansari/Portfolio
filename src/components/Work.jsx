import { useInView } from '../hooks/useInView'
import './Work.css'

const caseStudies = [
  {
    id: 1,
    title: 'Picking into multiple totes',
    points: [
      { label: 'The constraint', text: 'One screen showed the current pick and the robot side by side. Adding more totes and upcoming picks left too little space for clear instructions.' },
      { label: 'My decision', text: 'I proposed and built separate views for item instructions and tote placement so each step has room for the details operators need. A feature flag preserves the original layout for existing customers.' },
      { label: 'Validation', text: 'I brought Customer Success into the design process early. We demonstrated the tested workflow to customers before release.' },
    ],
    tags: ['React', 'TypeScript', 'Interaction design'],
  },
  {
    id: 2,
    title: 'A cloud console from 18 MB to 2 MB',
    points: [
      { label: 'The problem', text: 'The management console for a cloud robotics platform shipped about 18 MB of frontend code. Background workers also kept running after users left a page.' },
      { label: 'My investigation', text: 'As the sole frontend engineer, I used Webpack Bundle Analyzer to trace much of the size to unused Tailwind CSS bundled into JavaScript.' },
      { label: 'Result', text: 'Removing unused styles and dependencies cut the bundle by about 89%. I also fixed worker, polling and event listener cleanup.' },
    ],
    tags: ['Webpack', 'React', 'Performance'],
  },
  {
    id: 3,
    title: 'Independent releases for order management',
    points: [
      { label: 'The problem', text: 'Separate teams owned order management and the robot interface, but both had to coordinate releases from a single frontend.' },
      { label: 'My decision', text: 'I led the extraction of order management into a micro-frontend. The host loads the module at runtime through Webpack Module Federation.' },
      { label: 'Result', text: 'The teams could develop and release their modules independently while keeping a single application for operators.' },
    ],
    tags: ['Module Federation', 'Frontend architecture'],
  },
  {
    id: 4,
    title: 'Will the fleet be ready for the next shift?',
    points: [
      { label: 'Customer request', text: 'Warehouse managers needed to see fleet charging trends and find individual robots that needed attention without constantly watching a dashboard.' },
      { label: 'What I built', text: 'I designed and built a React dashboard and a Python service that processes live events, stores charging history and sends push alerts when charging stalls or robots report faults.' },
      { label: 'Release status', text: 'The module has been tested and is awaiting rollout. The dashboard uses an existing event stream, while fault detection continues even when the app is closed.' },
    ],
    tags: ['Ionic', 'Python', 'FastAPI', 'SSE', 'Firebase'],
  },
]

export default function Work() {
  const ref = useInView(0.05)
  return (
    <section id="work" className="work">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">Selected work</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          Engineering <em>decisions</em>
        </h2>
        <div className="section-divider fade-up" style={{ '--delay': '140ms' }} />

        <div className="work__grid">
          {caseStudies.map((study, i) => (
            <article key={study.id} className="work__card fade-up" style={{ '--delay': `${200 + i * 80}ms` }}>
              <div className="work__card-header">
                <h3 className="work__title">{study.title}</h3>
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
