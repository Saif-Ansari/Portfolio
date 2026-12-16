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
              Early in my career, I only focused on the frontend. With time, I realized
              that understanding the whole system and the business matters just as much.
              So now I take more initiative. I help assign tasks, and I ask our PM what
              problems they face so I can help solve them. I try to fix things in a way
              that can help the whole organization, not just my team.
            </p>
            <p>
              One example: on site visits, we kept noticing things to improve, but there
              was no clear way to report them. I talked to my lead and our PM, and started
              a small process for it. If it works for our team, I want to share it with
              the whole company.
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
