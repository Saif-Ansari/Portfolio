import { useInView } from '../hooks/useInView'
import './Experience.css'

// ─── Edit your experience here ───────────────────────────────────────────────
const experiences = [
  {
    id: 1,
    date: '2022 – Present',
    company: 'Rapyuta Robotics · Bangalore',
    role: 'Senior Frontend Engineer',
    highlights: [
      'Own the warehouse operations app, led the Cloud Platform overhaul, and introduced micro-frontends (see Selected work).',
      'Built a full-stack fleet monitoring Android app with live robot and charging updates, push notifications, and in-app alerts.',
      'Built and shipped an offline-capable Android app for picking, stowing, replenishment, and auditing.',
      'Built real-time robot state views with 2D canvas, and contributed to a fleet management platform with 3D visualisation.',
      'Set up unit and integration testing standards across our frontend products.',
    ],
    tags: ['React', 'TypeScript', 'Ionic / Capacitor', 'Webpack Module Federation', 'Redux', 'deck.gl', 'ROS', 'WebSockets', 'SSE', 'Jest'],
  },
  {
    id: 2,
    date: '2019 – 2021',
    company: 'Kuliza Technologies · Bangalore',
    role: 'Frontend Developer',
    highlights: [
      'Built data management dashboards for school IT admins (Managed Methods) — full-text search, filters, sorting, pagination, and security analytics visualised with Recharts.',
      'Delivered production-ready responsive pages and WhatsApp / SMS quote-request flows for Acko Insurance.',
    ],
    tags: ['React', 'JavaScript', 'Recharts', 'Ant Design', 'CSS'],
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
