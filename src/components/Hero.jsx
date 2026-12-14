export default function Hero({ t }) {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <h1>{t.hero.title}</h1>
        <p className="hero-sub">{t.hero.subtitle}</p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">
            {t.hero.cta1}
          </a>
          <a className="btn btn-ghost" href={t.links.reserve} target="_blank" rel="noopener">
            {t.hero.cta2}
          </a>
        </div>
      </div>
    </section>
  )
}
