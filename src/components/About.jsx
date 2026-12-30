import { useInView } from '../hooks/useInView'
import './About.css'

const highlights = [
  { label: 'Location', value: 'Nagpur, India · Open to remote or on-site' },
  { label: 'Specialty', value: 'Real-time UIs · Micro-frontends · Robotics' },
  { label: 'Previously', value: 'Kuliza Technologies · 3 yrs · React · insurance & SaaS' },
]

const stats = [
  { num: '3', label: 'Onsite assignments in Japan' },
  { num: '18 → 2 MB', label: 'Cloud platform bundle' },
  { num: '30', label: 'Shared UI components' },
]

export default function About() {
  const ref = useInView()
  return (
    <section id="about">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">About me</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          From the warehouse floor<br />
          <em>to the engineering team</em>
        </h2>
        <div className="section-divider fade-up" style={{ '--delay': '140ms' }} />

        <div className="about__stats fade-up" style={{ '--delay': '200ms' }}>
          {stats.map((s) => (
            <div key={s.label} className="about__stat">
              <div className="about__stat-num">{s.num}</div>
              <div className="about__stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="about__grid">
          <div className="about__text fade-up" style={{ '--delay': '340ms' }}>
            <p>
              I work at Rapyuta Robotics in India. On three assignments in Japan I’ve worked
              alongside solutions engineers, investigated problems on live robots and supported
              warehouse software releases.
            </p>
            <p>
              I now represent engineering in monthly feature reviews with Product and Customer Success.
              When a request comes in, my first question is what the operator needs to do next,
              especially when a scan fails or a robot stops responding.
            </p>
            <p>
              I’m interested in senior frontend roles where I can work with customers,
              own technical decisions and help other engineers grow.
            </p>
          </div>

          <div className="about__highlights fade-up" style={{ '--delay': '460ms' }}>
            {highlights.map((h) => (
              <div key={h.label} className="about__highlight-item">
                <div className="about__hi-label">{h.label}</div>
                <div className="about__hi-value">{h.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
