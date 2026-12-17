export default function LiftingPage({ t }) {
  const p = t.pages.lifting
  return (
    <main className="page">
      <section className="page-hero">
        <div className="wrap">
          <p className="page-kicker">{p.kicker}</p>
          <h1>{p.title}</h1>
          <p className="page-sub">{p.subtitle}</p>
        </div>
        <div className="page-hero-img">
          <img src={p.image} alt="" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.whyTitle}</h2>
          <p className="section-sub">{p.whySubtitle}</p>
          <div className="cards">
            {p.features.map((f) => (
              <article className="card" key={f.label}>
                <p className="card-label">{f.label}</p>
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="impact-band">
        <img src="images/treatments/handpieces.jpg" alt="" loading="lazy" />
      </div>

      <section className="section">
        <div className="wrap">
          <h2 className="page-h2">{p.duoTitle}</h2>
          <div className="cards duo">
            {p.duo.map((d) => (
              <article className="card" key={d.name}>
                <p className="card-label">{d.label}</p>
                <h3>{d.name}</h3>
                <p className="card-tagline">{d.tagline}</p>
                <p className="card-row"><strong>적용 부위</strong> {d.areas}</p>
                <p className="card-row"><strong>기대 효과</strong> {d.effect}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="page-h2">{p.exclusiveTitle}</h2>
          <p className="section-sub">{p.exclusiveSubtitle}</p>
          <ol className="steps">
            {p.exclusive.map((s) => (
              <li key={s.no}>
                <span className="step-no">{s.no}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 className="page-h2">{p.recommendedTitle}</h2>
          <div className="rec-grid">
            {p.recommended.map((r, i) => (
              <p className="rec-item" key={i}>{String(i + 1).padStart(2, '0')} · {r}</p>
            ))}
          </div>
          <div className="page-cta">
            <a className="btn btn-primary" href={t.links.consult} target="_blank" rel="noopener">{p.cta}</a>
          </div>
        </div>
      </section>
    </main>
  )
}
