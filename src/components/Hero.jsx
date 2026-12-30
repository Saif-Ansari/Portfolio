import Robot from '../demo/Robot'
import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__noise" aria-hidden="true" />
      <div className="container">
        <div className="hero__two-col">
          <div className="hero__text">
            <div className="hero__label">
              <span className="hero__dot" aria-hidden="true" />
              Open to remote roles and relocation
            </div>

            <h1 className="hero__name">
              Saif Ansari<br />
              <em>Senior Frontend Engineer</em>
            </h1>

            <p className="hero__title">I build the apps warehouse teams use to <em>work with robots</em></p>

            <p className="hero__desc">
              I lead frontend development for warehouse robotics products.
              I turn operator feedback into React and TypeScript interfaces
              and help teams release changes independently.
            </p>

            <div className="hero__cta">
              <a href="#work" className="btn-primary">Explore my work</a>
              <a href="#demo" className="btn-ghost">Try the robot demo</a>
            </div>
          </div>

          <Robot className="hero__robot" />
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
