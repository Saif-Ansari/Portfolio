import { useInView } from '../hooks/useInView'
import './Experience.css'

// ─── Edit your experience here ───────────────────────────────────────────────
const experiences = [
  {
    id: 1,
    date: '2022 – Present',
    company: 'Rapyuta Robotics · Bangalore',
    role: 'Senior Frontend Developer',
    highlights: [
      'Lead frontend development for Pick Assist robotics applications, review pull requests, finalise designs and mentor a junior engineer.',
      'Designed and built a warehouse execution prototype for Android and tablets, starting from an initial product specification.',
      'Built a shared Ionic React library with 30 components, haptic feedback, theming and Storybook examples. Distributed it internally through npm.',
      'Wrote Jest and React Testing Library tests for operator workflows, including exceptions and scale errors.',
    ],
    tags: ['React', 'TypeScript', 'Ionic / Capacitor', 'Webpack Module Federation', 'Redux', 'deck.gl', 'ROS', 'WebSockets', 'SSE', 'Jest'],
  },
  {
    id: 2,
    date: '2019 – 2021',
    company: 'Kuliza Technologies · Bangalore',
    role: 'Frontend Developer',
    highlights: [
      'Helped migrate ManagedMethods from jQuery to React. Built security dashboards with full-text search, filters, charts and infinite scrolling for school IT teams.',
      'Built responsive React and Elm interfaces for Acko, including an insurance quote request flow over WhatsApp.',
    ],
    tags: ['React', 'JavaScript', 'Elm', 'jQuery', 'Recharts'],
  },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function Experience() {
  const ref = useInView()
  return (
    <section id="experience" className="experience">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">Experience</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          Where I&apos;ve <em>shipped</em>
        </h2>
        <div className="section-divider fade-up" style={{ '--delay': '140ms' }} />

        <div className="exp__grid">
          {experiences.map((exp, i) => (
            <div key={exp.id} className="exp__card fade-up" style={{ '--delay': `${200 + i * 130}ms` }}>
              <div className="exp__card-header">
                <div className="exp__date">{exp.date}</div>
                {i === 0 && <span className="exp__badge">Current</span>}
              </div>
              <div className="exp__company">{exp.company}</div>
              <h3 className="exp__role">{exp.role}</h3>
              <ul className="exp__highlights">
                {exp.highlights.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
              <div className="exp__tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="exp__tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
