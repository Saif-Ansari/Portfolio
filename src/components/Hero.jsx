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
              Available for new opportunities
            </div>

            <h1 className="hero__name">
              Saif Ansari<br />
              <em>Senior Frontend Engineer</em>
            </h1>

            <p className="hero__title">I build the apps warehouse teams use to <em>work with robots</em></p>

            <p className="hero__desc">
              For nearly 8 years I&apos;ve built React and TypeScript products, from
              the first spec to production. These days I also work on how our whole
              team plans, builds, and improves features.
            </p>

            <div className="hero__cta">
              <a href="#contact" className="btn-primary">Get in touch</a>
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
