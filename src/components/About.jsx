import { useInView } from '../hooks/useInView'
import './About.css'

const highlights = [
  { label: 'Location', value: 'Nagpur, India · Open to remote or on-site' },
  { label: 'Specialty', value: 'Real-time UIs · Micro-frontends · Robotics' },
  { label: 'Previously', value: 'Kuliza Technologies · 3 yrs · React · insurance & SaaS' },
]

const stats = [
  { num: '~8', label: 'Years experience' },
  { num: '18 → 2 MB', label: 'Cloud platform bundle' },
  { num: '~70%', label: 'Faster initial load' },
]

export default function About() {
  const ref = useInView()
  return (
    <section id="about">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">About me</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          Software for people<br />
          <em>who work with robots</em>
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
              I&apos;m a Senior Frontend Engineer at Rapyuta Robotics, a Japanese
              robotics company. I build the apps that warehouse operators and managers
              use every day, and I like owning the work from the first spec to production.
            </p>
            <p>
              I work with Customer Success to understand feature requests and what
              warehouse teams are trying to do. I also help our engineering team
              improve how we plan and deliver those features.
            </p>
            <p>
              During site visits, we often spotted problems that were hard to track
              once we got back. I worked with my lead and product manager to set up
              a way for the team to report those issues.
            </p>
            <p>
              I&apos;ve also worked onsite in Japan, debugging live robots and fixing UI
              issues alongside the people who run them.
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
