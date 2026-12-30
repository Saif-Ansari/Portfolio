import { useInView } from '../hooks/useInView'
import './Skills.css'

// ─── Edit your skills here ────────────────────────────────────────────────────
const skillGroups = [
  { id: 1, title: 'Core', skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS'] },
  { id: 2, title: 'Architecture & mobile', skills: ['Micro-frontends', 'Module Federation', 'Redux Toolkit', 'RTK Query', 'Ionic', 'Capacitor'] },
  { id: 3, title: 'Real-time & visualization', skills: ['WebSockets', 'SSE', 'ROS topics', 'Canvas', 'deck.gl', 'Mapbox', 'Recharts'] },
  { id: 4, title: 'Testing, tooling & backend', skills: ['Jest', 'React Testing Library', 'MSW', 'Webpack 5', 'Storybook', 'Git', 'Node.js', 'Python', 'FastAPI'] },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function Skills() {
  const ref = useInView()
  return (
    <section id="skills">
      <div className="container" ref={ref}>
        <p className="section-eyebrow fade-up">Skills</p>
        <h2 className="section-title fade-up" style={{ '--delay': '80ms' }}>
          My <em>technical toolkit</em>
        </h2>
        <div className="section-divider fade-up" style={{ '--delay': '140ms' }} />

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <div key={group.id} className="skills__group fade-up" style={{ '--delay': `${200 + i * 80}ms` }}>
              <div className="skills__group-title">{group.title}</div>
              <ul className="skills__items">
                {group.skills.map((skill) => (
                  <li key={skill} className="skills__pill">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
